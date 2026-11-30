import tls from 'node:tls';
import readline from 'node:readline';
import type { AppointmentRequest } from '../types/clinic.ts';

// Direct TLS SMTP (port 465). Credentials stay on the server.
export async function sendAppointmentEmail(appointment: AppointmentRequest): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM || user;
  if (!host || !user || !password || !from) return false;
  if (!/^[^\s@<>]+@[^\s@<>]+$/.test(from)) throw new Error('Invalid SMTP_FROM address');

  const port = Number(process.env.SMTP_PORT || 465);
  if (port !== 465) throw new Error('Configure a TLS SMTP endpoint on port 465');
  const socket = tls.connect({ host, port, servername: host, rejectUnauthorized: true });
  socket.setTimeout(12000, () => socket.destroy(new Error('SMTP timeout')));
  const lines = readline.createInterface({ input: socket, crlfDelay: Infinity });
  const iterator = lines[Symbol.asyncIterator]();
  try {
    await new Promise<void>((resolve, reject) => {
      socket.once('secureConnect', resolve);
      socket.once('error', reject);
    });
    const reply = async (expected: number) => {
      let code = 0;
      for (;;) {
        const next = await iterator.next();
        if (next.done) throw new Error('SMTP connection closed unexpectedly');
        const line = next.value as string;
        code = Number(line.slice(0, 3));
        if (line[3] !== '-') break;
      }
      if (code !== expected) throw new Error(`SMTP response ${code}; expected ${expected}`);
    };
    const command = async (value: string, code: number) => {
      socket.write(value + '\r\n');
      await reply(code);
    };
    await reply(220);
    await command('EHLO crowndentdental.com', 250);
    await command('AUTH PLAIN ' + Buffer.from(`\0${user}\0${password}`).toString('base64'), 235);
    await command(`MAIL FROM:<${from}>`, 250);
    await command('RCPT TO:<admin@crowndentdental.com>', 250);
    await command('DATA', 354);
    const body = [
      'New Dental Appointment Request',
      '',
      'A patient has submitted a new appointment request through the CrownDent Dental Care website.',
      '',
      `Patient Name: ${appointment.fullName}`,
      `Mobile Number: ${appointment.mobileNormalized}`,
      `Preferred Treatment: ${appointment.preferredTreatmentName}`,
      `Preferred Dentist: ${appointment.preferredDoctorName}`,
      `Preferred Date: ${appointment.preferredDate}`,
      `Preferred Time Window: ${appointment.preferredTime}`,
      `Appointment Reference: ${appointment.id}`,
      `Submitted At: ${appointment.createdAt}`,
      '',
      'Please contact the patient to confirm the appointment.',
      '',
      'CrownDent Dental Care — Website Appointment System',
    ].join('\r\n');
    const encoded = Buffer.from(body, 'utf8').toString('base64').match(/.{1,76}/g)?.join('\r\n') || '';
    socket.write([
      `From: CrownDent Dental Care <${from}>`,
      'To: admin@crowndentdental.com',
      'Subject: =?UTF-8?B?' + Buffer.from('New Appointment Request — CrownDent Dental Care').toString('base64') + '?=',
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '',
      encoded,
      '.',
      '',
    ].join('\r\n'));
    await reply(250);
    await command('QUIT', 221);
    lines.close();
    return true;
  } finally {
    socket.destroy();
  }
}
