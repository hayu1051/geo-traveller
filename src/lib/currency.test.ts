import { describe, expect, it } from 'vitest'
import { CITIES } from '../data/cities.ts'
import { JPY_PER_UNIT } from '../data/currency.ts'
import { currencyName, formatRateText, formatYen, yenRate } from './currency.ts'

describe('yenRate', () => {
  it('1 単位で 1 円以上ある通貨は 1 単位のまま', () => {
    expect(yenRate('THB')).toEqual({ units: 1, yen: JPY_PER_UNIT.THB })
    expect(yenRate('USD').units).toBe(1)
  })

  it('1 円に満たない通貨は単位を 10 倍ずつ増やす', () => {
    expect(yenRate('KRW').units).toBe(100)
    expect(yenRate('IDR').units).toBe(1000)
  })

  it('単位を直したあとの円は、どの通貨でも 1 円以上になる', () => {
    for (const code of Object.keys(JPY_PER_UNIT) as (keyof typeof JPY_PER_UNIT)[]) {
      expect(yenRate(code).yen, code).toBeGreaterThanOrEqual(1)
    }
  })
})

describe('formatYen', () => {
  it('10 円以上は整数、10 円未満は小数 1 桁、.0 は付けない', () => {
    expect(formatYen(161)).toBe('161')
    expect(formatYen(12.2)).toBe('12')
    expect(formatYen(4.75)).toBe('4.8')
    expect(formatYen(5)).toBe('5')
  })
})

describe('currencyName', () => {
  it('かっこの前を返す。かっこが無ければそのまま', () => {
    expect(currencyName('バーツ（THB）')).toBe('バーツ')
    expect(currencyName('NZドル（NZD）')).toBe('NZドル')
    expect(currencyName('ドル')).toBe('ドル')
  })
})

describe('formatRateText', () => {
  it('日本円は換算しないので null', () => {
    expect(formatRateText('円（JPY）', 'JPY')).toBeNull()
  })

  it('単位をそろえた文を返す', () => {
    expect(formatRateText('バーツ（THB）', 'THB')).toBe('1 バーツ ≒ 4.8 円')
    expect(formatRateText('ウォン（KRW）', 'KRW')).toBe('100 ウォン ≒ 12 円')
    expect(formatRateText('ルピア（IDR）', 'IDR')).toBe('1000 ルピア ≒ 8.8 円')
  })

  it('日本以外の全都市で文が作れ、日本の都市だけが null になる', () => {
    for (const city of CITIES) {
      const text = formatRateText(city.cur, city.curCode)
      if (city.curCode === 'JPY') expect(text, city.nameJa).toBeNull()
      else expect(text, city.nameJa).toMatch(/^\d+ .+ ≒ [\d.]+ 円$/)
    }
  })
})
