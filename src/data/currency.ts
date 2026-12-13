import type { CurrencyCode } from './types'

/**
 * 日本円への換算レート表。1 単位の通貨が日本円でいくらか。
 *
 * 実行時に API から取らず、固定値で持つ（Issue #45 案 A）。
 * 教えたいのは「1 ドルはだいたい 160 円」という桁の感覚なので、細かい精度は要らない。
 * 外部サービスが止まっても欄が空かない。古くなること自体が「為替は動く」という学びになる。
 *
 * 値は小数の細かさをそろえず、有効数字 3 桁ほどに丸めている。
 * 更新するときは RATES_AS_OF も同時に直す。
 */
export const RATES_AS_OF = { year: 2026, month: 12 } as const

export const JPY_PER_UNIT: Record<CurrencyCode, number> = {
  JPY: 1,
  KRW: 0.122,
  TWD: 4.88,
  PHP: 2.52,
  CNY: 24.1,
  HKD: 20.6,
  IDR: 0.00876,
  SGD: 124,
  MYR: 38.7,
  THB: 4.75,
  INR: 1.74,
  MVR: 10.4,
  AED: 43.9,
  RUB: 1.95,
  TRY: 3.15,
  EUR: 174,
  GBP: 209,
  ISK: 1.28,
  KES: 1.24,
  EGP: 2.97,
  ZAR: 9.23,
  NGN: 0.118,
  USD: 161,
  MXN: 8.12,
  BRL: 28,
  PEN: 46.5,
  FJD: 69.8,
  NZD: 86.9,
  AUD: 105,
}
