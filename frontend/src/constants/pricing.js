export const TANKER_PRICING = {
  6000: {
    capacityLiters: 6000,
    label: '6,000 Liters (Standard Load)',
    priceINR: 600,
    formattedPrice: '₹600',
  },
  12000: {
    capacityLiters: 12000,
    label: '12,000 Liters (Bulk / Apartment Load)',
    priceINR: 1000,
    formattedPrice: '₹1,000',
  },
};

export const URGENCY_OPTIONS = [
  { value: 'normal', label: 'Normal Delivery (Within 12 hrs)' },
  { value: 'critical', label: 'Critical Emergency (Sump Empty)' },
];

export const REQUEST_STATUS_LABELS = {
  pending: 'Pending Dispatch',
  assigned: 'Operator Assigned',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const COMPLAINT_STATUS_LABELS = {
  open: 'Open Review',
  reviewed: 'Under Investigation',
  action_taken: 'Enforcement Action Taken',
};
