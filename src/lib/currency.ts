import { JPY_PER_UNIT, RATES_AS_OF } from '../data/currency.ts'
import type { CurrencyCode } from '../data/types.ts'

/*
 * 通貨を日本円に直して見せる。値と計算だけで、画面は知らない。
 *
 * 教えたいのは桁の感覚。「1 ルピア ≒ 0.0088 円」は読めないので、
 * 1 単位が小さい通貨は 10・100・1000 単位に直して、円が一桁になるようにする。
 */

/** 換算後の円がこれ未満なら、単位を 10 倍にして読みやすくする */
const MIN_YEN = 5

/** 単位を増やす上限。ここまで増やしても足りない通貨は無い想定 */
const MAX_UNITS = 1_000_000

export type YenRate = {
  /** 何単位ぶんか。1・10・100 … */
  units: number
  /** それが日本円でいくらか。表示用に丸める前の値 */
  yen: number
}

/**
 * 通貨 1 単位 → 日本円 を、読みやすい単位にそろえる。
 * 1 単位で 1 円以上あるものは 1 のまま（バーツは「1 バーツ ≒ 4.8 円」）。
 * 1 円に満たないものだけ、円が MIN_YEN 以上になるまで 10 倍にする。
 */
export function yenRate(code: CurrencyCode): YenRate {
  const perUnit = JPY_PER_UNIT[code]
  if (perUnit >= 1) return { units: 1, yen: perUnit }

  let units = 1
  while (perUnit * units < MIN_YEN && units < MAX_UNITS) units *= 10
  return { units, yen: perUnit * units }
}

/** 円の丸め。10 円以上は整数、10 円未満は小数 1 桁（.0 は付けない） */
export function formatYen(yen: number): string {
  if (yen >= 10) return String(Math.round(yen))
  return String(Math.round(yen * 10) / 10)
}

/** 表示用の通貨名。「バーツ（THB）」→「バーツ」 */
export function currencyName(cur: string): string {
  const open = cur.indexOf('（')
  return open === -1 ? cur : cur.slice(0, open)
}

/**
 * 「1 バーツ ≒ 4.8 円」の形の文。日本円そのものには換算しないので null を返す。
 * 呼ぶ側は null のとき「日本のお金です」と出す。
 */
export function formatRateText(cur: string, code: CurrencyCode): string | null {
  if (code === 'JPY') return null
  const { units, yen } = yenRate(code)
  return `${String(units)} ${currencyName(cur)} ≒ ${formatYen(yen)} 円`
}

/** 日本の都市に出す文。日本円は日本円に換算しない */
export const HOME_CURRENCY_TEXT = '日本のお金です'

/** 画面に出す換算の文。日本円のときだけ HOME_CURRENCY_TEXT */
export function describeRate(cur: string, code: CurrencyCode): string {
  return formatRateText(cur, code) ?? HOME_CURRENCY_TEXT
}

/** 「およそ」と、いつのレートかを伝える注記。為替は動くことも一緒に伝える */
export const RATE_NOTE = `およそのレート（${String(RATES_AS_OF.year)} 年 ${String(RATES_AS_OF.month)} 月ごろ）`
