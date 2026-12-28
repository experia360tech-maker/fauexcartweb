// Registered business details, taken from the GST Registration Certificate (Form GST REG-06)
// issued 12/12/2026. Update here and every page, footer and checkout notice follows.
export const COMPANY = {
  legalName: 'FAUIEX CART',
  constitution: 'Private Limited Company',
  gstin: '27AAFCF7355P1ZX',
  registrationType: 'Regular',
  gstValidFrom: '12/12/2026',
  website: 'https://fauiexcart.com',
  address: 'Office No. 303, Devavrata Premises CSL, Plot No-83, Sector-17, Vashi, NaviMumbai, Sanpada, Thane, Thane, Maharashtra, India, 400703',
} as const;

export const companyAddress = () => COMPANY.address;
