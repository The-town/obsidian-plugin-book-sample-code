# Obsidianプラグイン書籍 サンプルコード

書籍に掲載したコードを、節ごとにすぐ試せる形にしたものです。

## 使い方

1. 使いたい章の `plugins` から、節に対応するフォルダを選ぶ。
2. そのフォルダを、Vault の `.obsidian/plugins/` にコピーする。
3. Obsidian を再読み込みし、設定のコミュニティプラグインで、コピーしたプラグインを有効化する。

ソースを書き換えたあとは、その章のディレクトリで次を実行する。`main.js` が更新される。

```
npm install
npm run build
```

## 章

- [第5章 Obsidianを拡張するAPI](chapters/05/README.md)
- [第7章 サンプルプラグインをハンズオンする](chapters/07/README.md)
