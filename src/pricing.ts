import { WEBSITE_STARTING_PRICE } from './siteContent';

export const BUDGET_RANGES = [
  `Under ${WEBSITE_STARTING_PRICE}`,
  WEBSITE_STARTING_PRICE,
  `Above ${WEBSITE_STARTING_PRICE}`,
  'Not sure yet',
];

// Accept a submission from an enquiry form that was already open when pricing changed.
const LEGACY_BUDGET_RANGES = [
  'Under ₹9,999', '₹9,999 – ₹49,999', '₹49,999 – ₹99,999', '₹99,999 – ₹2,00,000', 'Above ₹2,00,000',
  'Under $1,200', '$1,200 – $2,500', '$2,500 – $5,000', '$5,000 – $10,000', 'Above $10,000',
];

export function isWebsiteBudget(value: string) {
  return BUDGET_RANGES.includes(value) || LEGACY_BUDGET_RANGES.includes(value);
}
