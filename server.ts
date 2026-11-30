import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import { INITIAL_CLINIC_DATA } from './src/data/initialClinicData.ts';
import type {
  AppointmentRequest,
  AppointmentStatus,
  ClinicDatabase,
  PublicClinicPayload,
} from './src/types/clinic.ts';
import {
  getTodayDhakaIsoDate,
  isFridayIsoDate,
  validateAndNormalizeBdPhone,
} from './src/utils/bdPhone.ts';
import { sendAppointmentEmail } from './src/utils/smtp.ts';

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'crowndent-store.json');
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const VALID_APPOINTMENT_STATUSES: AppointmentStatus[] = [
  'Pending',
  'Confirmed',
  'Rescheduled',
  'Completed',
  'Cancelled',
];

const VALID_TIME_SLOTS = [
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '04:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM',
  '08:00 PM - 10:00 PM',
];

// Simple in-memory sliding-window rate limiter
const rateBuckets: Record<string, number[]> = {};
function isRateLimited(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets[key] || []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxRequests) {
    rateBuckets[key] = timestamps;
    return true;
  }
  timestamps.push(now);
  rateBuckets[key] = timestamps;
  return false;
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function sanitizePlainText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function isSafeHttpOrAssetUrl(url: unknown): boolean {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed === '') return true;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function ensureStore(): ClinicDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const cloned = structuredClone(INITIAL_CLINIC_DATA);
    fs.writeFileSync(DATA_FILE, JSON.stringify(cloned, null, 2), 'utf8');
    return cloned;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as ClinicDatabase;
    return parsed;
  } catch {
    const cloned = structuredClone(INITIAL_CLINIC_DATA);
    fs.writeFileSync(DATA_FILE, JSON.stringify(cloned, null, 2), 'utf8');
    return cloned;
  }
}

let db: ClinicDatabase = ensureStore();

function saveStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpPath, DATA_FILE);
}

