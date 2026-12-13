# 都市写真のクレジットと選定の記録

Issue #44「ライブ映像が無い都市に写真を出す」で使う、30 都市ぶんの写真の出どころと選んだ理由の記録です。写真はすべて [Wikimedia Commons](https://commons.wikimedia.org/) から選びました。

この文書は次の 2 つのために残します。

- 画面に出す出典・利用条件（作者、ライセンス）の元データにする
- 後から「なぜこの写真か」「差し替えるなら何があるか」をたどれるようにする

## 使い方：Commons の画像を埋め込む

写真は**ダウンロードしてリポジトリに置かず**、Wikimedia Commons が配信している画像をそのまま埋め込んで表示します（ホットリンク）。地図データや YouTube と同じく、実行時に外部から取得する形です。

- 画像は Wikimedia が縮小して配信している版を使う。幅は 960px など、Wikimedia が受け付ける標準の幅に固定する
- 取得できないとき（オフライン、ファイルの削除など）は、いまの「準備中です」相当の表示に戻す
- 画像のコピーをリポジトリに持たないので、CC BY-SA の「加工した写真を同じ条件で公開する」義務は、このアプリでは生じない。作者・ライセンス名・出典リンクの**表示は必要**
- Commons では同じファイル名のまま画像を上書きできる。見た目が変わっていないか、定期的に確認する（下の「確認のしかた」）

## 選び方

次の条件で Commons の検索結果を絞り、残った候補を**目で見て**選びました。

- JPEG、横幅 1600px 以上、横長（縦横比 1.35〜2.1）
- ライセンスが CC0・パブリックドメイン・CC BY・CC BY-SA のどれか。NC（非営利のみ）と ND（改変禁止）は使わない
- 作者名が分かる。利用制限の記載が無い
- 夜景は避ける（ライトアップ自体が著作物になる場合があるため）
- 地図・図面・内装・人物が大きく写った写真は避ける

## 表示の義務

| ライセンス | 作者・ライセンス名・出典リンクの表示 |
| --- | --- |
| CC0 / パブリックドメイン | 不要（出すと丁寧） |
| CC BY | 必要 |
| CC BY-SA | 必要 |

画像は埋め込みで表示し、コピーも加工もしないので、「縮小して使用」などの添え書きは要らない。

## 確認のしかた

作者とライセンスは Commons の API が返した値で、あとから変更・削除されることがあります。**採用する写真は、ページを開いて次を見直し、「確認」の欄に印を付けます。**

1. ライセンス欄が、下の表と同じか
2. 作者名が、下の表と同じか
3. 写真が削除や差し替えをされていないか。**画像そのものを開いて、ここに書いた選んだ理由のとおりの写真かを目で見る**

埋め込みの画像は、Commons 側で上書きされると表示も変わります。写真を採用する前と、公開後も時々この確認を繰り返してください。

## 本命 30 枚

「確認」は、Commons のページで見直したら ✓ にする。

