# 第7章 サンプルプラグインをハンズオンする

掲載コードの原文は `listings/` にあります。フォルダ名は原稿の listnum（`chap06-code01` など）です。有効化して試すプラグインは、本章を最後まで進めた [timeline](plugins/timeline) の1つです。原稿に無い処理は足していません。

## 試す

1. `plugins/timeline` を、Vault の `.obsidian/plugins/timeline` にコピーする。
2. Obsidian を再読み込みする。
3. 設定 → コミュニティプラグイン で Timeline を有効化する。

ソースを変えたあとは、このディレクトリで `npm install` と `npm run build` を実行します。ビルドは esbuild のみで、型チェックはしません。

## リストと最終ファイル

| 節 | リスト | 最終プラグイン |
| --- | --- | --- |
| 更新日を表示する | [chap06-code01](listings/chap06-code01) | [timeline](plugins/timeline) の `main.ts` には入れない。リスト06に含まれる |
| ファイル切り替えで更新する | [chap06-code02](listings/chap06-code02) | 同上 |
| 更新回数の型 | [chap06-code03](listings/chap06-code03) | 同上 |
| 更新日の保存 | [chap06-code04](listings/chap06-code04) | 同上 |
| 更新回数の取得 | [chap06-code05](listings/chap06-code05) | 同上 |
| ステータスバーと更新回数 | [chap06-code06](listings/chap06-code06) | `main.ts` の import、`UpdateDates`、`TimelinePlugin` |
| モーダルの型とクラス | [chap06-code07](listings/chap06-code07) | `import { TFile, SuggestModal }` と `TimelineNoteItem`。クラス本体はリスト09に置き換わっている |
| 1年前のノート取得 | [chap06-code08](listings/chap06-code08) | 入れない。リスト09のメソッドに置き換わっている |
| データを入れたモーダル | [chap06-code09](listings/chap06-code09) | `TimelineModal` |
| コマンド | [chap06-code10](listings/chap06-code10) | `this.addCommand` だけ。`...` はリスト06の残り |
| 経過メッセージ | [chap06-code11](listings/chap06-code11) | `registerMarkdownPostProcessor` と `applyStaleContent`。`// 省略` はそこまでのコード |
| 表示用CSS | [chap06-code12](listings/chap06-code12) | `styles.css` |

`addCommand` は `onload` の `this.updateStatusBar();` の後、`registerMarkdownPostProcessor` はその後です。

## 注意

- 1年前のノートが無いとモーダルは空です。原稿にあるとおり、確認するときだけ `date.getFullYear()-1` を `date.getFullYear()` に変えて、今日作ったノートを表示します。配布しているコードは `-1` のままです。
- メッセージは、ノート内のインラインコード `` :stale_note: `` を変換します。更新日が1年より新しければそのコードを消し、そうでなければ「これは1年以上前に書いたノートです。」を出します。
- 見た目は `styles.css` の `.stale-note` です。
- `editor-change` のコールバックは原稿どおり `() => {;` です。
- `getUpdateNum` の `loadLocalStorage` の行は、原稿どおりセミコロンがありません。
- ノートを開く呼び出しは原稿どおり `openLinkText(note.title, note.path)` です。
- 経過の判定は、表示中のファイルではなく、アクティブファイルの更新日です。
