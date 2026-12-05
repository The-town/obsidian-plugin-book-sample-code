# Obsidianプラグイン書籍 サンプルコード

書籍に掲載したコードを、リスト単位で動かせる形にしたものです。

## 使い方

1. 使いたい章の `plugins` から、リストに対応するフォルダを選ぶ。
2. そのフォルダを、Vault の `.obsidian/plugins/` にコピーする。
3. Obsidian を再読み込みし、設定のコミュニティプラグインで、コピーしたプラグインを有効化する。

ソースを書き換えたあとは、その章のディレクトリで次を実行する。`main.js` が更新される。

```
npm install
npm run build
```

## 章

- [第4章 Obsidianを拡張するAPI](chapters/04/README.md)
