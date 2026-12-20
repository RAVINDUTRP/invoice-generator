export interface BankDetails {
  method: string;
  bank_name: string;
  branch: string;
  account_name: string;
  account_number: string;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  currency: string;
  bank: BankDetails;
}

export interface InvoiceItem {
  id: string;
  desc: string;
  qty: string;
  price: string;
}

export interface NextNumberResponse {
  number: string;
}

export interface IssueNumberResponse {
  number: string;
  next: string;
}
