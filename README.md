# Real Magus

这是一个 Chrome / Edge Manifest V3 浏览器扩展，用于在访问 `magus.ink/member/` 时，把页面的 `<body>` 替换为扩展内置的 `body.html`。

## 项目说明

本项目用于表达作者对 MAGUS 组内部治理、权力结构与师生关系的批判和反思。相关文字属于作者观点与价值判断，意在让更多人关注学术组织中可能存在的不平等关系、沉默压力和权力滥用风险。

本仓库不鼓励骚扰、威胁或针对个人的网暴，也不把 README 作为对任何具体个人作出事实定性的裁判文书。读者应自行判断页面内容，并在必要时通过可靠材料、正式渠道和负责任的公共表达继续讨论。

夫怀机巧之智、抱经纬之才者，能拓荒于绝域，立帜于殊途。才足以立业，德亦当足以容众；智足以谋身，量亦当足以济人。若一处组织渐成一言之堂，若求学者的劳动、尊严与前途被轻慢，后来者便有理由记下这些感受，也有理由要求更清明的规则、更平等的对话，以及更少由权力遮蔽的沉默。

## 使用方式

1. 下载或克隆本仓库。
2. 打开 Chrome 的 `chrome://extensions/` 或 Edge 的 `edge://extensions/`。
3. 开启“开发者模式”。
4. 点击“加载已解压的扩展程序”。
5. 选择本仓库目录。
6. 访问 `https://magus.ink/member/`。

扩展加载后，`magus.ink/member/` 页面的 body 会被替换为仓库中的 `body.html` 内容。

## 文件说明

- `manifest.json`：扩展清单，声明匹配页面和资源权限。
- `body.html`：用于替换目标页面 body 的 HTML。
- `src/content.js`：内容脚本入口，负责加载 `body.html` 并触发替换。
- `src/body-replacer.js`：页面匹配、HTML 提取和 body 替换逻辑。
- `tests/body-replacer.test.js`：Node 测试。

## 开发与验证

运行测试：

```powershell
npm test
```

运行脚本和 manifest 检查：

```powershell
npm run check
```
