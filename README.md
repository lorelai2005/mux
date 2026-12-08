# mux

> 脚手架刚初始化，业务能力尚未实现。

## 环境要求

- Node.js >= 22（本机验证于 v24）
- npm（随 Node 提供）

## 快速开始

```bash
npm install
npm run dev        # 直接运行 src/index.ts，改文件自动重启
npm test           # 跑 test/ 下的用例
npm run build      # 产出 dist/（含 .d.ts 与 sourcemap）
npm start          # 运行 TS 源码入口
node dist/index.js # 运行构建产物
```

当前 CLI 只有两个可用选项：

```bash
node src/index.ts --help      # 显示用法
node src/index.ts --version   # 显示版本号
```

## 目录结构

```text
mux/
├─ src/
│  └─ index.ts          # 入口：版本号、用法文本、命令行分发
├─ test/
│  └─ smoke.test.ts     # 冒烟用例（node:test，直接跑 TS）
├─ package.json
├─ tsconfig.json        # 严格模式 + NodeNext，构建到 dist/
└─ LICENSE
```

## 约定

- ESM（`"type": "module"`），相对导入带扩展名（`NodeNext` 的要求）。
- `strict` 全开，另开 `noUncheckedIndexedAccess`、`exactOptionalPropertyTypes`。
- `VERSION` 与 `package.json` 的 `version` 必须一致，改动版本号时两处一起改（有用例兜底）。
- 提交前至少跑通 `npm run typecheck && npm test`。

## 下一步

- [ ] 明确 mux 要解决的问题与核心抽象（当前 README 与入口都是占位）
- [ ] 补第一个真实子命令与对应用例
- [ ] 接 CI（typecheck + test + build）
