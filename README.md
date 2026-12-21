# 林 琥珀 / Kohaku Hayashi

**チップを設計して、英語のプレゼンで優勝して、勉強の道具は AI で自作する。**
福岡工業大学 工学部 電子情報工学科 2年（2025年入学）。目指しているのは、海外の人とも一緒に仕事ができる半導体のエンジニアです。

[![Portfolio](https://img.shields.io/badge/Portfolio-写真と経歴-0f766e)](https://kohaku-hys.github.io/kohaku-hys/)
[![Zenn](https://img.shields.io/badge/Zenn-記事14本-3EA8FF)](https://zenn.dev/ai_daigakusei)
[![claude-code-skills](https://img.shields.io/badge/claude--code--skills-スキル24・エージェント13-555)](https://github.com/kohaku-hys/claude-code-skills)

## 数字で見る

| | 数字 | 中身 |
| --- | --- | --- |
| 🏆 | **総合優勝** | 学内の英語プレゼン大会 FIT TALKS 2026（上級部門）。前の年は出場だけだった |
| 🔬 | **チップ 1個** | 九州大学のセミナーで CMOS インバータを設計し、届いた試作チップを自分で測った |
| ✈️ | **海外研修 5回** | タイ・シンガポール・台湾2回・韓国（2026年2月〜9月） |
| 🎓 | **半導体 6回** | 九州大学のプログラム3つ修了・IBM の設計ゲーム・米国領事館のセミナー・台湾のサマーキャンプ |
| 🧩 | **スキル 24個** | 自作の Claude Code スキルを公開。エージェント13体つき |
| 📝 | **記事 14本** | Zenn に、自作ツールの作り方を書いた |
| ⏱️ | **70.6 時間** | AI と作業した実測の時間（2026/10/16〜12/12。58日のうち45日・最長13日連続） |
| 🤖 | **442 回** | 同じ期間に、決まった時刻に自動で動いた作業の回数（締切の確認・授業資料の取得など） |

### 毎週どれくらい手を動かしているか（実測・時間）

```text
10/16 週  ████████████     11.7
10/23 週  ████████          7.9
10/30 週  ███               3.3
11/06 週  ██████████████   13.8
11/13 週  ██████████████   13.8
11/20 週  ███               3.0
11/27 週  ████              4.4
12/04 週  ██████████▌      10.5
12/11 週  ██                2.2  （2日分）
```

Claude Code の会話記録の時刻から機械で数えた値です。やり取りが15分止まったらそこで区切るので、画面を開きっぱなしの時間は入りません。1日ごとの記録は[ポートフォリオの「毎日の記録」](https://kohaku-hys.github.io/kohaku-hys/#log)にあります。

## 私ができること

### 1. 半導体を、設計から測定まで自分の手で
- 九州大学 価値創造型半導体人材育成センターのプログラムを3つ修了（高周波デバイス計測・TCAD のシミュレーション・集積回路の設計と評価）
- 集積回路のハンズオン（2025年9月〜2026年3月）で、CMOS インバータを Open Tool で設計・レイアウトし、試作チップを測定
- 台湾 雲林科技大学の半導体サマーキャンプを修了（2026年8月）

### 2. 英語で、海外の学生とチームを組んで発表する
- シンガポール SAIL Program とタイ KMITL の研修で、リーダーを任された
- 台湾 国立宜蘭大学との国際 PBL「An AI-Based Electronic Nose for Beverage Flavor Classification」で、ガスセンサの測定キットを作り、英語で最終発表（2026年8月）
- 韓国 昌原国立大学の gPBL で、英語で成果発表（2026年9月）
- FIT TALKS 2026 で総合優勝（Audience Favorite）、英語のライティング講座 FIT Write 2026 で1位

### 3. 困ったことを、AI で道具にして毎日使う

| 困っていたこと | 作った物 | 今 |
| --- | --- | --- |
| 授業動画を見る時間が足りない | 授業動画から予習レポート：板書を読んで、数式入りの Word にする | 予習で使用。作り方を [Zenn](https://zenn.dev/ai_daigakusei/articles/claude-code-cdp-sharepoint-automation) に公開 |
| 対面授業の専門用語についていけない | 授業のリアルタイム文字起こし：3分ごとに用語の解説を挟む | 時間割を見て、授業中だけ自動で動く |
| レポートやスライドの出来が毎回ばらつく | claude-code-skills：確認の質問から仕上げの検査まで、同じ手順で作る | スキル24個・エージェント13体を [GitHub](https://github.com/kohaku-hys/claude-code-skills) で公開 |
| 大きい鏡が欲しい・家にテレビが無い | 中古のフィットネスミラー（中身は Android）を改造したスマートミラー：前に立つと予定と天気が出て、押すとニュースの生放送が開く | 家で使用中。作り方を [Zenn](https://zenn.dev/ai_daigakusei/articles/fitness-mirror-smart-mirror)、コードを [GitHub](https://github.com/kohaku-hys/smart-mirror-te630) に公開 |
| 予定を入れても始めない | 壁紙の上の Google カレンダー：予定の時刻に「今やってる？」と聞く | 毎日使用。作り方を [Zenn](https://zenn.dev/ai_daigakusei/articles/google-calendar-desktop-widget) に公開 |

<details>
<summary>ほかに作った物（自分の PC で動かしている物・チーム制作）</summary>

| 名前 | 何をするか | 技術 |
| --- | --- | --- |
| Telegram の双方向 bot | スマホのボタンで PC のファイル整理を承認したり、メモや質問を PC の Claude に送ったりする | Python, Telegram Bot API, Claude Code CLI |
| Telegram から Claude Code を操作するブリッジ | VS Code で動いている Claude Code に外から指示を送り、Claude からの質問にもボタンで答える | Python, Claude Code hooks |
| タスクバーを歩くクロードくん | Claude Code の会話ログを読んで動くマスコット。集中タイマーと締切の旗つき | Python (tkinter, Pillow) |
| PC から Echo をしゃべらせる | PC のスクリプトから日本の Amazon Echo に話させる（[記事](https://zenn.dev/ai_daigakusei/articles/alexa-speak-from-pc-japan)） | Python, Node.js |
| Q-Trip（Q-Quest GROW、4人チーム） | 焼きなまし法で巡回セールスマン問題を解き、九州の旅行ルートを組む Web アプリ。DEMODAY で福岡市を回るシミュレーションを発表（[中間発表の報告](https://mitouteki.jp/r6/blog/632/)） | Next.js, TypeScript |
| エンドレス シューティングゲーム（授業のチーム制作） | 縦スクロールのシューティング。チームのリーダーとして main の部分を書いた | C++, DxLib |
| 台湾の国際 PBL で使った測定キット | ガスセンサの値を段階ごとに記録し、グラフにする | Arduino, Python |
| 学習管理の Discord bot（2026年6月に運用終了） | ポモドーロ、タスク管理、Google Calendar 連携、Claude API の応答を1つにまとめた bot | Python, discord.py, SQLite |

</details>

## 経歴（新しい順・抜粋）

| いつ | 何をしたか |
| --- | --- |
| 2026.12 | 🏆 FIT TALKS 2026（上級部門）で総合優勝／サービスが終わったフィットネスミラーをスマートミラーに改造（[Zenn](https://zenn.dev/ai_daigakusei/articles/fitness-mirror-smart-mirror)） |
| 2026.10 | claude-code-skills を公開／福岡教育AI活用推進コミュニティ（第6回）で事例紹介の登壇（[ページ](https://www.fuk-miraipf.net/topics/3493)）／国際会議 BMEiCON 2026 の学生スタッフ（[報告](https://www.t-akagi-lab.com/post/blog87)） |
| 2026.09 | 韓国 昌原国立大学の gPBL（[大学の記事](https://www.fit.ac.jp/news/archives/5399)）／工大サミット連携 PBL・広島（[プレスリリース](https://prtimes.jp/main/html/rd/p/000000023.000077462.html)） |
| 2026.08 | 台湾 雲林科技大学の半導体サマーキャンプ／台湾 国立宜蘭大学との国際 PBL（[大学の記事](https://www.fit.ac.jp/news/archives/5448)） |
| 2026.07 | 🏆 FIT Write 2026 で1位／授業のチーム制作でシューティングゲーム（リーダー） |
| 2026.06 | 学内の英語プログラム GCP の4期生に選ばれる |
| 2026.03 | 🔬 自分で設計した試作チップを測定／シンガポール SAIL Program（[大学の記事](https://www.fit.ac.jp/news/archives/5273)） |
| 2026.02 | タイ KMITL 短期派遣研修（[大学の記事](https://www.fit.ac.jp/news/archives/5268)）／Q-Quest GROW の成果発表会で発表 |
| 2025.12 | 福岡教育AI活用推進コミュニティ（第3回）で学生登壇（[ページ](https://www.fuk-miraipf.net/topics/2446)） |
| 2025.11 | 半導体設計ゲーム「THE GAME」（IBM 九州DXセンター）（[開催レポート](https://www.ksrp.or.jp/blog/archives/010187.html)） |
| 2025.09 | 九州大学の半導体プログラムの受講を開始／ベンチャー企業で長期インターン（約6か月。社内資料を RAG で引ける仕組みと、インターン応募サイトを作成） |
| 2024.10 | 高校3年。ニセ電話詐欺の被害を友人と防ぎ、警察署長から感謝状（[長崎新聞](https://www.nagasaki-np.co.jp/kijis/?kijiid=f1c1f0018b784d2181e0a0c1c8fe3fbc)） |

全部の経歴と写真は [ポートフォリオ](https://kohaku-hys.github.io/kohaku-hys/) にあります。ほかに GSL（Global Student Leaders）のリーダーとピアサポーターをしています。

## 使っている技術

- よく使う: Python, Claude Code
- 授業やチームで使った: C / C++ (DxLib), TypeScript (Next.js), Arduino, Raspberry Pi
- 半導体の実習で使った: TCAD, KLayout

## 連絡先

- Mail: <khk589go@gmail.com>
- Zenn: <https://zenn.dev/ai_daigakusei>
