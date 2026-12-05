# 第4章 Obsidianを拡張するAPI

掲載コードの原文は `listings/`、有効化して試すプラグインは `plugins/` にあります。プラグインの `main.ts` は、対応するリストの原文です。

## 試す

1. `plugins/` のフォルダを、Vault の `.obsidian/plugins/` にコピーする。
2. Obsidian を再読み込みする。
3. 設定 → コミュニティプラグイン で、そのプラグインを有効化する。

コマンド名が `Sample` や `Display modal` のプラグインは、同時に有効化するとコマンドパレット上の名前だけでは区別しにくいです。ひとつずつ有効化する方が確認しやすいです。

ソースを変えたあとは、このディレクトリで `npm install` と `npm run build` を実行します。ビルドは esbuild のみで、型チェックはしません。

## リストとプラグイン

| 節 | リスト | プラグイン | ID |
| --- | --- | --- | --- |
| Commands | chap04-code01 | [01-command-callback](plugins/01-command-callback) | book-chap04-01 |
| Commands | chap04-code02 | [02-command-check](plugins/02-command-check) | book-chap04-02 |
| Commands | chap04-code03 | [03-command-editor](plugins/03-command-editor) | book-chap04-03 |
| Notice | chap04-code04 | [04-notice-message](plugins/04-notice-message) | book-chap04-04 |
| Notice | chap04-code05 | [05-notice-button](plugins/05-notice-button) | book-chap04-05 |
| Context menus | chap04-code06 | [06-file-menu](plugins/06-file-menu) | book-chap04-06 |
| Context menus | chap04-code07 | [07-ribbon-menu](plugins/07-ribbon-menu) | book-chap04-07 |
| Modals | chap04-code08 | [08-modal-message](plugins/08-modal-message) | book-chap04-08 |
| Modals | chap04-code09 | [09-modal-input](plugins/09-modal-input) | book-chap04-09 |
| Modals | chap04-code10 | [10-suggest-modal](plugins/10-suggest-modal) | book-chap04-10 |
| Modals | chap04-code11 | [11-fuzzy-suggest-modal](plugins/11-fuzzy-suggest-modal) | book-chap04-11 |
| Ribbon | chap04-code12 | [12-ribbon](plugins/12-ribbon) | book-chap04-12 |
| Status bar | chap04-code13 | [13-status-bar](plugins/13-status-bar) | book-chap04-13 |
| Local Storage | chap04-code14 | なし（原文のみ） | |
| Local Storage | chap04-code15 | [15-local-storage](plugins/15-local-storage) | book-chap04-15 |
| View | chap04-code16, chap04-code17 | [16-sample-view](plugins/16-sample-view) | book-chap04-16 |
| Editor | chap04-code18 | [18-editor-set-value](plugins/18-editor-set-value) | book-chap04-18 |
| Editor | chap04-code19 | [19-editor-replace-range](plugins/19-editor-replace-range) | book-chap04-19 |
| Markdown post processing | chap04-code20 | [20-markdown-post-processor](plugins/20-markdown-post-processor) | book-chap04-20 |
| Markdown post processing | chap04-code21 | [21-code-block-processor](plugins/21-code-block-processor) | book-chap04-21 |
| Events | chap04-code22 | [22-events](plugins/22-events) | book-chap04-22 |
| Events | chap04-code23 | [23-interval](plugins/23-interval) | book-chap04-23 |
| Vault | chap04-code24 | [24-vault-create](plugins/24-vault-create) | book-chap04-24 |
| Vault | chap04-code25 | [25-vault-read](plugins/25-vault-read) | book-chap04-25 |

リスト14は `saveLocalStorage` と `loadLocalStorage` の2行だけです。動かす場合はリスト15を使います。リスト25は `getFileByPath` を使うため、Obsidian 1.7.2 以降が必要です。

## 注意

- リスト02: コマンドパレットを開くときに `Before check` の通知が出ます。`is_check` を `false` にすると、コマンド一覧に出ません。
- リスト16と17: 原稿のファイル名は `views.ts`、import は `./view` です。サンプルのファイル名は import に合わせて `view.ts` にしています。コードの中身は原稿と同じです。右側のペインを取れないときは `getRightLeaf()` が `null` になり、その先で失敗します。
- リスト22: イベント名が `'<event>'` のままなので、実際のイベントには反応しません。登録の形を示すコードです。
- リスト23: 有効化すると1秒ごとに通知が出続けます。確認したら無効化してください。
- リスト24: 有効化のたびに Vault 直下へファイル `hogehoge` を作ります。既にあると `create` は失敗します。
- リスト25: `hogehoge` が無いと `getFileByPath()` は `null` になり、`read()` に渡せません。ある場合も `read()` を `await` していないので、コンソールには本文ではなく Promise が出ます。先にリスト24でファイルを作るか、同じパスのファイルを自分で置いてください。
