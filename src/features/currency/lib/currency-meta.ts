import type { Currency } from '../types';

export const CURRENCIES: Currency[] = [
  { code: 'AED', name: 'UAE Dirham', flag: '🇦🇪', symbol: 'د.إ', decimals: 2 },
  { code: 'AFN', name: 'Afghan Afghani', flag: '🇦🇫', symbol: '؋', decimals: 2 },
  { code: 'ALL', name: 'Albanian Lek', flag: '🇦🇱', symbol: 'L', decimals: 2 },
  { code: 'AMD', name: 'Armenian Dram', flag: '🇦🇲', symbol: '֏', decimals: 2 },
  { code: 'ANG', name: 'Netherlands Antillean Guilder', flag: '🇨🇼', symbol: 'ƒ', decimals: 2 },
  { code: 'AOA', name: 'Angolan Kwanza', flag: '🇦🇴', symbol: 'Kz', decimals: 2 },
  { code: 'ARS', name: 'Argentine Peso', flag: '🇦🇷', symbol: '$', decimals: 2 },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', symbol: 'A$', decimals: 2 },
  { code: 'AWG', name: 'Aruban Florin', flag: '🇦🇼', symbol: 'ƒ', decimals: 2 },
  { code: 'AZN', name: 'Azerbaijani Manat', flag: '🇦🇿', symbol: '₼', decimals: 2 },
  { code: 'BAM', name: 'Bosnia-Herzegovina Convertible Mark', flag: '🇧🇦', symbol: 'KM', decimals: 2 },
  { code: 'BBD', name: 'Barbadian Dollar', flag: '🇧🇧', symbol: 'Bds$', decimals: 2 },
  { code: 'BDT', name: 'Bangladeshi Taka', flag: '🇧🇩', symbol: '৳', decimals: 2 },
  { code: 'BGN', name: 'Bulgarian Lev', flag: '🇧🇬', symbol: 'лв', decimals: 2 },
  { code: 'BHD', name: 'Bahraini Dinar', flag: '🇧🇭', symbol: '.د.ب', decimals: 3 },
  { code: 'BIF', name: 'Burundian Franc', flag: '🇧🇮', symbol: 'FBu', decimals: 0 },
  { code: 'BMD', name: 'Bermudian Dollar', flag: '🇧🇲', symbol: '$', decimals: 2 },
  { code: 'BND', name: 'Brunei Dollar', flag: '🇧🇳', symbol: 'B$', decimals: 2 },
  { code: 'BOB', name: 'Bolivian Boliviano', flag: '🇧🇴', symbol: 'Bs.', decimals: 2 },
  { code: 'BRL', name: 'Brazilian Real', flag: '🇧🇷', symbol: 'R$', decimals: 2 },
  { code: 'BSD', name: 'Bahamian Dollar', flag: '🇧🇸', symbol: '$', decimals: 2 },
  { code: 'BTC', name: 'Bitcoin', flag: '₿', symbol: '₿', decimals: 8 },
  { code: 'BTN', name: 'Bhutanese Ngultrum', flag: '🇧🇹', symbol: 'Nu.', decimals: 2 },
  { code: 'BWP', name: 'Botswana Pula', flag: '🇧🇼', symbol: 'P', decimals: 2 },
  { code: 'BYN', name: 'Belarusian Ruble', flag: '🇧🇾', symbol: 'Br', decimals: 2 },
  { code: 'BZD', name: 'Belize Dollar', flag: '🇧🇿', symbol: 'BZ$', decimals: 2 },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', symbol: 'CA$', decimals: 2 },
  { code: 'CDF', name: 'Congolese Franc', flag: '🇨🇩', symbol: 'FC', decimals: 2 },
  { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭', symbol: 'CHF', decimals: 2 },
  { code: 'CLF', name: 'Chilean Unit of Account (UF)', flag: '🇨🇱', symbol: 'UF', decimals: 2 },
  { code: 'CLP', name: 'Chilean Peso', flag: '🇨🇱', symbol: '$', decimals: 0 },
  { code: 'CNH', name: 'Chinese Yuan (Offshore)', flag: '🇨🇳', symbol: '¥', decimals: 2 },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳', symbol: '¥', decimals: 2 },
  { code: 'COP', name: 'Colombian Peso', flag: '🇨🇴', symbol: '$', decimals: 0 },
  { code: 'CRC', name: 'Costa Rican Colón', flag: '🇨🇷', symbol: '₡', decimals: 2 },
  { code: 'CUC', name: 'Cuban Convertible Peso', flag: '🇨🇺', symbol: '$', decimals: 2 },
  { code: 'CUP', name: 'Cuban Peso', flag: '🇨🇺', symbol: '$', decimals: 2 },
  { code: 'CVE', name: 'Cape Verdean Escudo', flag: '🇨🇻', symbol: '$', decimals: 2 },
  { code: 'CZK', name: 'Czech Koruna', flag: '🇨🇿', symbol: 'Kč', decimals: 2 },
  { code: 'DJF', name: 'Djiboutian Franc', flag: '🇩🇯', symbol: 'Fdj', decimals: 0 },
  { code: 'DKK', name: 'Danish Krone', flag: '🇩🇰', symbol: 'kr', decimals: 2 },
  { code: 'DOP', name: 'Dominican Peso', flag: '🇩🇴', symbol: 'RD$', decimals: 2 },
  { code: 'DZD', name: 'Algerian Dinar', flag: '🇩🇿', symbol: 'د.ج', decimals: 2 },
  { code: 'EGP', name: 'Egyptian Pound', flag: '🇪🇬', symbol: 'E£', decimals: 2 },
  { code: 'ERN', name: 'Eritrean Nakfa', flag: '🇪🇷', symbol: 'Nfk', decimals: 2 },
  { code: 'ETB', name: 'Ethiopian Birr', flag: '🇪🇹', symbol: 'Br', decimals: 2 },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺', symbol: '€', decimals: 2 },
  { code: 'FJD', name: 'Fijian Dollar', flag: '🇫🇯', symbol: 'FJ$', decimals: 2 },
  { code: 'FKP', name: 'Falkland Islands Pound', flag: '🇫🇰', symbol: '£', decimals: 2 },
  { code: 'GBP', name: 'British Pound Sterling', flag: '🇬🇧', symbol: '£', decimals: 2 },
  { code: 'GEL', name: 'Georgian Lari', flag: '🇬🇪', symbol: '₾', decimals: 2 },
  { code: 'GGP', name: 'Guernsey Pound', flag: '🇬🇬', symbol: '£', decimals: 2 },
  { code: 'GHS', name: 'Ghanaian Cedi', flag: '🇬🇭', symbol: '₵', decimals: 2 },
  { code: 'GIP', name: 'Gibraltar Pound', flag: '🇬🇮', symbol: '£', decimals: 2 },
  { code: 'GMD', name: 'Gambian Dalasi', flag: '🇬🇲', symbol: 'D', decimals: 2 },
  { code: 'GNF', name: 'Guinean Franc', flag: '🇬🇳', symbol: 'FG', decimals: 0 },
  { code: 'GTQ', name: 'Guatemalan Quetzal', flag: '🇬🇹', symbol: 'Q', decimals: 2 },
  { code: 'GYD', name: 'Guyanese Dollar', flag: '🇬🇾', symbol: 'GY$', decimals: 2 },
  { code: 'HKD', name: 'Hong Kong Dollar', flag: '🇭🇰', symbol: 'HK$', decimals: 2 },
  { code: 'HNL', name: 'Honduran Lempira', flag: '🇭🇳', symbol: 'L', decimals: 2 },
  { code: 'HRK', name: 'Croatian Kuna', flag: '🇭🇷', symbol: 'kn', decimals: 2 },
  { code: 'HTG', name: 'Haitian Gourde', flag: '🇭🇹', symbol: 'G', decimals: 2 },
  { code: 'HUF', name: 'Hungarian Forint', flag: '🇭🇺', symbol: 'Ft', decimals: 0 },
  { code: 'IDR', name: 'Indonesian Rupiah', flag: '🇮🇩', symbol: 'Rp', decimals: 0 },
  { code: 'ILS', name: 'Israeli New Shekel', flag: '🇮🇱', symbol: '₪', decimals: 2 },
  { code: 'IMP', name: 'Isle of Man Pound', flag: '🇮🇲', symbol: '£', decimals: 2 },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳', symbol: '₹', decimals: 2 },
  { code: 'IQD', name: 'Iraqi Dinar', flag: '🇮🇶', symbol: 'ع.د', decimals: 3 },
  { code: 'IRR', name: 'Iranian Rial', flag: '🇮🇷', symbol: '﷼', decimals: 0 },
  { code: 'ISK', name: 'Icelandic Króna', flag: '🇮🇸', symbol: 'kr', decimals: 0 },
  { code: 'JEP', name: 'Jersey Pound', flag: '🇯🇪', symbol: '£', decimals: 2 },
  { code: 'JMD', name: 'Jamaican Dollar', flag: '🇯🇲', symbol: 'J$', decimals: 2 },
  { code: 'JOD', name: 'Jordanian Dinar', flag: '🇯🇴', symbol: 'JD', decimals: 3 },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', symbol: '¥', decimals: 0 },
  { code: 'KES', name: 'Kenyan Shilling', flag: '🇰🇪', symbol: 'KSh', decimals: 2 },
  { code: 'KGS', name: 'Kyrgystani Som', flag: '🇰🇬', symbol: 'с', decimals: 2 },
  { code: 'KHR', name: 'Cambodian Riel', flag: '🇰🇭', symbol: '៛', decimals: 0 },
  { code: 'KMF', name: 'Comorian Franc', flag: '🇰🇲', symbol: 'CF', decimals: 0 },
  { code: 'KPW', name: 'North Korean Won', flag: '🇰🇵', symbol: '₩', decimals: 0 },
  { code: 'KRW', name: 'South Korean Won', flag: '🇰🇷', symbol: '₩', decimals: 0 },
  { code: 'KWD', name: 'Kuwaiti Dinar', flag: '🇰🇼', symbol: 'د.ك', decimals: 3 },
  { code: 'KYD', name: 'Cayman Islands Dollar', flag: '🇰🇾', symbol: 'CI$', decimals: 2 },
  { code: 'KZT', name: 'Kazakhstani Tenge', flag: '🇰🇿', symbol: '₸', decimals: 2 },
  { code: 'LAK', name: 'Lao Kip', flag: '🇱🇦', symbol: '₭', decimals: 0 },
  { code: 'LBP', name: 'Lebanese Pound', flag: '🇱🇧', symbol: 'ل.ل', decimals: 0 },
  { code: 'LKR', name: 'Sri Lankan Rupee', flag: '🇱🇰', symbol: 'Rs', decimals: 2 },
  { code: 'LRD', name: 'Liberian Dollar', flag: '🇱🇷', symbol: 'L$', decimals: 2 },
  { code: 'LSL', name: 'Lesotho Loti', flag: '🇱🇸', symbol: 'L', decimals: 2 },
  { code: 'LYD', name: 'Libyan Dinar', flag: '🇱🇾', symbol: 'LD', decimals: 3 },
  { code: 'MAD', name: 'Moroccan Dirham', flag: '🇲🇦', symbol: 'د.م.', decimals: 2 },
  { code: 'MDL', name: 'Moldovan Leu', flag: '🇲🇩', symbol: 'L', decimals: 2 },
  { code: 'MGA', name: 'Malagasy Ariary', flag: '🇲🇬', symbol: 'Ar', decimals: 0 },
  { code: 'MKD', name: 'Macedonian Denar', flag: '🇲🇰', symbol: 'ден', decimals: 2 },
  { code: 'MMK', name: 'Myanmar Kyat', flag: '🇲🇲', symbol: 'K', decimals: 0 },
  { code: 'MNT', name: 'Mongolian Tugrik', flag: '🇲🇳', symbol: '₮', decimals: 0 },
  { code: 'MOP', name: 'Macanese Pataca', flag: '🇲🇴', symbol: 'MOP$', decimals: 2 },
  { code: 'MRU', name: 'Mauritanian Ouguiya', flag: '🇲🇷', symbol: 'UM', decimals: 2 },
  { code: 'MUR', name: 'Mauritian Rupee', flag: '🇲🇺', symbol: '₨', decimals: 2 },
  { code: 'MVR', name: 'Maldivian Rufiyaa', flag: '🇲🇻', symbol: 'Rf', decimals: 2 },
  { code: 'MWK', name: 'Malawian Kwacha', flag: '🇲🇼', symbol: 'MK', decimals: 2 },
  { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽', symbol: 'MX$', decimals: 2 },
  { code: 'MYR', name: 'Malaysian Ringgit', flag: '🇲🇾', symbol: 'RM', decimals: 2 },
  { code: 'MZN', name: 'Mozambican Metical', flag: '🇲🇿', symbol: 'MT', decimals: 2 },
  { code: 'NAD', name: 'Namibian Dollar', flag: '🇳🇦', symbol: 'N$', decimals: 2 },
  { code: 'NGN', name: 'Nigerian Naira', flag: '🇳🇬', symbol: '₦', decimals: 2 },
  { code: 'NIO', name: 'Nicaraguan Córdoba', flag: '🇳🇮', symbol: 'C$', decimals: 2 },
  { code: 'NOK', name: 'Norwegian Krone', flag: '🇳🇴', symbol: 'kr', decimals: 2 },
  { code: 'NPR', name: 'Nepalese Rupee', flag: '🇳🇵', symbol: 'Rs', decimals: 2 },
  { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿', symbol: 'NZ$', decimals: 2 },
  { code: 'OMR', name: 'Omani Rial', flag: '🇴🇲', symbol: 'ر.ع.', decimals: 3 },
  { code: 'PAB', name: 'Panamanian Balboa', flag: '🇵🇦', symbol: 'B/.', decimals: 2 },
  { code: 'PEN', name: 'Peruvian Sol', flag: '🇵🇪', symbol: 'S/', decimals: 2 },
  { code: 'PGK', name: 'Papua New Guinean Kina', flag: '🇵🇬', symbol: 'K', decimals: 2 },
  { code: 'PHP', name: 'Philippine Peso', flag: '🇵🇭', symbol: '₱', decimals: 2 },
  { code: 'PKR', name: 'Pakistani Rupee', flag: '🇵🇰', symbol: 'Rs', decimals: 2 },
  { code: 'PLN', name: 'Polish Zloty', flag: '🇵🇱', symbol: 'zł', decimals: 2 },
  { code: 'PYG', name: 'Paraguayan Guarani', flag: '🇵🇾', symbol: '₲', decimals: 0 },
  { code: 'QAR', name: 'Qatari Riyal', flag: '🇶🇦', symbol: 'ر.ق', decimals: 2 },
  { code: 'RON', name: 'Romanian Leu', flag: '🇷🇴', symbol: 'lei', decimals: 2 },
  { code: 'RSD', name: 'Serbian Dinar', flag: '🇷🇸', symbol: 'дин.', decimals: 0 },
  { code: 'RUB', name: 'Russian Ruble', flag: '🇷🇺', symbol: '₽', decimals: 2 },
  { code: 'RWF', name: 'Rwandan Franc', flag: '🇷🇼', symbol: 'RF', decimals: 0 },
  { code: 'SAR', name: 'Saudi Riyal', flag: '🇸🇦', symbol: 'ر.س', decimals: 2 },
  { code: 'SBD', name: 'Solomon Islands Dollar', flag: '🇸🇧', symbol: 'SI$', decimals: 2 },
  { code: 'SCR', name: 'Seychellois Rupee', flag: '🇸🇨', symbol: 'Rs', decimals: 2 },
  { code: 'SDG', name: 'Sudanese Pound', flag: '🇸🇩', symbol: 'ج.س.', decimals: 2 },
  { code: 'SEK', name: 'Swedish Krona', flag: '🇸🇪', symbol: 'kr', decimals: 2 },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬', symbol: 'S$', decimals: 2 },
  { code: 'SHP', name: 'Saint Helena Pound', flag: '🇸🇭', symbol: '£', decimals: 2 },
  { code: 'SLE', name: 'Sierra Leonean Leone', flag: '🇸🇱', symbol: 'Le', decimals: 2 },
  { code: 'SLL', name: 'Sierra Leonean Leone (Old)', flag: '🇸🇱', symbol: 'Le', decimals: 0 },
  { code: 'SOS', name: 'Somali Shilling', flag: '🇸🇴', symbol: 'Sh', decimals: 0 },
  { code: 'SRD', name: 'Surinamese Dollar', flag: '🇸🇷', symbol: '$', decimals: 2 },
  { code: 'SSP', name: 'South Sudanese Pound', flag: '🇸🇸', symbol: '£', decimals: 2 },
  { code: 'STN', name: 'São Tomé and Príncipe Dobra', flag: '🇸🇹', symbol: 'Db', decimals: 2 },
  { code: 'SVC', name: 'Salvadoran Colón', flag: '🇸🇻', symbol: '$', decimals: 2 },
  { code: 'SYP', name: 'Syrian Pound', flag: '🇸🇾', symbol: '£', decimals: 0 },
  { code: 'SZL', name: 'Swazi Lilangeni', flag: '🇸🇿', symbol: 'L', decimals: 2 },
  { code: 'THB', name: 'Thai Baht', flag: '🇹🇭', symbol: '฿', decimals: 2 },
  { code: 'TJS', name: 'Tajikistani Somoni', flag: '🇹🇯', symbol: 'SM', decimals: 2 },
  { code: 'TMT', name: 'Turkmenistani Manat', flag: '🇹🇲', symbol: 'T', decimals: 2 },
  { code: 'TND', name: 'Tunisian Dinar', flag: '🇹🇳', symbol: 'د.ت', decimals: 3 },
  { code: 'TOP', name: 'Tongan Paʻanga', flag: '🇹🇴', symbol: 'T$', decimals: 2 },
  { code: 'TRY', name: 'Turkish Lira', flag: '🇹🇷', symbol: '₺', decimals: 2 },
  { code: 'TTD', name: 'Trinidad and Tobago Dollar', flag: '🇹🇹', symbol: 'TT$', decimals: 2 },
  { code: 'TWD', name: 'New Taiwan Dollar', flag: '🇹🇼', symbol: 'NT$', decimals: 2 },
  { code: 'TZS', name: 'Tanzanian Shilling', flag: '🇹🇿', symbol: 'TSh', decimals: 2 },
  { code: 'UAH', name: 'Ukrainian Hryvnia', flag: '🇺🇦', symbol: '₴', decimals: 2 },
  { code: 'UGX', name: 'Ugandan Shilling', flag: '🇺🇬', symbol: 'USh', decimals: 0 },
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸', symbol: '$', decimals: 2 },
  { code: 'UYU', name: 'Uruguayan Peso', flag: '🇺🇾', symbol: '$U', decimals: 2 },
  { code: 'UZS', name: 'Uzbekistani Som', flag: '🇺🇿', symbol: "so'm", decimals: 0 },
  { code: 'VES', name: 'Venezuelan Bolívar Soberano', flag: '🇻🇪', symbol: 'Bs.', decimals: 2 },
  { code: 'VND', name: 'Vietnamese Dong', flag: '🇻🇳', symbol: '₫', decimals: 0 },
  { code: 'VUV', name: 'Vanuatu Vatu', flag: '🇻🇺', symbol: 'VT', decimals: 0 },
  { code: 'WST', name: 'Samoan Tala', flag: '🇼🇸', symbol: 'WS$', decimals: 2 },
  { code: 'XAF', name: 'Central African CFA Franc', flag: '🇨🇫', symbol: 'FCFA', decimals: 0 },
  { code: 'XCD', name: 'East Caribbean Dollar', flag: '🇦🇬', symbol: 'EC$', decimals: 2 },
  { code: 'XDR', name: 'Special Drawing Rights', flag: '🌐', symbol: 'SDR', decimals: 2 },
  { code: 'XOF', name: 'West African CFA Franc', flag: '🇸🇳', symbol: 'CFA', decimals: 0 },
  { code: 'XPF', name: 'CFP Franc', flag: '🇵🇫', symbol: '₣', decimals: 0 },
  { code: 'YER', name: 'Yemeni Rial', flag: '🇾🇪', symbol: '﷼', decimals: 0 },
  { code: 'ZAR', name: 'South African Rand', flag: '🇿🇦', symbol: 'R', decimals: 2 },
  { code: 'ZMW', name: 'Zambian Kwacha', flag: '🇿🇲', symbol: 'ZK', decimals: 2 },
  { code: 'ZWL', name: 'Zimbabwean Dollar', flag: '🇿🇼', symbol: '$', decimals: 2 },
];

export const CURRENCY_MAP: Record<string, Currency> = Object.fromEntries(
  CURRENCIES.map(c => [c.code, c])
);

export function getCurrency(code: string): Currency | undefined {
  return CURRENCY_MAP[code.toUpperCase()];
}

export function getCurrencyCodes(): string[] {
  return CURRENCIES.map(c => c.code);
}

export const MAJOR_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'CNY', 'INR', 'BRL', 'MXN', 'SGD', 'HKD', 'KRW', 'SEK', 'NOK', 'DKK', 'PLN', 'THB', 'IDR', 'MYR', 'PHP', 'CZK', 'HUF', 'ILS', 'CLP', 'ZAR', 'TRY', 'AED', 'SAR', 'QAR', 'KWD', 'BHD', 'OMR', 'JOD', 'EGP', 'NGN', 'KES', 'GHS', 'TZS', 'UGX', 'XOF', 'XAF'];

// Locale mapping for major currencies (BCP 47 locale codes)
// Currencies with comma as decimal separator use locales like de-DE, fr-FR, pt-BR, etc.
const CURRENCY_LOCALES: Record<string, string> = {
  USD: 'en-US', EUR: 'de-DE', GBP: 'en-GB', JPY: 'ja-JP', CHF: 'de-CH',
  CAD: 'en-CA', AUD: 'en-AU', CNY: 'zh-CN', INR: 'en-IN', BRL: 'pt-BR',
  MXN: 'es-MX', KRW: 'ko-KR', SGD: 'en-SG', HKD: 'zh-HK', NZD: 'en-NZ',
  SEK: 'sv-SE', NOK: 'nb-NO', DKK: 'da-DK', PLN: 'pl-PL', CZK: 'cs-CZ',
  HUF: 'hu-HU', RON: 'ro-RO', BGN: 'bg-BG', HRK: 'hr-HR', RUB: 'ru-RU',
  TRY: 'tr-TR', ZAR: 'en-ZA', ILS: 'he-IL', AED: 'ar-AE', SAR: 'ar-SA',
  THB: 'th-TH', MYR: 'ms-MY', IDR: 'id-ID', PHP: 'en-PH', VND: 'vi-VN',
  TWD: 'zh-TW', CLP: 'es-CL', COP: 'es-CO', PEN: 'es-PE', ARS: 'es-AR',
};

export function getLocaleForCurrency(code: string): string {
  return CURRENCY_LOCALES[code] || 'en-US';
}

export function formatNumberLocale(value: number, currencyCode: string, decimals?: number): string {
  const locale = getLocaleForCurrency(currencyCode);
  const meta = getCurrency(currencyCode);
  const d = decimals ?? meta?.decimals ?? 2;
  
  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
      useGrouping: true,
    }).format(value);
  } catch {
    // Fallback to basic formatting
    const factor = Math.pow(10, d);
    return (Math.round(value * factor) / factor).toFixed(d);
  }
}

export function parseNumberLocale(value: string, currencyCode: string): number {
  const locale = getLocaleForCurrency(currencyCode);
  try {
    // Use Intl.NumberFormat to detect the decimal and group separators for this locale
    const formatter = new Intl.NumberFormat(locale);
    const parts = formatter.formatToParts(12345.67);
    
    let decimalSep = '.';
    let groupSep = ',';
    
    for (const part of parts) {
      if (part.type === 'decimal') decimalSep = part.value;
      if (part.type === 'group') groupSep = part.value;
    }
    
    // Normalize: replace locale group separator with nothing, locale decimal separator with '.'
    let cleaned = value;
    if (groupSep) {
      const escapedGroup = groupSep.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      cleaned = cleaned.replace(new RegExp(escapedGroup, 'g'), '');
    }
    if (decimalSep !== '.') {
      const escapedDecimal = decimalSep.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      cleaned = cleaned.replace(new RegExp(escapedDecimal, 'g'), '.');
    }
    
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  } catch {
    // Fallback: remove all non-numeric except . and -
    const parsed = parseFloat(value.replace(/[^\d.-]/g, ''));
    return isNaN(parsed) ? 0 : parsed;
  }
}