export const SERVICES = [
  { icon: 'plane', name: 'Air Freight', desc: 'Time-critical cargo delivered worldwide with priority handling and customs support.' },
  { icon: 'ship', name: 'Ocean Freight', desc: 'Cost-efficient FCL and LCL container shipping across major global ports.' },
  { icon: 'truck', name: 'Road Transport', desc: 'Reliable FTL and LTL trucking with live GPS tracking across the country.' },
  { icon: 'box', name: 'Warehousing', desc: 'Secure, scalable storage with inventory management and fulfilment.' },
  { icon: 'zap', name: 'Express Delivery', desc: 'Same-day and next-day last-mile delivery for urgent shipments.' },
  { icon: 'stamp', name: 'Customs Clearance', desc: 'End-to-end documentation and clearance so your goods never wait.' },
];

export const STATS = [
  { n: '180+', l: 'Countries served' },
  { n: '2.5M+', l: 'Shipments delivered' },
  { n: '99.4%', l: 'On-time rate' },
  { n: '24/7', l: 'Live support' },
];

// Transparent pricing model for the calculator (demo values, INR).
export const MODES = {
  road:    { label: 'Road',    icon: 'truck', perKg: 25,  handling: 150, speed: 'Economy' },
  air:     { label: 'Air',     icon: 'plane', perKg: 90,  handling: 400, speed: 'Fast' },
  ocean:   { label: 'Ocean',   icon: 'ship',  perKg: 12,  handling: 600, speed: 'Bulk' },
  express: { label: 'Express', icon: 'zap',   perKg: 140, handling: 250, speed: 'Priority' },
};

export const ROUTES = {
  city:          { label: 'Within City',   mult: 1.0, etaDays: { road: '1', air: '1', ocean: '2', express: 'Same day' } },
  state:         { label: 'Within State',  mult: 1.4, etaDays: { road: '2-3', air: '1', ocean: '3-4', express: '1' } },
  national:      { label: 'National',      mult: 2.2, etaDays: { road: '4-6', air: '2', ocean: '6-9', express: '1-2' } },
  international: { label: 'International', mult: 4.5, etaDays: { road: '10+', air: '3-5', ocean: '18-30', express: '2-4' } },
};
