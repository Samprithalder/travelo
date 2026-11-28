import type { ExchangeRates } from '../types';

/**
 * Static fallback rates (base: EUR) — updated periodically.
 * Source: ECB reference rates, approximated for offline resilience.
 * Last updated: 2026-11-28
 */
export const FALLBACK_RATES: Record<string, number> = {
  AED: 3.998, AFN: 77.24, ALL: 97.21, AMD: 425.5, ANG: 1.949, AOA: 975.4,
  ARS: 1065.2, AUD: 1.643, AWG: 1.993, AZN: 1.859, BAM: 1.955, BBD: 2.237,
  BDT: 128.7, BGN: 1.955, BHD: 0.416, BIF: 3228.0, BMD: 1.066, BND: 1.435,
  BOB: 7.337, BRL: 5.987, BSD: 1.066, BTC: 0.000023, BTN: 91.67, BWP: 14.56,
  BYN: 3.456, BZD: 2.144, CAD: 1.485, CDF: 3100.0, CHF: 0.939, CLF: 0.036,
  CLP: 1045.0, CNH: 7.892, CNY: 7.878, COP: 4680.0, CRC: 558.4, CUC: 1.066,
  CUP: 28.32, CVE: 112.3, CZK: 25.18, DJF: 189.6, DKK: 7.458, DOP: 65.43,
  DZD: 148.6, EGP: 52.85, ERN: 16.83, ETB: 141.2, EUR: 1.0, FJD: 2.438,
  FKP: 0.831, GBP: 0.831, GEL: 2.945, GGP: 0.831, GHS: 16.56, GIP: 0.831,
  GMD: 75.32, GNF: 9250.0, GTQ: 8.287, GYD: 222.3, HKD: 8.317, HNL: 27.75,
  HRK: 7.534, HTG: 141.8, HUF: 395.8, IDR: 16900.0, ILS: 3.962, IMP: 0.831,
  INR: 91.67, IQD: 1395.0, IRR: 44800.0, ISK: 148.2, JEP: 0.831, JMD: 168.4,
  JOD: 0.754, JPY: 164.8, KES: 137.8, KGS: 94.32, KHR: 4380.0, KMF: 494.2,
  KPW: 950.0, KRW: 1462.0, KWD: 0.325, KYD: 0.887, KZT: 528.4, LAK: 23500.0,
  LBP: 95000.0, LKR: 325.6, LRD: 205.4, LSL: 19.52, LYD: 5.238, MAD: 10.74,
  MDL: 19.68, MGA: 4950.0, MKD: 61.58, MMK: 2300.0, MNT: 3700.0, MOP: 8.558,
  MRU: 42.45, MUR: 49.87, MVR: 16.54, MWK: 1850.0, MXN: 21.85, MYR: 4.662,
  MZN: 68.94, NAD: 19.52, NGN: 1780.0, NIO: 39.62, NOK: 11.56, NPR: 146.8,
  NZD: 1.812, OMR: 0.410, PAB: 1.066, PEN: 4.045, PGK: 4.012, PHP: 61.23,
  PKR: 296.8, PLN: 4.302, PYG: 8450.0, QAR: 3.885, RON: 4.973, RSD: 117.1,
  RUB: 98.54, RWF: 1480.0, SAR: 4.000, SBD: 8.895, SCR: 14.56, SDG: 640.0,
  SEK: 11.26, SGD: 1.435, SHP: 0.831, SLE: 24.58, SLL: 24580.0, SOS: 602.0,
  SRD: 38.54, SSP: 1350.0, STN: 24.58, SVC: 9.302, SYP: 13500.0, SZL: 19.52,
  THB: 36.82, TJS: 11.56, TMT: 3.792, TND: 3.398, TOP: 2.562, TRY: 36.45,
  TTD: 7.228, TWD: 34.78, TZS: 2850.0, UAH: 44.52, UGX: 4050.0, USD: 1.066,
  UYU: 43.56, UZS: 13500.0, VES: 38.50, VND: 27300.0, VUV: 132.4, WST: 2.945,
  XAF: 655.9, XCD: 2.880, XDR: 0.791, XOF: 655.9, XPF: 119.3, YER: 266.5,
  ZAR: 19.52, ZMW: 28.45, ZWL: 26.50,
};

export function getFallbackRates(): ExchangeRates {
  return {
    base: 'EUR',
    date: '2026-11-28',
    rates: FALLBACK_RATES,
    source: 'fallback',
    fetchedAt: Date.now(),
  };
}