function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasscodeHash(passcode: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

function verifyEnvPasscode(input: string, envPasscode: string): boolean {
  const a = Buffer.from(input, 'utf8');
  const b = Buffer.from(envPasscode, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function createAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      iat: Date.now(),
      exp: Date.now() + 8 * 60 * 60 * 1000,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');
  const sigBuf = Buffer.from(sigB64);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;
  try {
    const decoded = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function extractBearer(req: Request): string | undefined {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return undefined;
  return auth.slice(7).trim();
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearer(req);
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Unauthorized. Staff authentication required.' });
    return;
  }
  next();
}

function buildPublicPayload(): PublicClinicPayload {
  const settings = structuredClone(db.settings);
  if (!settings.consultationFeePublished) {
    settings.consultationFeeNote = { en: '', bn: '' };
  }
  if (!settings.whatsappVerified) {
    settings.whatsappNumber = '';
  }
  if (!settings.secondaryEmailVerified) {
    settings.secondaryEmail = '';
  }

  return {
    settings,
    treatments: db.treatments
      .filter((t) => t.status === 'published')
      .sort((a, b) => a.order - b.order),
    doctors: db.doctors
      .filter((d) => d.status === 'published')
      .sort((a, b) => a.order - b.order),
    testimonials: db.testimonials.filter((t) => t.status === 'published' && t.consentVerified),
    gallery: db.gallery.filter((g) => g.status === 'published'),
    blogPosts: db.blogPosts.filter((b) => b.status === 'published'),
    faqs: db.faqs
      .filter((f) => f.status === 'published')
      .sort((a, b) => a.order - b.order),
    seoPages: db.seoPages,
    blockedDates: db.blockedDates,
  };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '2mb' }));

  // Basic security headers (avoiding X-Frame-Options because preview runs inside AI Studio iframe)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Allow a separately hosted frontend to call the API only from its configured origin.
  app.use((req, res, next) => {
    const allowedOrigin = process.env.PUBLIC_SITE_ORIGIN?.replace(/\/+$/, '');
    if (allowedOrigin && req.get('origin') === allowedOrigin) {
      res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }
    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }
    next();
  });

  // --- SEO: robots.txt & sitemap.xml ---
  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/+$/, '') ||
      `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/+$/, '') ||
      `${req.protocol}://${req.get('host')}`;
    const staticRoutes = db.seoPages.map((p) => p.route);
    const treatmentRoutes = db.treatments
      .filter((t) => t.status === 'published')
      .map((t) => `/treatments/${t.slug}`);
    const doctorRoutes = db.doctors
      .filter((d) => d.status === 'published')
      .map((d) => `/doctors/${d.slug}`);
    const blogRoutes = db.blogPosts
      .filter((b) => b.status === 'published')
      .map((b) => `/blog/${b.slug}`);

    const allUrls = [...staticRoutes, ...treatmentRoutes, ...doctorRoutes, ...blogRoutes];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (route) => `  <url>
    <loc>${escapeXml(`${baseUrl}${route}`)}</loc>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  // --- PUBLIC API ---
  app.get('/api/clinic-data', (_req, res) => {
    res.json(buildPublicPayload());
  });

  app.post('/api/appointments', async (req, res) => {
    const ip = getClientIp(req);
    if (isRateLimited(`appt:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({
        error: 'Too many appointment requests submitted recently. Please wait a few minutes or call 01817-545869.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const fullName = sanitizePlainText(body.fullName, 100);
    const mobileRaw = sanitizePlainText(body.mobileNumber, 30);
    const preferredTreatmentSlug = sanitizePlainText(body.preferredTreatmentSlug, 80);
    const preferredDoctorSlug = sanitizePlainText(body.preferredDoctorSlug, 80);
    const preferredDate = sanitizePlainText(body.preferredDate, 20);
    const preferredTime = sanitizePlainText(body.preferredTime, 40);
    const consentAccepted = body.consentAccepted === true;

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }

    const phoneCheck = validateAndNormalizeBdPhone(mobileRaw);
    if (!phoneCheck.valid) {
      res.status(400).json({ error: phoneCheck.error });
      return;
    }

    const treatment = db.treatments.find(
      (t) => t.slug === preferredTreatmentSlug && t.status === 'published'
    );
    if (!treatment) {
      res.status(400).json({ error: 'Please select a valid dental treatment.' });
      return;
    }

    let doctorName = 'Any Available Dentist';
    if (preferredDoctorSlug && preferredDoctorSlug !== 'any') {
      const doctor = db.doctors.find(
        (d) => d.slug === preferredDoctorSlug && d.status === 'published'
      );
      if (!doctor) {
        res.status(400).json({ error: 'Selected dentist is unavailable.' });
        return;
      }
      doctorName = doctor.name.en;
    }

    const parsedDate = new Date(`${preferredDate}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== preferredDate) {
      res.status(400).json({ error: 'Please choose a valid appointment date.' });
      return;
    }

    const todayDhaka = getTodayDhakaIsoDate();
    if (preferredDate < todayDhaka) {
      res.status(400).json({ error: 'Appointment date cannot be in the past.' });
      return;
    }

    if (isFridayIsoDate(preferredDate)) {
      res.status(400).json({
        error: 'CrownDent Dental Care is closed on Fridays. Please choose a date from Saturday to Thursday.',
      });
      return;
    }

    const blocked = db.blockedDates.find((b) => b.date === preferredDate);
    if (blocked) {
      res.status(400).json({
        error: `Appointments are unavailable on ${preferredDate}: ${blocked.reason.en}`,
      });
      return;
    }

    if (!VALID_TIME_SLOTS.includes(preferredTime)) {
      res.status(400).json({ error: 'Please select a valid preferred time slot.' });
      return;
    }

    if (!consentAccepted) {
      res.status(400).json({
        error: 'Please confirm that you agree to be contacted regarding your appointment request.',
      });
      return;
    }

    // Duplicate booking prevention
    const duplicate = db.appointments.find(
      (a) =>
        a.mobileNormalized === phoneCheck.normalized &&
        a.preferredDate === preferredDate &&
        a.status !== 'Cancelled' &&
        (a.preferredTime === preferredTime || a.status === 'Pending')
    );

    if (duplicate) {
      res.status(409).json({
        error:
          'An active appointment request already exists for this mobile number on the selected date. Please call 01817-545869 to modify your request.',
      });
      return;
    }

    const nowIso = new Date().toISOString();
    const newRecord: AppointmentRequest = {
      id: `APT-${Date.now().toString(36).toUpperCase()}`,
      fullName,
      mobileRaw: phoneCheck.formattedLocal,
      mobileNormalized: phoneCheck.normalized,
      preferredTreatmentSlug: treatment.slug,
      preferredTreatmentName: treatment.name.en,
      preferredDoctorSlug: preferredDoctorSlug || 'any',
      preferredDoctorName: doctorName,
      preferredDate,
      preferredTime,
      consentAccepted: true,
      status: 'Pending',
      staffNotes: '',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    db.appointments.unshift(newRecord);
    saveStore();
    let emailDelivered = false;
    try {
      emailDelivered = await sendAppointmentEmail(newRecord);
    } catch (error) {
      console.error('Appointment email delivery failed:', error instanceof Error ? error.message : 'Unknown SMTP error');
    }

    res.status(201).json({
      message:
        'Your appointment request has been received. Our clinic team will contact you to confirm your appointment.',
      referenceId: newRecord.id,
      status: newRecord.status,
      emailDelivered,
    });
  });

  // --- ADMIN AUTH ROUTES ---
  app.get('/api/admin/auth-status', (req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim() || '';
    const hasEnv = envPass.length > 0;
    const configured = hasEnv || Boolean(db.adminPasscodeHash);
    const authenticated = verifyAdminToken(extractBearer(req));
    res.json({
      configured,
      envOverride: hasEnv,
      authenticated,
    });
  });

  app.post('/api/admin/bootstrap', (req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim() || '';
    if (envPass.length > 0 || db.adminPasscodeHash) {
      res.status(403).json({ error: 'Admin passcode is already configured.' });
      return;
    }
    const ip = getClientIp(req);
    if (isRateLimited(`bootstrap:${ip}`, 5, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many setup attempts. Please wait a few minutes.' });
      return;
    }
    const body = (req.body || {}) as Record<string, unknown>;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 100) {
      res.status(400).json({ error: 'Passcode must be between 8 and 100 characters.' });
      return;
    }
    db.adminPasscodeHash = hashPasscode(passcode);
    saveStore();
    const token = createAdminToken();
    res.status(201).json({ token });
  });

  app.post('/api/admin/login', (req, res) => {
    const ip = getClientIp(req);
    if (isRateLimited(`login:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many login attempts. Please wait 15 minutes.' });
      return;
    }
    const body = (req.body || {}) as Record<string, unknown>;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Please enter the staff admin passcode.' });
      return;
    }

    const envPass = process.env.ADMIN_PASSCODE?.trim() || '';
    let valid = false;
    if (envPass.length > 0) {
      valid = verifyEnvPasscode(passcode, envPass);
    } else if (db.adminPasscodeHash) {
      valid = verifyPasscodeHash(passcode, db.adminPasscodeHash);
    } else {
      res.status(400).json({ error: 'Admin passcode has not been initialized yet.' });
      return;
    }

    if (!valid) {
      res.status(401).json({ error: 'Incorrect passcode.' });
      return;
    }

    const token = createAdminToken();
    res.json({ token });
  });

  // --- ADMIN PROTECTED ROUTES ---
  app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
    const { adminPasscodeHash: _omit, ...safeDb } = db;
    res.json(safeDb);
  });

  app.patch('/api/admin/appointments/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const appt = db.appointments.find((a) => a.id === id);
    if (!appt) {
      res.status(404).json({ error: 'Appointment request not found.' });
      return;
    }
    const body = (req.body || {}) as Record<string, unknown>;
    if (typeof body.status === 'string') {
      if (!VALID_APPOINTMENT_STATUSES.includes(body.status as AppointmentStatus)) {
        res.status(400).json({ error: 'Invalid appointment status.' });
        return;
      }
      appt.status = body.status as AppointmentStatus;
    }
    if (typeof body.staffNotes === 'string') {
      appt.staffNotes = sanitizePlainText(body.staffNotes, 400);
    }
    if (typeof body.preferredDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.preferredDate)) {
      appt.preferredDate = body.preferredDate;
    }
    if (typeof body.preferredTime === 'string' && VALID_TIME_SLOTS.includes(body.preferredTime)) {
      appt.preferredTime = body.preferredTime;
    }
    appt.updatedAt = new Date().toISOString();
    saveStore();
    res.json(appt);
  });

  app.delete('/api/admin/appointments/:id', requireAdmin, (req, res) => {
    const idx = db.appointments.findIndex((a) => a.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Appointment not found.' });
      return;
    }
    db.appointments.splice(idx, 1);
    saveStore();
    res.json({ ok: true });
  });

  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    const incoming = req.body as Partial<ClinicDatabase['settings']>;
    if (!incoming || typeof incoming !== 'object') {
      res.status(400).json({ error: 'Invalid settings payload.' });
      return;
    }
    if (incoming.clinicLogoUrl !== undefined && !isSafeHttpOrAssetUrl(incoming.clinicLogoUrl)) {
      res.status(400).json({ error: 'Logo URL must be a valid http(s) or relative path.' });
      return;
    }
    if (incoming.googleMapsShareUrl !== undefined && !isSafeHttpOrAssetUrl(incoming.googleMapsShareUrl)) {
      res.status(400).json({ error: 'Maps share URL must be a valid http(s) link.' });
      return;
    }
    db.settings = {
      ...db.settings,
      ...incoming,
    };
    saveStore();
    res.json(db.settings);
  });

  app.put('/api/admin/treatments/:slug', requireAdmin, (req, res) => {
    const idx = db.treatments.findIndex((t) => t.slug === req.params.slug);
    if (idx === -1) {
      res.status(404).json({ error: 'Treatment not found.' });
      return;
    }
    db.treatments[idx] = { ...db.treatments[idx], ...req.body, slug: req.params.slug };
    saveStore();
    res.json(db.treatments[idx]);
  });

  app.post('/api/admin/treatments', requireAdmin, (req, res) => {
    const body = req.body as ClinicDatabase['treatments'][number];
    if (!body?.slug || !body?.name?.en) {
      res.status(400).json({ error: 'Slug and English treatment name are required.' });
      return;
    }
    const safeSlug = body.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    if (db.treatments.some((t) => t.slug === safeSlug)) {
      res.status(409).json({ error: 'A treatment with this slug already exists.' });
      return;
    }
    const created = { ...body, slug: safeSlug, order: db.treatments.length + 1 };
    db.treatments.push(created);
    saveStore();
    res.status(201).json(created);
  });

  app.delete('/api/admin/treatments/:slug', requireAdmin, (req, res) => {
    const idx = db.treatments.findIndex((t) => t.slug === req.params.slug);
    if (idx === -1) {
      res.status(404).json({ error: 'Treatment not found.' });
      return;
    }
    db.treatments.splice(idx, 1);
    saveStore();
    res.json({ ok: true });
  });

  app.put('/api/admin/doctors/:slug', requireAdmin, (req, res) => {
    const idx = db.doctors.findIndex((d) => d.slug === req.params.slug);
    if (idx === -1) {
      res.status(404).json({ error: 'Doctor not found.' });
      return;
    }
    if (req.body?.photoUrl !== undefined && !isSafeHttpOrAssetUrl(req.body.photoUrl)) {
      res.status(400).json({ error: 'Photo URL must be a valid http(s) or relative path.' });
      return;
    }
    db.doctors[idx] = { ...db.doctors[idx], ...req.body, slug: req.params.slug };
    saveStore();
    res.json(db.doctors[idx]);
  });

  app.post('/api/admin/doctors', requireAdmin, (req, res) => {
    const body = req.body as ClinicDatabase['doctors'][number];
    if (!body?.slug || !body?.name?.en) {
      res.status(400).json({ error: 'Doctor slug and English name are required.' });
      return;
    }
    if (body.photoUrl && !isSafeHttpOrAssetUrl(body.photoUrl)) {
      res.status(400).json({ error: 'Photo URL must be a valid http(s) or relative path.' });
      return;
    }
    const safeSlug = body.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    if (db.doctors.some((d) => d.slug === safeSlug)) {
      res.status(409).json({ error: 'Doctor slug already exists.' });
      return;
    }
    const created = { ...body, slug: safeSlug, order: db.doctors.length + 1 };
    db.doctors.push(created);
    saveStore();
    res.status(201).json(created);
  });

  app.delete('/api/admin/doctors/:slug', requireAdmin, (req, res) => {
    const idx = db.doctors.findIndex((d) => d.slug === req.params.slug);
    if (idx === -1) {
      res.status(404).json({ error: 'Doctor not found.' });
      return;
    }
    db.doctors.splice(idx, 1);
    saveStore();
    res.json({ ok: true });
  });

  app.put('/api/admin/faqs/:id', requireAdmin, (req, res) => {
    const idx = db.faqs.findIndex((f) => f.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'FAQ not found.' });
      return;
    }
    db.faqs[idx] = { ...db.faqs[idx], ...req.body, id: req.params.id };
    saveStore();
    res.json(db.faqs[idx]);
  });

  app.post('/api/admin/faqs', requireAdmin, (req, res) => {
    const body = req.body as ClinicDatabase['faqs'][number];
    if (!body?.question?.en || !body?.answer?.en) {
      res.status(400).json({ error: 'English question and answer are required.' });
      return;
    }
    const created = {
      ...body,
      id: `faq-${Date.now()}`,
      order: db.faqs.length + 1,
    };
    db.faqs.push(created);
    saveStore();
    res.status(201).json(created);
  });

  app.delete('/api/admin/faqs/:id', requireAdmin, (req, res) => {
    const idx = db.faqs.findIndex((f) => f.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'FAQ not found.' });
      return;
    }
    db.faqs.splice(idx, 1);
    saveStore();
    res.json({ ok: true });
  });

  app.put('/api/admin/blog/:id', requireAdmin, (req, res) => {
    const idx = db.blogPosts.findIndex((b) => b.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }
    db.blogPosts[idx] = { ...db.blogPosts[idx], ...req.body, id: req.params.id };
    saveStore();
    res.json(db.blogPosts[idx]);
  });

  app.post('/api/admin/blog', requireAdmin, (req, res) => {
    const body = req.body as ClinicDatabase['blogPosts'][number];
    if (!body?.slug || !body?.title?.en) {
      res.status(400).json({ error: 'Slug and English title are required.' });
      return;
    }
    const created = {
      ...body,
      id: `blog-${Date.now()}`,
      slug: body.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
    };
    db.blogPosts.unshift(created);
    saveStore();
    res.status(201).json(created);
  });

  app.delete('/api/admin/blog/:id', requireAdmin, (req, res) => {
    const idx = db.blogPosts.findIndex((b) => b.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }
    db.blogPosts.splice(idx, 1);
    saveStore();
    res.json({ ok: true });
  });

  app.put('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
    const idx = db.testimonials.findIndex((t) => t.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Testimonial not found.' });
      return;
    }
    db.testimonials[idx] = { ...db.testimonials[idx], ...req.body, id: req.params.id };
    saveStore();
    res.json(db.testimonials[idx]);
  });

  app.post('/api/admin/testimonials', requireAdmin, (req, res) => {
    const body = req.body as ClinicDatabase['testimonials'][number];
    if (!body?.patientName || !body?.quote?.en) {
      res.status(400).json({ error: 'Patient name and quote are required.' });
      return;
    }
    const created = { ...body, id: `t-${Date.now()}` };
    db.testimonials.push(created);
    saveStore();
    res.status(201).json(created);
  });

  app.delete('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
    const idx = db.testimonials.findIndex((t) => t.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Testimonial not found.' });
      return;
    }
    db.testimonials.splice(idx, 1);
    saveStore();
    res.json({ ok: true });
  });

  app.put('/api/admin/gallery/:id', requireAdmin, (req, res) => {
    const idx = db.gallery.findIndex((g) => g.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Gallery item not found.' });
      return;
    }
    if (req.body?.imageUrl !== undefined && !isSafeHttpOrAssetUrl(req.body.imageUrl)) {
      res.status(400).json({ error: 'Image URL must be a valid http(s) or relative path.' });
      return;
    }
    db.gallery[idx] = { ...db.gallery[idx], ...req.body, id: req.params.id };
    saveStore();
    res.json(db.gallery[idx]);
  });

  app.post('/api/admin/gallery', requireAdmin, (req, res) => {
    const body = req.body as ClinicDatabase['gallery'][number];
    if (!body?.title?.en) {
      res.status(400).json({ error: 'Gallery item title is required.' });
      return;
    }
    if (body.imageUrl && !isSafeHttpOrAssetUrl(body.imageUrl)) {
      res.status(400).json({ error: 'Image URL must be a valid http(s) or relative path.' });
      return;
    }
    const created = { ...body, id: `g-${Date.now()}` };
    db.gallery.push(created);
    saveStore();
    res.status(201).json(created);
  });

  app.delete('/api/admin/gallery/:id', requireAdmin, (req, res) => {
    const idx = db.gallery.findIndex((g) => g.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Gallery item not found.' });
      return;
    }
    db.gallery.splice(idx, 1);
    saveStore();
    res.json({ ok: true });
  });

  app.post('/api/admin/blocked-dates', requireAdmin, (req, res) => {
    const body = (req.body || {}) as { date?: string; reasonEn?: string; reasonBn?: string };
    const date = sanitizePlainText(body.date, 20);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      res.status(400).json({ error: 'Valid YYYY-MM-DD date is required.' });
      return;
    }
    if (db.blockedDates.some((b) => b.date === date)) {
      res.status(409).json({ error: 'This date is already blocked.' });
      return;
    }
    const created = {
      id: `blk-${Date.now()}`,
      date,
      reason: {
        en: sanitizePlainText(body.reasonEn, 120) || 'Clinic closed',
        bn: sanitizePlainText(body.reasonBn, 120) || 'ক্লিনিক বন্ধ',
      },
    };
    db.blockedDates.push(created);
    saveStore();
    res.status(201).json(created);
  });

  app.delete('/api/admin/blocked-dates/:id', requireAdmin, (req, res) => {
    const idx = db.blockedDates.findIndex((b) => b.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Blocked date not found.' });
      return;
    }
    db.blockedDates.splice(idx, 1);
    saveStore();
    res.json({ ok: true });
  });

  app.put('/api/admin/seo/:index', requireAdmin, (req, res) => {
    const idx = Number(req.params.index);
    if (Number.isNaN(idx) || idx < 0 || idx >= db.seoPages.length) {
      res.status(404).json({ error: 'SEO page entry not found.' });
      return;
    }
    db.seoPages[idx] = { ...db.seoPages[idx], ...req.body };
    saveStore();
    res.json(db.seoPages[idx]);
  });

  app.put('/api/admin/checklist/:id', requireAdmin, (req, res) => {
    const item = db.approvalChecklist.find((c) => c.id === req.params.id);
    if (!item) {
      res.status(404).json({ error: 'Checklist item not found.' });
      return;
    }
    const body = (req.body || {}) as { status?: 'pending' | 'approved'; note?: string };
    if (body.status === 'pending' || body.status === 'approved') {
      item.status = body.status;
    }
    if (typeof body.note === 'string') {
      item.note = sanitizePlainText(body.note, 300);
    }
    saveStore();
    res.json(item);
  });

  // --- VITE / STATIC SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CrownDent Dental Care server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