| 都市 | 写真（Commons のページ） | 作者 | ライセンス | 大きさ | 表示 | 確認 |
| --- | --- | --- | --- | --- | --- | --- |
| ソウル | [North View of Seoul from Namsan Park, Korea](https://commons.wikimedia.org/wiki/File:North_View_of_Seoul_from_Namsan_Park,_Korea.jpg) | Ken Eckert | CC BY-SA 4.0 | 2000×1333 | 表示＋継承 | ☐ |
| 台北 | [Taipei Skyline 2021](https://commons.wikimedia.org/wiki/File:Taipei_Skyline_2021.jpg) | 毛貓大少爺 | CC BY-SA 2.0 | 2048×1151 | 表示＋継承 | ☐ |
| マニラ | [Manila as seen from Intramuros](https://commons.wikimedia.org/wiki/File:Manila_as_seen_from_Intramuros.jpg) | Andrew Moore | CC BY-SA 2.0 | 5170×3447 | 表示＋継承 | ☐ |
| 北京 | [Skyline of Beijing CBD from the southeast (20210907094…](https://commons.wikimedia.org/wiki/File:Skyline_of_Beijing_CBD_from_the_southeast_(20210907094201).jpg) | N509FZ | CC BY-SA 4.0 | 6143×4095 | 表示＋継承 | ☐ |
| 香港 | [Hong Kong Island Skyline 2009](https://commons.wikimedia.org/wiki/File:Hong_Kong_Island_Skyline_2009.jpg) | WiNG | CC BY-SA 3.0 | 2256×1269 | 表示＋継承 | ☐ |
| ジャカルタ | [Jakarta Panorama](https://commons.wikimedia.org/wiki/File:Jakarta_Panorama.jpg) | Gunawan Kartapranata | CC BY-SA 3.0 | 2772×1355 | 表示＋継承 | ☐ |
| シンガポール | [Skyline, Marina Bay, Singapur, 2023-08-17, DD 20](https://commons.wikimedia.org/wiki/File:Skyline,_Marina_Bay,_Singapur,_2023-08-17,_DD_20.jpg) | Diego Delso | CC BY-SA 4.0 | 7294×4315 | 表示＋継承 | ☐ |
| クアラルンプール | [Kuala Lumpur Malaysia Skyline-03](https://commons.wikimedia.org/wiki/File:Kuala_Lumpur_Malaysia_Skyline-03.jpg) | CEphoto, Uwe Aranas | CC BY-SA 3.0 | 3526×2351 | 表示＋継承 | ☐ |
| バンコク | [วัดพระศรีรัตนศาสดาราม วัดพระแก้ว กรุงเทพมหานคร - Wat P…](https://commons.wikimedia.org/wiki/File:%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B9%81%E0%B8%81%E0%B9%89%E0%B8%A7_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_-_Wat_Phra_Kaew,_Temple_of_Emerald_Buddha,_Bangkok,_Thailand.jpg) | Basile Morin | CC BY-SA 4.0 | 4156×3014 | 表示＋継承 | ☐ |
| ニューデリー | [Delhi, India, Rajpath and India Gate](https://commons.wikimedia.org/wiki/File:Delhi,_India,_Rajpath_and_India_Gate.jpg) | Vyacheslav Argenberg | CC BY 4.0 | 3072×2048 | 表示 | ☐ |
| マレ | [Malé Maldives (1)](https://commons.wikimedia.org/wiki/File:Mal%C3%A9_Maldives_(1).jpg) | Gzzz | CC BY-SA 4.0 | 4708×2301 | 表示＋継承 | ☐ |
| ドバイ | [Dubai Skyline mit Burj Khalifa (18241030269)](https://commons.wikimedia.org/wiki/File:Dubai_Skyline_mit_Burj_Khalifa_(18241030269).jpg) | Tim Reckmann from Hamm, Deutschland | CC BY 2.0 | 5289×3526 | 表示 | ☐ |
| モスクワ | [Red Square in Moscow (general view in 2025)](https://commons.wikimedia.org/wiki/File:Red_Square_in_Moscow_(general_view_in_2025).jpg) | Юрий Д.К. | CC BY 4.0 | 8205×5206 | 表示 | ☐ |
| イスタンブール | [Exterior of Sultan Ahmed I Mosque in Istanbul, Turkey …](https://commons.wikimedia.org/wiki/File:Exterior_of_Sultan_Ahmed_I_Mosque_in_Istanbul,_Turkey_002.jpg) | Moonik | CC BY-SA 3.0 | 4238×2766 | 表示＋継承 | ☐ |
| ベルリン | [Berlin Mitte June 2023 01](https://commons.wikimedia.org/wiki/File:Berlin_Mitte_June_2023_01.jpg) | ArildV | CC BY-SA 4.0 | 4692×2933 | 表示＋継承 | ☐ |
| ローマ | [Colosseum of Rome and Roman forum](https://commons.wikimedia.org/wiki/File:Colosseum_of_Rome_and_Roman_forum.jpg) | Wilfredo Rodríguez (Wilfredor) | CC0 | 7316×4330 | 不要 | ☐ |
| パリ | [Bir-Hakeim Bridge and Eiffel Tower, Paris](https://commons.wikimedia.org/wiki/File:Bir-Hakeim_Bridge_and_Eiffel_Tower,_Paris.jpg) | Ibex73 | CC BY-SA 4.0 | 4896×2752 | 表示＋継承 | ☐ |
| ロンドン | [Tower Bridge from London City Hall 2015](https://commons.wikimedia.org/wiki/File:Tower_Bridge_from_London_City_Hall_2015.jpg) | Colin | CC BY-SA 4.0 | 14258×8021 | 表示＋継承 | ☐ |
| マドリード | [Palacio de Comunicaciones - 47](https://commons.wikimedia.org/wiki/File:Palacio_de_Comunicaciones_-_47.jpg) | Carlos Delgado | CC BY-SA 3.0 | 4128×2061 | 表示＋継承 | ☐ |
| レイキャビク | [View of Reykjavík from Hallgrímskirkja, 20230507 1229 …](https://commons.wikimedia.org/wiki/File:View_of_Reykjav%C3%ADk_from_Hallgr%C3%ADmskirkja,_20230507_1229_5733.jpg) | Jakub Hałun | CC BY-SA 4.0 | 5693×3800 | 表示＋継承 | ☐ |
| ナイロビ | [Uhuru Park Nairobi 03](https://commons.wikimedia.org/wiki/File:Uhuru_Park_Nairobi_03.jpg) | Francis Akuka for the Wikimedia Foundation | CC0 | 6000×4000 | 不要 | ☐ |
| カイロ | [Cairo skyline, Panoramic view, Egypt](https://commons.wikimedia.org/wiki/File:Cairo_skyline,_Panoramic_view,_Egypt.jpg) | Vyacheslav Argenberg | CC BY 4.0 | 3072×2048 | 表示 | ☐ |
| ケープタウン | [Cape Town Bo-Kaap 04](https://commons.wikimedia.org/wiki/File:Cape_Town_Bo-Kaap_04.jpg) | Ad Meskens | CC BY-SA 4.0 | 4939×3597 | 表示＋継承 | ☐ |
| ラゴス | [Ikoyi, Lagos, Nigeria](https://commons.wikimedia.org/wiki/File:Ikoyi,_Lagos,_Nigeria.jpg) | Reginald Bassey | CC BY-SA 4.0 | 5464×3640 | 表示＋継承 | ☐ |
| メキシコシティ | [Angel de la independencia170409](https://commons.wikimedia.org/wiki/File:Angel_de_la_independencia170409.jpg) | Carlos Valenzuela | CC BY-SA 4.0 | 5874×3998 | 表示＋継承 | ☐ |
| ロサンゼルス | [Skyline of Los Angeles, Downtown Los Angeles, Californ…](https://commons.wikimedia.org/wiki/File:Skyline_of_Los_Angeles,_Downtown_Los_Angeles,_California_13.jpg) | Levi Clancy | CC BY-SA 4.0 | 6016×3862 | 表示＋継承 | ☐ |
| リマ | [Palacio municipa Plaza Mayor, Lima Pérou en 2011](https://commons.wikimedia.org/wiki/File:Palacio_municipa_Plaza_Mayor,_Lima_P%C3%A9rou_en_2011.jpg) | Pierre André Leclercq | CC BY-SA 4.0 | 4020×2974 | 表示＋継承 | ☐ |
| スバ | [Gouvernment Building Suva MatthiasSuessen-8442](https://commons.wikimedia.org/wiki/File:Gouvernment_Building_Suva_MatthiasSuessen-8442.jpg) | User:Matthias Süßen | CC BY-SA 3.0 | 3581×1733 | 表示＋継承 | ☐ |
| オークランド | [Auckland skyline from harbor bridge, 20 September 2019](https://commons.wikimedia.org/wiki/File:Auckland_skyline_from_harbor_bridge,_20_September_2019.jpg) | Jack189417 | CC BY-SA 4.0 | 2694×1401 | 表示＋継承 | ☐ |
| ホノルル | [Waikiki Beach (2024)-L1004709](https://commons.wikimedia.org/wiki/File:Waikiki_Beach_(2024)-L1004709.jpg) | Frank Schulenburg | CC BY-SA 4.0 | 8487×5637 | 表示＋継承 | ☐ |

## 都市ごとの理由と差し替え候補

### ソウル（`seoul`）

**選んだ理由** 南山公園から見た高層ビル街と山並み。昼の写真で、街の広がりと地形が分かる

- 本命: [North View of Seoul from Namsan Park, Korea](https://commons.wikimedia.org/wiki/File:North_View_of_Seoul_from_Namsan_Park,_Korea.jpg) — Ken Eckert / CC BY-SA 4.0 / 2000×1333
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/North_View_of_Seoul_from_Namsan_Park%2C_Korea.jpg>
- 候補1: [Gyeonghoeru (Royal Banquet Hall) at Gyeongbokgung Pala…](https://commons.wikimedia.org/wiki/File:Gyeonghoeru_(Royal_Banquet_Hall)_at_Gyeongbokgung_Palace,_Seoul.jpg) — Frank Schulenburg / CC BY-SA 4.0 / 6425×4283
- 候補2: [Front view of the Imperial Throne Hall Geunjeongjeon a…](https://commons.wikimedia.org/wiki/File:Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg) — Basile Morin / CC BY-SA 4.0 / 6402×3601

### 台北（`taipei`）

**選んだ理由** 台北101と周りの街並み。青空で、塔がはっきり見える。幅 2048px とやや小さいが、表示は幅 960px 前後なので足りる

- 本命: [Taipei Skyline 2021](https://commons.wikimedia.org/wiki/File:Taipei_Skyline_2021.jpg) — 毛貓大少爺 / CC BY-SA 2.0 / 2048×1151
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Taipei_Skyline_2021.jpg>
- 候補1: [Taipei skyline 2014](https://commons.wikimedia.org/wiki/File:Taipei_skyline_2014.jpg) — Andrew Van Ova / CC BY 2.0 / 4233×2822
- 候補2: [Taipei Skyline 2016](https://commons.wikimedia.org/wiki/File:Taipei_Skyline_2016.jpg) — Sinchen.Lin / CC BY 2.0 / 6016×4016

### マニラ（`manila`）

**選んだ理由** イントラムロスから見た国立博物館と高層ビル。昼の写真。決め手に欠けるため、差し替えの余地あり

- 本命: [Manila as seen from Intramuros](https://commons.wikimedia.org/wiki/File:Manila_as_seen_from_Intramuros.jpg) — Andrew Moore / CC BY-SA 2.0 / 5170×3447
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Manila_as_seen_from_Intramuros.jpg>
- 候補1: [Manila, makati 03](https://commons.wikimedia.org/wiki/File:Manila,_makati_03.jpg) — Sailko / CC BY 3.0 / 5472×3648
- 候補2: [Manila, makati 01](https://commons.wikimedia.org/wiki/File:Manila,_makati_01.jpg) — Sailko / CC BY 3.0 / 5472×3648

### 北京（`beijing`）

**選んだ理由** 北京の高層ビル街（CBD）と手前の古い街並み。晴れた昼で、新旧が一枚に入る

- 本命: [Skyline of Beijing CBD from the southeast (20210907094…](https://commons.wikimedia.org/wiki/File:Skyline_of_Beijing_CBD_from_the_southeast_(20210907094201).jpg) — N509FZ / CC BY-SA 4.0 / 6143×4095
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Skyline_of_Beijing_CBD_from_the_southeast_%2820210907094201%29.jpg>
- 候補1: [Beijing forbidden city Belvedere of Embodying Benevole…](https://commons.wikimedia.org/wiki/File:Beijing_forbidden_city_Belvedere_of_Embodying_Benevolence-20071018-RM-142403.jpg) — Ermell / CC BY-SA 4.0 / 3648×2491
- 候補2: [Temple of Heaven, Beijing - February 2024](https://commons.wikimedia.org/wiki/File:Temple_of_Heaven,_Beijing_-_February_2024.jpg) — Lloyd Tudor / CC BY-SA 4.0 / 6000×4000

### 香港（`hongkong`）

**選んだ理由** ビクトリア湾ごしの香港島。昼の写真で、高層ビルと山が見える（幅 2256px と小さめ）

- 本命: [Hong Kong Island Skyline 2009](https://commons.wikimedia.org/wiki/File:Hong_Kong_Island_Skyline_2009.jpg) — WiNG / CC BY-SA 3.0 / 2256×1269
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Hong_Kong_Island_Skyline_2009.jpg>
- 候補1: [International Commerce Centre on Victoria Harbour](https://commons.wikimedia.org/wiki/File:International_Commerce_Centre_on_Victoria_Harbour.jpg) — Wilfredo Rodríguez (Wilfredor) / CC0 / 3500×2045
- 候補2: [Victoria Harbour skyscrapers](https://commons.wikimedia.org/wiki/File:Victoria_Harbour_skyscrapers.jpg) — Wilfredo Rodríguez (Wilfredor) / CC0 / 2000×1329

### ジャカルタ（`jakarta`）

**選んだ理由** 国家独立記念塔（モナス）と高層ビル群。街の象徴が入る

- 本命: [Jakarta Panorama](https://commons.wikimedia.org/wiki/File:Jakarta_Panorama.jpg) — Gunawan Kartapranata / CC BY-SA 3.0 / 2772×1355
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Jakarta_Panorama.jpg>
- 候補1: [Monumen Nasional, Jakarta, Indonesia](https://commons.wikimedia.org/wiki/File:Monumen_Nasional,_Jakarta,_Indonesia.jpg) — Ramayoni / CC BY-SA 4.0 / 4160×2352
- 候補2: [Jakarta Baru (30427984146)](https://commons.wikimedia.org/wiki/File:Jakarta_Baru_(30427984146).jpg) — BxHxTxCx (using album) / CC BY-SA 2.0 / 3732×2498

### シンガポール（`singapore`）

**選んだ理由** マリーナベイ周辺の高層ビルと川。昼の写真で、人が写っていない

- 本命: [Skyline, Marina Bay, Singapur, 2023-08-17, DD 20](https://commons.wikimedia.org/wiki/File:Skyline,_Marina_Bay,_Singapur,_2023-08-17,_DD_20.jpg) — Diego Delso / CC BY-SA 4.0 / 7294×4315
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Skyline%2C_Marina_Bay%2C_Singapur%2C_2023-08-17%2C_DD_20.jpg>
- 候補1: [ArtScience Museum, Marina Bay Sands, Singapore](https://commons.wikimedia.org/wiki/File:ArtScience_Museum,_Marina_Bay_Sands,_Singapore.jpg) — Basile Morin / CC BY-SA 4.0 / 5911×3941
- 候補2: [Cricket match and Marina Bay Sands Hotel in Singapore](https://commons.wikimedia.org/wiki/File:Cricket_match_and_Marina_Bay_Sands_Hotel_in_Singapore.jpg) — Basile Morin / CC BY-SA 4.0 / 5703×3802

### クアラルンプール（`kualalumpur`）

**選んだ理由** ペトロナスツインタワーとクアラルンプールタワーが入る街並み。晴れた昼

- 本命: [Kuala Lumpur Malaysia Skyline-03](https://commons.wikimedia.org/wiki/File:Kuala_Lumpur_Malaysia_Skyline-03.jpg) — CEphoto, Uwe Aranas / CC BY-SA 3.0 / 3526×2351
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Kuala_Lumpur_Malaysia_Skyline-03.jpg>
- 候補1: [Kuala Lumpur Malaysia Petronas-Twin-Towers-01](https://commons.wikimedia.org/wiki/File:Kuala_Lumpur_Malaysia_Petronas-Twin-Towers-01.jpg) — CEphoto, Uwe Aranas / CC BY-SA 3.0 / 5234×3489
- 候補2: [Kuala Lumpur Malaysia Skyline-01](https://commons.wikimedia.org/wiki/File:Kuala_Lumpur_Malaysia_Skyline-01.jpg) — CEphoto, Uwe Aranas / CC BY-SA 3.0 / 3901×2239

### バンコク（`bangkok`）

**選んだ理由** 王宮寺院（ワット・プラケオ）の正面。象徴的な建物で、昼の写真

- 本命: [วัดพระศรีรัตนศาสดาราม วัดพระแก้ว กรุงเทพมหานคร - Wat P…](https://commons.wikimedia.org/wiki/File:%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B9%81%E0%B8%81%E0%B9%89%E0%B8%A7_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_-_Wat_Phra_Kaew,_Temple_of_Emerald_Buddha,_Bangkok,_Thailand.jpg) — Basile Morin / CC BY-SA 4.0 / 4156×3014
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B9%81%E0%B8%81%E0%B9%89%E0%B8%A7_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_-_Wat_Phra_Kaew%2C_Temple_of_Emerald_Buddha%2C_Bangkok%2C_Thailand.jpg>
- 候補1: [Templo Wat Arun, Bangkok, Tailandia, 2013-08-22, DD 30](https://commons.wikimedia.org/wiki/File:Templo_Wat_Arun,_Bangkok,_Tailandia,_2013-08-22,_DD_30.jpg) — Diego Delso / CC BY-SA 3.0 / 4837×3231
- 候補2: [A roof of a building at the Grand Palace, Bangkok, sun…](https://commons.wikimedia.org/wiki/File:A_roof_of_a_building_at_the_Grand_Palace,_Bangkok,_sunrise,_2017.jpg) — Bjørn Erik Pedersen / CC BY-SA 4.0 / 5813×3865

### ニューデリー（`delhi`）

**選んだ理由** ラージパト通りとインド門。通りの広がりが分かる。人は小さく、顔は分からない

- 本命: [Delhi, India, Rajpath and India Gate](https://commons.wikimedia.org/wiki/File:Delhi,_India,_Rajpath_and_India_Gate.jpg) — Vyacheslav Argenberg / CC BY 4.0 / 3072×2048
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Delhi%2C_India%2C_Rajpath_and_India_Gate.jpg>
- 候補1: [20191205 Grobowiec Humajuna w Delhi 1055 6794](https://commons.wikimedia.org/wiki/File:20191205_Grobowiec_Humajuna_w_Delhi_1055_6794.jpg) — Jakub Hałun / CC BY-SA 4.0 / 5421×3604
- 候補2: [India Gate - Delhi (37282946605)](https://commons.wikimedia.org/wiki/File:India_Gate_-_Delhi_(37282946605).jpg) — Mike_fleming from London, England / CC BY-SA 2.0 / 3000×2000

### マレ（`male`）

**選んだ理由** マレ島を海から見た街並み。小さな島に建物がぎっしり並ぶ様子が分かる

- 本命: [Malé Maldives (1)](https://commons.wikimedia.org/wiki/File:Mal%C3%A9_Maldives_(1).jpg) — Gzzz / CC BY-SA 4.0 / 4708×2301
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Mal%C3%A9_Maldives_%281%29.jpg>
- 候補1: [Male-total](https://commons.wikimedia.org/wiki/File:Male-total.jpg) — Shahee Ilyas / CC BY-SA 3.0 / 3072×2048
- 候補2: [Aerial view of Malé - Maldives - 12 July 2008](https://commons.wikimedia.org/wiki/File:Aerial_view_of_Mal%C3%A9_-_Maldives_-_12_July_2008.jpg) — steve_l / CC BY 2.0 / 1600×1067

### ドバイ（`dubai`）

**選んだ理由** ブルジュ・ハリファと周りの街を上空から。昼の写真で、街の規模が分かる

- 本命: [Dubai Skyline mit Burj Khalifa (18241030269)](https://commons.wikimedia.org/wiki/File:Dubai_Skyline_mit_Burj_Khalifa_(18241030269).jpg) — Tim Reckmann from Hamm, Deutschland / CC BY 2.0 / 5289×3526
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Dubai_Skyline_mit_Burj_Khalifa_%2818241030269%29.jpg>
- 候補1: [Dubai Skyline 2016](https://commons.wikimedia.org/wiki/File:Dubai_Skyline_2016.jpg) — Tonenight / CC BY-SA 4.0 / 5616×3744
- 候補2: [Dubai Marina Skyline](https://commons.wikimedia.org/wiki/File:Dubai_Marina_Skyline.jpg) — Norlando Pobre / CC BY 2.0 / 6000×4000

### モスクワ（`moscow`）

**選んだ理由** 赤の広場の全景。晴れた昼で、聖ワシリイ大聖堂と国立歴史博物館が入る

- 本命: [Red Square in Moscow (general view in 2025)](https://commons.wikimedia.org/wiki/File:Red_Square_in_Moscow_(general_view_in_2025).jpg) — Юрий Д.К. / CC BY 4.0 / 8205×5206
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Red_Square_in_Moscow_%28general_view_in_2025%29.jpg>
- 候補1: [Moscow - Red Square in May 2026](https://commons.wikimedia.org/wiki/File:Moscow_-_Red_Square_in_May_2026.jpg) — Юрий Д.К. / CC BY 4.0 / 8256×5504
- 候補2: [Moscow - Skyline - 2026-09 - p02](https://commons.wikimedia.org/wiki/File:Moscow_-_Skyline_-_2026-09_-_p02.jpg) — Александр Сигачёв / CC0 / 3937×1972

### イスタンブール（`istanbul`）

**選んだ理由** スルタンアフメト・モスク（ブルーモスク）。夕方の光で、ミナレットがはっきり見える

- 本命: [Exterior of Sultan Ahmed I Mosque in Istanbul, Turkey …](https://commons.wikimedia.org/wiki/File:Exterior_of_Sultan_Ahmed_I_Mosque_in_Istanbul,_Turkey_002.jpg) — Moonik / CC BY-SA 3.0 / 4238×2766
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Exterior_of_Sultan_Ahmed_I_Mosque_in_Istanbul%2C_Turkey_002.jpg>
- 候補1: [Hagia Sophia Mars 2013](https://commons.wikimedia.org/wiki/File:Hagia_Sophia_Mars_2013.jpg) — Arild Vågen / CC BY-SA 3.0 / 5514×3681
- 候補2: [Istanbul skyline 01](https://commons.wikimedia.org/wiki/File:Istanbul_skyline_01.jpg) — SegLig / CC BY 4.0 / 3556×2000

### ベルリン（`berlin`）

**選んだ理由** テレビ塔とシュプレー川、手前の街並み。街の広がりが分かる

- 本命: [Berlin Mitte June 2023 01](https://commons.wikimedia.org/wiki/File:Berlin_Mitte_June_2023_01.jpg) — ArildV / CC BY-SA 4.0 / 4692×2933
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Berlin_Mitte_June_2023_01.jpg>
- 候補1: [Brandenburger Tor morgens](https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_morgens.jpg) — Thomas Wolf, www.foto-tw.de / CC BY-SA 3.0 / 5009×3347
- 候補2: [View from Park inn Berlin November 2013](https://commons.wikimedia.org/wiki/File:View_from_Park_inn_Berlin_November_2013.jpg) — Arild Vågen / CC BY-SA 3.0 / 5969×3040

### ローマ（`rome`）

**選んだ理由** コロッセオとフォロ・ロマーノ。昼の写真。CC0 なので表示が要らない

- 本命: [Colosseum of Rome and Roman forum](https://commons.wikimedia.org/wiki/File:Colosseum_of_Rome_and_Roman_forum.jpg) — Wilfredo Rodríguez (Wilfredor) / CC0 / 7316×4330
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Colosseum_of_Rome_and_Roman_forum.jpg>
- 候補1: [Foro Romano visto dal Vittoriano Roma](https://commons.wikimedia.org/wiki/File:Foro_Romano_visto_dal_Vittoriano_Roma.jpg) — Wolfgang Moroder / CC BY-SA 3.0 / 11183×6152
- 候補2: [Colosseum and Via Sacra (Rome)](https://commons.wikimedia.org/wiki/File:Colosseum_and_Via_Sacra_(Rome).jpg) — Livioandronico2013 / CC BY-SA 4.0 / 5698×3983

### パリ（`paris`）

**選んだ理由** ビル・アケム橋とエッフェル塔。昼の写真。夜のライトアップは避けた

- 本命: [Bir-Hakeim Bridge and Eiffel Tower, Paris](https://commons.wikimedia.org/wiki/File:Bir-Hakeim_Bridge_and_Eiffel_Tower,_Paris.jpg) — Ibex73 / CC BY-SA 4.0 / 4896×2752
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Bir-Hakeim_Bridge_and_Eiffel_Tower%2C_Paris.jpg>
- 候補1: [Eiffel st-jacques horz jms](https://commons.wikimedia.org/wiki/File:Eiffel_st-jacques_horz_jms.jpg) — ThePromenader / CC BY-SA 3.0 / 2400×1600
- 候補2: [North facade of the Denon Wing & Louvre Pyramid, 1 May…](https://commons.wikimedia.org/wiki/File:North_facade_of_the_Denon_Wing_%26_Louvre_Pyramid,_1_May_2018.jpg) — Pedro Szekely from Los Angeles, USA / CC BY-SA 2.0 / 7597×5067

### ロンドン（`london`）

**選んだ理由** テムズ川とタワーブリッジ。幅 14258px と非常に大きい。縮小版の生成に失敗しないか、実装のときに確かめる

- 本命: [Tower Bridge from London City Hall 2015](https://commons.wikimedia.org/wiki/File:Tower_Bridge_from_London_City_Hall_2015.jpg) — Colin / CC BY-SA 4.0 / 14258×8021
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Tower_Bridge_from_London_City_Hall_2015.jpg>
- 候補1: [City of London skyline from London City Hall - Oct 200…](https://commons.wikimedia.org/wiki/File:City_of_London_skyline_from_London_City_Hall_-_Oct_2008_-_Aligned.jpg) — David Iliff（位置補正: Colin） / CC BY-SA 4.0 / 8442×4668
- 候補2: [St Paul's Cathedral, City of London and Blackfriars Br…](https://commons.wikimedia.org/wiki/File:St_Paul%27s_Cathedral,_City_of_London_and_Blackfriars_Bridge_from_the_Thames._London.jpg) — David Iliff（位置補正: Colin） / CC BY-SA 3.0 / 5875×3267

### マドリード（`madrid`）

**選んだ理由** シベーレス広場の旧中央郵便局（通信宮殿）。晴れた昼で、広がりのある写真

- 本命: [Palacio de Comunicaciones - 47](https://commons.wikimedia.org/wiki/File:Palacio_de_Comunicaciones_-_47.jpg) — Carlos Delgado / CC BY-SA 3.0 / 4128×2061
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Palacio_de_Comunicaciones_-_47.jpg>
- 候補1: [Puerta de Alcalá, Madrid, España, 2017-05-18, DD 14](https://commons.wikimedia.org/wiki/File:Puerta_de_Alcal%C3%A1,_Madrid,_Espa%C3%B1a,_2017-05-18,_DD_14.jpg) — Diego Delso / CC BY-SA 4.0 / 5923×3851
- 候補2: [Madrid, Cuatro Torres y Sierra 1](https://commons.wikimedia.org/wiki/File:Madrid,_Cuatro_Torres_y_Sierra_1.jpg) — LBM1948 / CC BY-SA 4.0 / 4288×2668

### レイキャビク（`reykjavik`）

**選んだ理由** ハットルグリムス教会の塔から見た、色とりどりの家並みと海

- 本命: [View of Reykjavík from Hallgrímskirkja, 20230507 1229 …](https://commons.wikimedia.org/wiki/File:View_of_Reykjav%C3%ADk_from_Hallgr%C3%ADmskirkja,_20230507_1229_5733.jpg) — Jakub Hałun / CC BY-SA 4.0 / 5693×3800
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Reykjav%C3%ADk_from_Hallgr%C3%ADmskirkja%2C_20230507_1229_5733.jpg>
- 候補1: [Reykjavik skyline (4046575309)](https://commons.wikimedia.org/wiki/File:Reykjavik_skyline_(4046575309).jpg) — allen watkin from London, UK / CC BY-SA 2.0 / 3872×2592
- 候補2: [HDR Reykjavik skyline (10139777493)](https://commons.wikimedia.org/wiki/File:HDR_Reykjavik_skyline_(10139777493).jpg) — allen watkin from London, UK / CC BY 2.0 / 3872×2592

### ナイロビ（`nairobi`）

**選んだ理由** ウフル公園ごしの市中心部と、ケニヤッタ国際会議場の塔。CC0 なので表示が要らない

- 本命: [Uhuru Park Nairobi 03](https://commons.wikimedia.org/wiki/File:Uhuru_Park_Nairobi_03.jpg) — Francis Akuka for the Wikimedia Foundation / CC0 / 6000×4000
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Uhuru_Park_Nairobi_03.jpg>
- 候補1: [Kenyatta International Convention Centre, Nairobi, by …](https://commons.wikimedia.org/wiki/File:Kenyatta_International_Convention_Centre,_Nairobi,_by_Karl_Henrik_N%C3%B8stvik_architect,_general.jpg) — IndicibleEspace / CC BY-SA 4.0 / 5845×3897
- 候補2: [City view from Uhuru Park, Nairobi](https://commons.wikimedia.org/wiki/File:City_view_from_Uhuru_Park,_Nairobi.jpg) — DEMOSH / CC BY 2.0 / 2240×1382

### カイロ（`cairo`）

**選んだ理由** ナイル川ごしのカイロの街並み。ピラミッドは実際にはギザにあるため、候補に回した

- 本命: [Cairo skyline, Panoramic view, Egypt](https://commons.wikimedia.org/wiki/File:Cairo_skyline,_Panoramic_view,_Egypt.jpg) — Vyacheslav Argenberg / CC BY 4.0 / 3072×2048
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Cairo_skyline%2C_Panoramic_view%2C_Egypt.jpg>
- 候補1: [All Gizah Pyramids](https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg) — Ricardo Liberato / CC BY-SA 2.0 / 4372×2906
- 候補2: [Cairo skyline, Nile River, Egypt](https://commons.wikimedia.org/wiki/File:Cairo_skyline,_Nile_River,_Egypt.jpg) — Vyacheslav Argenberg / CC BY 4.0 / 3072×2048

### ケープタウン（`capetown`）

**選んだ理由** ボ・カープの色鮮やかな家と、背後のテーブルマウンテン。ケープタウンらしさが一枚で伝わる

- 本命: [Cape Town Bo-Kaap 04](https://commons.wikimedia.org/wiki/File:Cape_Town_Bo-Kaap_04.jpg) — Ad Meskens / CC BY-SA 4.0 / 4939×3597
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Cape_Town_Bo-Kaap_04.jpg>
- 候補1: [Cape Town (ZA), Table Mountain, Blick auf den Hafen --…](https://commons.wikimedia.org/wiki/File:Cape_Town_(ZA),_Table_Mountain,_Blick_auf_den_Hafen_--_2024_--_2828.jpg) — Dietmar Rabich / CC BY-SA 4.0 / 6720×4480
- 候補2: [Cape Town harbour from Table Mountain](https://commons.wikimedia.org/wiki/File:Cape_Town_harbour_from_Table_Mountain.jpg) — HelenOnline / CC BY-SA 4.0 / 5127×3371

### ラゴス（`lagos`）

**選んだ理由** イコイ地区の緑の多い街並みとラグーン。街の規模が分かる。候補の質が全体に低めで、差し替えの余地あり

- 本命: [Ikoyi, Lagos, Nigeria](https://commons.wikimedia.org/wiki/File:Ikoyi,_Lagos,_Nigeria.jpg) — Reginald Bassey / CC BY-SA 4.0 / 5464×3640
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Ikoyi%2C_Lagos%2C_Nigeria.jpg>
- 候補1: [Lagos Island City Scape](https://commons.wikimedia.org/wiki/File:Lagos_Island_City_Scape.jpg) — Jamie Tubers / CC BY-SA 4.0 / 4608×2390
- 候補2: [Lagos skyline](https://commons.wikimedia.org/wiki/File:Lagos_skyline.jpg) — Clara Sanchiz / CC BY-SA 2.0 / 3726×1970

### メキシコシティ（`mexico`）

**選んだ理由** 独立記念塔（天使の塔）と周りの高層ビル。晴れた昼で、街の中心の雰囲気が分かる

- 本命: [Angel de la independencia170409](https://commons.wikimedia.org/wiki/File:Angel_de_la_independencia170409.jpg) — Carlos Valenzuela / CC BY-SA 4.0 / 5874×3998
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Angel_de_la_independencia170409.jpg>
- 候補1: [Mexico City Metropolitan Cathedral from southwest](https://commons.wikimedia.org/wiki/File:Mexico_City_Metropolitan_Cathedral_from_southwest.jpg) — Daniel Case / CC BY-SA 3.0 / 4428×3000
- 候補2: [Skyline Paseo de la Reforma - panoramio (1)](https://commons.wikimedia.org/wiki/File:Skyline_Paseo_de_la_Reforma_-_panoramio_(1).jpg) — JavierDo / CC BY-SA 3.0 / 4000×2248

### ロサンゼルス（`losangeles`）

**選んだ理由** ダウンタウンの高層ビル群。青空の昼の写真

- 本命: [Skyline of Los Angeles, Downtown Los Angeles, Californ…](https://commons.wikimedia.org/wiki/File:Skyline_of_Los_Angeles,_Downtown_Los_Angeles,_California_13.jpg) — Levi Clancy / CC BY-SA 4.0 / 6016×3862
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Skyline_of_Los_Angeles%2C_Downtown_Los_Angeles%2C_California_13.jpg>
- 候補1: [Los Angeles skyline 2022](https://commons.wikimedia.org/wiki/File:Los_Angeles_skyline_2022.jpg) — dconvertini / CC BY-SA 2.0 / 5911×3941
- 候補2: [Skyline downtown Los Angeles 2019 2](https://commons.wikimedia.org/wiki/File:Skyline_downtown_Los_Angeles_2019_2.jpg) — Steven Lek / CC BY-SA 4.0 / 4928×3264

### リマ（`lima`）

**選んだ理由** アルマス広場の市庁舎。黄色い植民地風の建物で、街の顔になる。街全体は見えない

- 本命: [Palacio municipa Plaza Mayor, Lima Pérou en 2011](https://commons.wikimedia.org/wiki/File:Palacio_municipa_Plaza_Mayor,_Lima_P%C3%A9rou_en_2011.jpg) — Pierre André Leclercq / CC BY-SA 4.0 / 4020×2974
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Palacio_municipa_Plaza_Mayor%2C_Lima_P%C3%A9rou_en_2011.jpg>
- 候補1: [Lima Peru Modern Urban Cityscape Skyline](https://commons.wikimedia.org/wiki/File:Lima_Peru_Modern_Urban_Cityscape_Skyline.jpg) — Juanity41 / CC BY-SA 3.0 / 4246×2848
- 候補2: [Lima, Peru City -- Skyline (Miraflores)](https://commons.wikimedia.org/wiki/File:Lima,_Peru_City_--_Skyline_(Miraflores).jpg) — Donairesunovi / CC BY-SA 3.0 / 4032×2272

### スバ（`suva`）

**選んだ理由** 政府庁舎。現代の写真が少なく、人が写らない写真を選んだ。差し替えの余地あり

- 本命: [Gouvernment Building Suva MatthiasSuessen-8442](https://commons.wikimedia.org/wiki/File:Gouvernment_Building_Suva_MatthiasSuessen-8442.jpg) — User:Matthias Süßen / CC BY-SA 3.0 / 3581×1733
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Gouvernment_Building_Suva_MatthiasSuessen-8442.jpg>
- 候補1: [Suva, Fiji 52](https://commons.wikimedia.org/wiki/File:Suva,_Fiji_52.jpg) — Maksym Kozlenko / CC BY-SA 4.0 / 5184×3456
- 候補2: [Ministry Land Suva MatthiasSuessen-8966](https://commons.wikimedia.org/wiki/File:Ministry_Land_Suva_MatthiasSuessen-8966.jpg) — User:Matthias Süßen / CC BY-SA 3.0 / 4752×3168

### オークランド（`auckland`）

**選んだ理由** スカイタワーと港ごしの街並み。昼の写真。幅 2694px とやや小さい

- 本命: [Auckland skyline from harbor bridge, 20 September 2019](https://commons.wikimedia.org/wiki/File:Auckland_skyline_from_harbor_bridge,_20_September_2019.jpg) — Jack189417 / CC BY-SA 4.0 / 2694×1401
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Auckland_skyline_from_harbor_bridge%2C_20_September_2019.jpg>
- 候補1: [Auckland Waterfrt](https://commons.wikimedia.org/wiki/File:Auckland_Waterfrt.jpg) — Flickr user "Ronnie Macdonald" / CC BY 2.0 / 4568×3019
- 候補2: [Auckland, New Zealand CBD from the Sky Tower](https://commons.wikimedia.org/wiki/File:Auckland,_New_Zealand_CBD_from_the_Sky_Tower.jpg) — Pedro Szekely / CC BY-SA 2.0 / 7550×5329

### ホノルル（`honolulu`）

**選んだ理由** ワイキキビーチとダイヤモンドヘッド。昼の写真で、浜辺の人は小さく顔は分からない

- 本命: [Waikiki Beach (2024)-L1004709](https://commons.wikimedia.org/wiki/File:Waikiki_Beach_(2024)-L1004709.jpg) — Frank Schulenburg / CC BY-SA 4.0 / 8487×5637
- 元画像: <https://commons.wikimedia.org/wiki/Special:FilePath/Waikiki_Beach_%282024%29-L1004709.jpg>
- 候補1: [Downtown Honolulu (16038342219)](https://commons.wikimedia.org/wiki/File:Downtown_Honolulu_(16038342219).jpg) — Edmund Garman from Salem, Oregon, USA / CC BY 2.0 / 4427×2490
- 候補2: [Honolulu-03](https://commons.wikimedia.org/wiki/File:Honolulu-03.jpg) — Geoff Livingston / CC BY-SA 2.0 / 4190×2782
