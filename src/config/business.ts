import type { BusinessConfig } from '../types/invoice';

// Edit your business / bank details here
export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'WEB STUDIO',
  tagline: 'GRAPHIC DESIGN & PRINTING',
  currency: 'LKR',
  bank: {
    method: 'BANK TRANSFER',
    bank_name: 'Hatton National Bank (HNB)',
    branch: 'Bandaragama',
    account_name: 'Sandaruwan I D D',
    account_number: '201020122006',
  },
};
