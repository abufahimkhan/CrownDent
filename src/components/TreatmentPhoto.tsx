import React from 'react';

const stockPhoto = (name: string, extension = 'jpg') =>
  `/assets/dental-stock/${name}.${extension}`;

export const DENTAL_STOCK_PHOTOS = {
  highlightOralCare: stockPhoto('highlight-dental-model'),
  highlightInstruments: stockPhoto('highlight-instrument-set'),
  highlightXray: stockPhoto('highlight-xray-screen'),
  highlightOrthodontics: stockPhoto('highlight-orthodontic-cast'),
  aboutToothModel: stockPhoto('about-implant-detail'),
  aboutModel: stockPhoto('about-transparent-model'),
  aboutSmile: stockPhoto('about-natural-smile'),
} as const;

const photos: Record<string, string> = {
  'dental-checkup': stockPhoto('checkup-model', 'jpeg'),
  'preventive-dentistry': stockPhoto('preventive-smile'),
  'scaling-polishing': stockPhoto('scaling-instruments'),
  'root-planing': stockPhoto('root-planing-retractor'),
  'gingival-curettage': stockPhoto('gingival-care'),
  'composite-fillings': stockPhoto('composite-filling-model'),
  'glass-ionomer-fillings': stockPhoto('glass-ionomer-model'),
  'root-canal-treatment': stockPhoto('root-canal-tooth-model'),
  pulpotomy: stockPhoto('pulpotomy-tooth-model'),
  pulpectomy: stockPhoto('pulpectomy-closeup'),
  'dental-crowns': stockPhoto('dental-crown-prosthetic'),
  'dental-bridges': stockPhoto('dental-bridge-veneers'),
  dentures: stockPhoto('dentures-model'),
  'tooth-extraction': stockPhoto('tooth-extraction-closeup'),
  'surgical-tooth-extraction': stockPhoto('surgical-extraction-closeup'),
  apicectomy: stockPhoto('apicectomy-implant-model'),
  'cystic-lesion-removal': stockPhoto('cystic-lesion-xray'),
  'dental-x-ray': stockPhoto('dental-xray-monitor'),
  'oral-maxillofacial-care': stockPhoto('oral-surgery-model'),
  'orthodontics-braces': stockPhoto('orthodontic-braces-model'),
  'dental-implants': stockPhoto('implant-prosthetics'),
  'wisdom-tooth-surgery': stockPhoto('wisdom-dental-equipment'),
  'tongue-tie-treatment': stockPhoto('tongue-tie-exam'),
  'childrens-dentistry': stockPhoto('childrens-dentistry-closeup'),
  'cosmetic-dentistry': stockPhoto('cosmetic-smile'),
};

export const TreatmentPhoto: React.FC<{ slug: string; name: string; className?: string }> = ({
  slug,
  name,
  className = '',
}) => (
  <img
    src={photos[slug] || stockPhoto('checkup-model', 'jpeg')}
    alt={`Illustrative dental service: ${name}`}
    loading="lazy"
    decoding="async"
    className={`w-full object-cover ${className}`}
  />
);
