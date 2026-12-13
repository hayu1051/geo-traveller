import { useState } from 'react'
import type { City } from '../../data/types.ts'
import Furi from '../furigana/Furi.tsx'
import styles from './LivePlayer.module.css'

/*
 * ライブ映像が無い都市に出す写真。LivePlayer と同じ枠（16:9）を使うので、
 * 都市を切り替えてもパネルの高さが変わらない。見た目の部品も LivePlayer.module.css と共有している。
 *
 * 写真は Wikimedia Commons が配信している画像をそのまま埋め込む。
 * リポジトリには画像を持たないので、取得できない場合（オフライン、ファイルの削除など）がありうる。
 * そのときは写真の枠ごと「準備中です」の表示に切り替える。壊れた画像のアイコンは出さない。
 *
 * 失敗の状態は、都市を選び直すと作り直されて消える。親が key に都市 id を渡しているため。
 *
 * 作者・ライセンス・出典は、写真の下に必ず出す。CC BY / CC BY-SA の表示義務のため。
 * 出典のリンクは Commons の写真のページ。ライセンスの名前から、ライセンス本文へ飛べる。
 */

type Props = {
  city: City
}

function PlacePhoto({ city }: Props) {
  const [failed, setFailed] = useState(false)
  const { photo } = city

  if (photo === undefined || failed) {
    return (
      <section className={styles.live}>
        <div className={styles.header}>
          <span className={styles.caption}>
            <Furi>ライブ映像</Furi>
          </span>
        </div>
        <div className={styles.empty}>
          <div className={styles.emptyTitle}>
            <Furi>ライブカメラは準備中です</Furi>
          </div>
          <div className={styles.emptyText}>
            <Furi>この都市の配信はこれから選びます。</Furi>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.live}>
      <div className={styles.header}>
        <span className={styles.caption}>
          <Furi>都市の写真</Furi>
        </span>
      </div>

      <div className={styles.frame}>
        <img
          className={styles.photo}
          src={photo.src}
          alt={`${city.nameJa}の写真`}
          decoding="async"
          onError={() => {
            setFailed(true)
          }}
        />
      </div>

      <div className={styles.foot}>
        <span className={styles.credit}>
          <Furi>写真</Furi>：{photo.author}（
          <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">
            {photo.license}
          </a>
          ）／<Furi>出典</Furi>：
          <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">
            Wikimedia Commons
          </a>
        </span>
      </div>
    </section>
  )
}

export default PlacePhoto
