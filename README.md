<div align="center">

# 🔢 Hex to ASCII Converter

**16 进制转 ASCII · 实时转换 · 黑客风小工具**

[![Live Demo](https://img.shields.io/badge/🌐_在线体验-点开即用-2563eb?style=for-the-badge)](https://BEE-COME.github.io/asclltonum/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/BEE-COME/asclltonum)](https://github.com/BEE-COME/asclltonum/commits/main)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)](https://vite.dev/)

🌐 在线体验：**https://BEE-COME.github.io/asclltonum/**

</div>

> 嵌入式 / 协议调试时，从串口日志里抠出一串 `42 35 37…`，粘进来秒出原文。调 UDS、AT 指令、串口打印的救星。

## ✨ 功能特性

| 能力 | 说明 |
| :--- | :--- |
| ⚡ 实时转换 | 输入即出结果，无需点按钮（`useMemo` 即时计算） |
| 🧹 智能清洗 | 自动忽略空格、换行、逗号，大小写不敏感 |
| 🛡️ 双向验证 | 非法字符提示"包含无效的16进制字符"；奇数长度提示"必须为偶数" |
| 📋 一键操作 | 复制结果（含"已复制"状态反馈）/ 从剪贴板粘贴 / 清空输入 |
| 🌙 黑客风 UI | 深色模式 + 等宽字体，手机电脑自适应 |

## 🖼 示例

输入：
```
42 35 37 39 39 59 30 31 35 31 53 30 30 32 30 30 31
```
输出：
```
B5799Y0151S002001
```

## 🚀 本地开发

```bash
npm install
npm run dev      # 本地预览
npm run build    # 构建到 dist/
npm run deploy   # 发布到 GitHub Pages
```

## 🛠️ 技术栈

React 19 + Vite 7 + Tailwind CSS 4 + lucide-react，单页应用（SPA），无后端。

## 📁 目录结构

```
asclltonum/
├── src/          # App.jsx（转换逻辑 + UI）、main.jsx、index.css
├── dist/         # 构建产物（Pages 线上在跑这个）
├── index.html    # 开发入口
└── LICENSE       # MIT 开源协议
```

## ❓ 常见问题

- **转换出来是乱码？** 先确认原数据真是 ASCII 编码；若是 UTF-8 中文，每个汉字占 3 字节，转出来是多字节序列。
- **提示"必须为偶数"？** 16 进制两个字符一组，你可能多复制/少复制了一个字符。
- **复制按钮没反应？** 剪贴板 API 需要 HTTPS 或 localhost，`file://` 下请手动全选复制。

## 📄 开源协议

本项目采用 [MIT](./LICENSE) 协议，© BEE-COME。
