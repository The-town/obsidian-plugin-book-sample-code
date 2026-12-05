# 第5章 Obsidianを拡張するAPI

掲載コードの原文は `listings/`、有効化して試すプラグインは `plugins/` にあります。フォルダ名は書籍の節番号に合わせています。同じ節にコードが複数あるときは、末尾で区別します。

プラグインの `main.ts` は、対応する掲載コードと同じ内容です。

## 試す

1. `plugins/` のフォルダを、Vault の `.obsidian/plugins/` にコピーする。
2. Obsidian を再読み込みする。
3. 設定 → コミュニティプラグイン で、そのプラグインを有効化する。

コマンド名が `Sample` や `Display modal` のプラグインは、同時に有効化するとコマンドパレット上の名前だけでは区別しにくいです。ひとつずつ有効化する方が確認しやすいです。

ソースを変えたあとは、このディレクトリで `npm install` と `npm run build` を実行します。ビルドは esbuild のみで、型チェックはしません。

## 節とプラグイン

| 節 | 掲載コード | プラグイン |
| --- | --- | --- |
| 5.1 Commands | [callback](listings/5.1_Commands-callback) | [5.1_Commands-callback](plugins/5.1_Commands-callback) |
| 5.1 Commands | [checkCallback](listings/5.1_Commands-checkCallback) | [5.1_Commands-checkCallback](plugins/5.1_Commands-checkCallback) |
| 5.1 Commands | [editorCallback](listings/5.1_Commands-editorCallback) | [5.1_Commands-editorCallback](plugins/5.1_Commands-editorCallback) |
| 5.2 Notice | [messageEl](listings/5.2_Notice-messageEl) | [5.2_Notice-messageEl](plugins/5.2_Notice-messageEl) |
| 5.2 Notice | [button](listings/5.2_Notice-button) | [5.2_Notice-button](plugins/5.2_Notice-button) |
| 5.3 Context menus | [file-menu](listings/5.3_Context_menus-file-menu) | [5.3_Context_menus-file-menu](plugins/5.3_Context_menus-file-menu) |
| 5.3 Context menus | [ribbon](listings/5.3_Context_menus-ribbon) | [5.3_Context_menus-ribbon](plugins/5.3_Context_menus-ribbon) |
| 5.4 Modals | [message](listings/5.4_Modals-message) | [5.4_Modals-message](plugins/5.4_Modals-message) |
| 5.4 Modals | [input](listings/5.4_Modals-input) | [5.4_Modals-input](plugins/5.4_Modals-input) |
| 5.4 Modals | [SuggestModal](listings/5.4_Modals-SuggestModal) | [5.4_Modals-SuggestModal](plugins/5.4_Modals-SuggestModal) |
| 5.4 Modals | [FuzzySuggestModal](listings/5.4_Modals-FuzzySuggestModal) | [5.4_Modals-FuzzySuggestModal](plugins/5.4_Modals-FuzzySuggestModal) |
| 5.5 Ribbon | [Ribbon](listings/5.5_Ribbon) | [5.5_Ribbon](plugins/5.5_Ribbon) |
| 5.6 Status bar | [Status bar](listings/5.6_Status_bar) | [5.6_Status_bar](plugins/5.6_Status_bar) |
| 5.7 Local Storage | [api](listings/5.7_Local_Storage-api) | なし（呼び出しの2行だけ） |
| 5.7 Local Storage | [example](listings/5.7_Local_Storage-example) | [5.7_Local_Storage-example](plugins/5.7_Local_Storage-example) |
| 5.8 View | [views](listings/5.8_View-views)、[main](listings/5.8_View-main) | [5.8_View](plugins/5.8_View) |
| 5.9 Editor | [setValue](listings/5.9_Editor-setValue) | [5.9_Editor-setValue](plugins/5.9_Editor-setValue) |
| 5.9 Editor | [replaceRange](listings/5.9_Editor-replaceRange) | [5.9_Editor-replaceRange](plugins/5.9_Editor-replaceRange) |
| 5.10 Markdown post processing | [postProcessor](listings/5.10_Markdown_post_processing-postProcessor) | [5.10_Markdown_post_processing-postProcessor](plugins/5.10_Markdown_post_processing-postProcessor) |
| 5.10 Markdown post processing | [codeBlock](listings/5.10_Markdown_post_processing-codeBlock) | [5.10_Markdown_post_processing-codeBlock](plugins/5.10_Markdown_post_processing-codeBlock) |
| 5.11 Events | [registerEvent](listings/5.11_Events-registerEvent) | [5.11_Events-registerEvent](plugins/5.11_Events-registerEvent) |
| 5.11 Events | [registerInterval](listings/5.11_Events-registerInterval) | [5.11_Events-registerInterval](plugins/5.11_Events-registerInterval) |
| 5.12 Vault | [create](listings/5.12_Vault-create) | [5.12_Vault-create](plugins/5.12_Vault-create) |
| 5.12 Vault | [read](listings/5.12_Vault-read) | [5.12_Vault-read](plugins/5.12_Vault-read) |

`5.7_Local_Storage-api` は `saveLocalStorage` と `loadLocalStorage` の2行だけです。動かす場合は `5.7_Local_Storage-example` を使います。`5.12_Vault-read` は `getFileByPath` を使うため、Obsidian 1.7.2 以降が必要です。

## 注意

- `5.1_Commands-checkCallback`: コマンドパレットを開くときに `Before check` の通知が出ます。`is_check` を `false` にすると、コマンド一覧に出ません。
- `5.8_View`: 書籍では View のファイル名が `views.ts`、読み込む側の import は `./view` です。動くプラグインでは import に合わせて `view.ts` にしています。コードの中身は同じです。右側のペインを取れないときは `getRightLeaf()` が `null` になり、その先で失敗します。
- `5.11_Events-registerEvent`: イベント名が `'<event>'` のままなので、実際のイベントには反応しません。登録の形を示すコードです。
- `5.11_Events-registerInterval`: 有効化すると1秒ごとに通知が出続けます。確認したら無効化してください。
- `5.12_Vault-create`: 有効化のたびに Vault 直下へファイル `hogehoge` を作ります。既にあると `create` は失敗します。
- `5.12_Vault-read`: `hogehoge` が無いと `getFileByPath()` は `null` になり、`read()` に渡せません。ある場合も `read()` を `await` していないので、コンソールには本文ではなく Promise が出ます。先に `5.12_Vault-create` でファイルを作るか、同じパスのファイルを自分で置いてください。
