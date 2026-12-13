export const CONTINENTS = [
  'アジア',
  'ヨーロッパ',
  'アフリカ',
  '北アメリカ',
  '南アメリカ',
  'オセアニア',
] as const

export type Continent = (typeof CONTINENTS)[number]

/**
 * 都市の写真。Wikimedia Commons が配信している画像を埋め込んで表示する。
 * 画像のコピーはリポジトリに持たない。選んだ理由と差し替え候補は
 * docs/city-photo-credits.md にある。
 *
 * 作者・ライセンス・出典は、画面に必ず出す。CC BY / CC BY-SA の表示義務のため。
 */
export type CityPhoto = {
  /** Wikimedia が縮小して配信している画像の URL。幅は標準の 960px */
  src: string
  /** 作者名。Commons のページに書かれているとおりに写す */
  author: string
  /** ライセンスの名前。例: CC BY-SA 4.0 */
  license: string
  /** ライセンス本文の URL */
  licenseUrl: string
  /** Commons の写真のページ。出典としてリンクする */
  sourceUrl: string
}

/** アプリが扱う通貨コード。都市を足して新しい通貨が要るときは、ここと換算レート表に足す */
export type CurrencyCode =
  | 'JPY'
  | 'KRW'
  | 'TWD'
  | 'PHP'
  | 'CNY'
  | 'HKD'
  | 'IDR'
  | 'SGD'
  | 'MYR'
  | 'THB'
  | 'INR'
  | 'MVR'
  | 'AED'
  | 'RUB'
  | 'TRY'
  | 'EUR'
  | 'GBP'
  | 'ISK'
  | 'KES'
  | 'EGP'
  | 'ZAR'
  | 'NGN'
  | 'USD'
  | 'MXN'
  | 'BRL'
  | 'PEN'
  | 'FJD'
  | 'NZD'
  | 'AUD'

/*
 * フィールド名はデザイン原案（Geo Traveller.dc.html）の CITIES に合わせている。
 * lng / pop / cont のような短い名前は読みやすさでは不利だが、原案からロジックを
 * 移植するときに書き換えが要らない利点を取った。
 */
export type City = {
  id: string
  /** 日本語の都市名。画面に出る名前 */
  nameJa: string
  /** ふりがな用の読み。ひらがな（#16 と検索で使う） */
  yomi: string
  /** 現地表記。東京なら Tokyo、カイロなら القاهرة */
  nameLocal: string
  country: string
  /** 国旗の絵文字 */
  flag: string
  /** 緯度。北が + 、南が - */
  lat: number
  /** 経度。東が + 、西が - 。都市の「実際の」経度で、標準時の経線とは別物 */
  lng: number
  /**
   * 都市圏の人口（万人）。行政区画ではなく都市的な集積で数える。国連 World
   * Urbanization Prospects の urban agglomeration に合わせているので、東京は
   * 東京都の 1400 ではなく東京圏の 3700。都市を足すときも同じ基準で拾う
   */
  pop: number
  /** IANA タイムゾーン。Intl.DateTimeFormat にそのまま渡す */
  tz: string
  cont: Continent
  lang: string
  cur: string
  /** 通貨コード（ISO 4217）。換算レート表のキー。表示用の cur から切り出さず、別に持つ */
  curCode: CurrencyCode
  /** 豆知識。探索モードで表示する */
  trivia: string
  /** ライブ映像の YouTube ID。無い都市ではキーごと省略する */
  yt?: string
  /** ライブ映像の説明。yt があるときだけ持つ */
  ytNote?: string
  /**
   * 写真。ライブ映像が無い都市だけが持つ（yt と同時には持たない）。
   * 映像がある都市の表示は変えない。無い都市ではキーごと省略する
   */
  photo?: CityPhoto
}
