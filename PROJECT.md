# 日迹 · 项目介绍、架构与版本记录

文档日期：2026-10-12。当前版本：1.0.0（首次仓库快照，后续界面改动见版本记录）。

## 项目介绍

日迹（Financezerone）是以日历为入口的本地记账应用，用于日常消费记录、必要支出打卡、多币种收支管理和月度复盘。浏览器负责保存账本和计算统计，本地 Node.js 服务只提供网页文件，不接收账本数据。

主要页面为日历、明细、分析。日历用于查看每日收支及填写预设；明细提供搜索、筛选、详情和编辑；分析展示预算进度、分类占比、热力格和每日趋势。

附带的个人工作台用于启动财务应用和外部 UWMaster 学习应用，不合并两者的数据。UWMaster 工程不在本仓库中。

## 项目架构

采用原生 HTML、CSS、JavaScript 和 Node.js 内置模块，无前端框架、数据库或第三方运行依赖。`dist/` 是实际网页源文件目录，并非构建产物。

```text
浏览器
  ├─ 日历 / 明细 / 分析
  ├─ localStorage：记录、预设、预算、汇率、偏好
  └─ HTTP → server.js → dist/ 静态网页

可选工作台浏览器页面
  └─ hub/server.cjs
       ├─ hub/public/ 页面与素材
       ├─ 检查本地应用状态
       └─ 按需启动财务应用 / 外部 UWMaster
```

### 文件职责

| 文件或目录 | 职责 |
| --- | --- |
| `server.js` | 记账静态服务，绑定 127.0.0.1，默认端口 4173 |
| `dist/index.html` | 主页面、日历、表单与对话框 |
| `dist/app.js` | 核心状态、校验、持久化、日历、每日预设和基础明细 |
| `dist/themes.js`、`theme-init.js` | 主题设置、初始主题应用 |
| `dist/interactions.js` | 汇总折叠、预设输入状态等交互 |
| `dist/components.js` | 自定义选择器、快捷记账托盘、分类组件与撤销 |
| `dist/fx.js` | 统计币种设置、汇率换算及缓存兼容 |
| `dist/insights.js` | 月预算、趋势图、分类占比、圆环与热力格 |
| `dist/ledger.js` | 汇总模式、类型筛选、详情侧栏及手动汇率界面 |
| `dist/motion.js` | 页面、月份、托盘及对话框动效 |
| `dist/*.css` | 基础、主题、组件、层次、布局与动效样式 |
| `dist/typography.css` | 正文、数字、标签和辅助文字的最终排版规则 |
| `dist/appearance.js`、`appearance.css` | 外观面板、配色与字体偏好、圆环厚度 |
| `dist/dark.css`、`type-tuning.css` | 深色表面、浅色主打适配、按字库调整的文字字重 |
| `APPEARANCE-REFERENCES.md` | 软件／网站参考、主打组合与减少描边的设计取舍 |
| `dist/ex-collection.js`、`ex-collection.css`、`ex-gallery.css` | 30 套实验配色、专属色彩角色和缩略预览面板 |
| `scripts/ex-collection-source.json`、`build-ex-collection.cjs` | EXCollection 配色源数据、运行资源生成与对比度检查 |
| `EXCOLLECTION.md` | 30 套方案清单、官方研究来源和实现说明 |
| `dist/chinese-fonts.css`、`fonts/chinese/` | 中文精选的完整 WOFF2 字库、轻量预览和许可 |
| `CHINESE-TYPOGRAPHY.md` | 中文字体调研来源、组合与排版取舍 |
| `dist/fonts/` | Albert Sans、Noto Sans SC、Space Grotesk、Fraunces、JetBrains Mono 本地字体及许可 |
| `hub/server.cjs` | 工作台服务，默认端口 4180 |
| `hub/public/` | 工作台页面、脚本、样式、字体和图片 |
| `hub/apps.example.json` | 本机应用路径配置模板 |
| `hub/tests.cjs` | 工作台状态、请求及启动逻辑验证 |
| `start-hub.ps1`、`打开个人工作台.cmd` | Windows 工作台入口 |
| `output/` | 日志、截图与临时验证文件，不提交 |

### 加载顺序

页面头部先读取 `ex-collection`，再通过 `theme-init` 设置初始外观；正文脚本依次加载 `app → themes → interactions → components → fx → insights → ledger → motion → appearance`。后续模块会包装基础渲染和交互函数，修改顺序可能破坏行为。CSS 逐层叠加，最终依次加载 `ledger.css → typography.css → chinese-fonts.css → appearance.css → dark.css → type-tuning.css → ex-collection.css → ex-gallery.css`，承载布局交互、字体与外观覆盖。

后续若迁移 ES modules，应先明确状态所有权、渲染入口和事件绑定，避免重复绑定事件或丢失包装逻辑。

## 数据模型

```json
{
  "id": "唯一标识",
  "date": "2026-10-11",
  "type": "expense",
  "currency": "USD",
  "cents": 1250,
  "category": "餐饮",
  "note": "午餐",
  "presetId": "可选的每日预设标识"
}
```

金额使用整数分保存；类型为 `income` 或 `expense`；币种支持 USD 和 CNY。普通条目要求正金额，关联每日预设的支出允许 0。留空不记账，0 则代表已记录。每日预设以日期和预设 ID 关联，同日重复保存更新原条目。

| localStorage 键 | 内容 |
| --- | --- |
| `dayledger-v1` | 记录、每日预设、录入币种和数据版本 |
| `dayledger-fx-v1` | 统一手动汇率及旧版汇率缓存 |
| `dayledger-statistics` | 原币／折算模式与统计币种 |
| `dayledger-budgets` | 按月份和币种保存的预算 |
| `dayledger-theme` | 当前配色 |
| `dayledger-font` | 字体组合：ledger、noto、yahei、deng、editorial、space、book、terminal、round、ink、wenkai、serifsc、xiaowei、huangyou、kuaile、brush |
| `dayledger-summary-open` | 月度汇总展开状态 |

界面使用统一手动汇率 `1 USD = x CNY`，应用于全部日期。修改汇率会重算统计和详情中的折算金额，不修改实际交易金额与币种。旧版按日期查询的汇率辅助代码保留兼容用途，当前界面不自动获取在线汇率。

存储按浏览器和网址隔离。`localhost:4173` 与 `127.0.0.1:4173` 不共享账本。迁移时应在旧地址导出，在新地址导入。当前 JSON 备份仅覆盖记录、预设及其关联，不覆盖预算、汇率和偏好。

## 运行与检查

推荐 Node.js 20 或更新版本，无需 `npm install`。

```sh
npm start
npm run check
node hub/tests.cjs
```

`npm run check` 检查 JavaScript 语法；工作台测试验证请求、状态和启动逻辑。它们不替代浏览器对布局、图表、表单和键盘操作的验证。

可选工作台使用前需复制 `hub/apps.example.json` 为 `hub/apps.json` 并配置路径。工作台的财务入口是 `localhost:4173`，学习入口是 `127.0.0.1:8765`。实际配置、日志、临时文件和托管元数据不入库。

单独记账服务支持通过 `PORT` 改端口，工作台支持 `HUB_PORT`；工作台内的应用入口仍是代码中的固定地址。

## 版本记录

| 版本 | 日期 | 说明 |
| --- | --- | --- |
| 1.0.0 | 2026-10-11 | 首次仓库快照，汇集此前本地迭代成果 |

首次入库前没有独立版本号或提交标签。下面按功能整理已有成果，不将它们虚构为已发布的历史版本。后续更新应附实际版本、日期和提交记录。

## 更新日志

UI 精修约定：每次修完均在此记录日期、问题、修改方案、涉及文件及实际验证结果。

### UI 主打方案与深色重构 · 2026-10-12

- 默认 original＋ledger 固定为第一个主打，保留原版黑白与鲜绿；无偏好、无效偏好和存储不可用时均回退默认。主打点击同时应用配色与字体，单独搭配仍可使用全部选项。
- 根据用户对首轮草稿「俗艳、描边太多」的反馈，撤换未发布的霓虹稿；调查 Linear、Raycast、Things、Copilot Money、Lunch Money、Spotify 官方说明与界面参考。其余三个主打重做为石墨灰、炭黑珊瑚、纸白松绿，分别标注参考 Linear、Raycast、Lunch Money。参考与改编边界见 APPEARANCE-REFERENCES.md。
- 新增 4 套深色配色 graphite、carbon、inkgreen、slateblue，以及 1 套浅色 paper；原有 14 套浅色与 16 套字体全部保留，共 19 套配色。首轮霓虹草稿的偏好 ID 自动迁移到新的深色方案。
- 深色取消日历格、汇总卡、预算卡、输入框、外观卡片的装饰描边与外发光；用中性底色明暗区分层次，选中用填色与勾选，保留键盘焦点和必要的表格、图表分隔线。默认配色的主体视觉保持原规则。
- 字体分别按可变字体、单字重中文和系统 Regular／Bold 适配；常用数字约 550–600 字重，中文正文与标签按实际字库设定，单字重字库禁用伪粗体。深色大金额取消负字距，保持等宽对齐。
- 验证：npm run check、git diff --check 通过；初始化回退、4 套深色、草稿偏好迁移和禁止存储均通过检查。独立 localhost:4187 示例账本验证预算、8 类支出圆环、趋势、热力图、明细详情和录入表单，未修改实际账本。390px 下主打卡片、明细、浅色及深色分析均无水平溢出；无控制台错误。验证默认始终排第一、主打能恢复默认字体与配色、刷新保留深色选择。
- 对比度检查覆盖正文、辅助文字、主要强调色、收入与支出色，在底色／面板／抬升表面三类背景上的组合；最低比值：石墨灰 6.35:1、炭黑珊瑚 4.87:1、墨绿 6.88:1、蓝灰 6.94:1。报告位于 output/dark-contrast-report.json。
- 截图：output/refined-featured.png、output/refined-dark-analysis.png。公网更新成功：https://owan-dayledger.owanlin.chatgpt.site ，Sites 版本 3，部署 succeeded，源码提交 ccb15848ed92e70e98e15f8d7e4a81802647b383。访问范围保持 public；静态包 output/dayledger-static.zip 已更新。独立示例服务已关闭，本地原有 logos＋ledger 偏好已恢复。

### UI 中文字体调研与精修 · 2026-10-12

- 保留原有 14 套配色和 10 套字体，增加 6 套真实内置中文字体组合：霞鹜文楷 GB 屏幕版、思源宋体、小薇书宋、黄油方糖、快乐手账、墨迹题签，共 16 套字体。
- 从作者及 Google Fonts 官方仓库下载六套字库。前四套中文正文与标题同步使用精选字体；快乐手账使用快乐体标题＋思源黑体正文，墨迹题签使用毛笔标题＋文楷正文。金额保持清晰的西文字体和等宽数字。
- 重做字体比较卡片，加入中文标题、正文、月度结余与金额示例；中文精选优先展示，十套原有方案在可展开区域保留，已有偏好自动展开所在区域。
- 字体转为 WOFF2，预览独立子集六套共约 72 KB，完整字库按选择加载；覆盖示例中的全部汉字，缺字继续由内置思源黑体补足。静态字库禁用伪粗体；原有方案排版保持原规则。
- 来源与设计说明见 CHINESE-TYPOGRAPHY.md；构建脚本 scripts/prepare-chinese-fonts.py，原始下载与哈希保留在 output/chinese-font-sources/。未修改账本数据。
- 验证：npm run check、git diff --check 通过。浏览器逐一切换六套中文方案，确认标题与正文分别命中预期字体；刷新后偏好保留。Chrome 实际字形检查确认文楷正文使用 LXGW WenKai GB Screen 自定义字库。390px 手机下外观面板、分析页均无水平溢出，未发现控制台错误。截图 output/chinese-font-gallery.png。
- 公网更新成功：https://owan-dayledger.owanlin.chatgpt.site ，Sites 版本 2，部署 succeeded，源码提交 6281925a44daf96d64daf1c24ff84c1290e64771。访问范围沿用 public。静态包 output/dayledger-static.zip 已更新。
- 大字库首次推送遇到连接中断，核对远端和本地提交后，在独立发布 checkout 配置 http.postBuffer=104857600，重试成功；未改动项目主仓库或全局 Git 配置。QA 结束恢复原有 ledger 字体选择。

### UI 外观扩充与公网发布 · 2026-10-12

- 保留上一版全部 8 套配色和 5 套字体，以及圆环厚度效果。增加薄荷汽水、钴蓝橙、樱桃奶油、兰花酸橙、潟湖珊瑚、浓缩可可，共 14 套配色。
- 增加太空几何、复古书刊、终端账簿、汽水圆体、手写札记，共 10 套字体组合。配色和字体独立选择，立即生效并保存；初次绘制识别所有新增偏好。
- 从 Google Fonts 官方仓库取得 Space Grotesk、Fraunces、JetBrains Mono 可变字体并本地提供，保留随附 OFL 文件。圆体、楷体和宋体优先使用系统字体，缺失时回退到本地思源黑体。来源：https://github.com/google/fonts/tree/main/ofl/spacegrotesk 、https://github.com/google/fonts/tree/main/ofl/fraunces 、https://github.com/google/fonts/tree/main/ofl/jetbrainsmono 。
- 验证：npm run check 与 git diff --check 通过；浏览器逐一切换 6 套新增配色、5 套新增字体，确认主题色变量生效、面板列出 14 / 10 个选项；刷新后恢复已保存偏好。未修改账本记录。
- 公网发布成功：https://owan-dayledger.owanlin.chatgpt.site 。Sites 版本 1，源码提交 169ebf35650b380262213c603a73a526136dde81，部署状态 succeeded，访问范围 public。仅发布 dist/ 网页与资源，本机账本不随包上传。另提供 output/dayledger-static.zip 静态包。
- 发布兼容处理：当前进程补充 Git Bash 路径并设置 TAR_OPTIONS=--force-local，解决 Windows 盘符被 tar 当作远端地址的问题；未修改系统设置。新增字体预览截图已保存于 output/，浏览器无错误日志、当前视口无水平溢出。

### UI 回退与公网发布 · 2026-10-11

- 按用户要求撤回官方产品外观预设，恢复上一版 8 套配色与 5 套字体选择，保留圆环厚度和外观面板。恢复原有主题、字体及偏好读取逻辑；移除新增字体和官方预设定义。研究来源移至 output/ 留作本地历史。
- 语法检查通过。使用已关联的 Sites 站点准备独立静态发布包；线上地址的账本与本地浏览器地址独立保存，不自动上传本地记录。

### UI 精修 · 2026-10-11 · 官方产品外观预设（已回退）

- 按用户要求研究成熟产品官方设计规范，替换上一轮自拟配色与字体列表。新增四组来源明确的配色：GitHub Primer、IBM Carbon、Microsoft Fluent Web、Google Material 3 静态基准；对应字体为 Mona Sans、IBM Plex Sans、Segoe UI、Roboto，中文统一搭配现有 Noto Sans SC。配色与字体仍独立选择。
- 从官方仓库下载 Mona Sans、IBM Plex Sans、Roboto 三款未经修改的字体及其 SIL OFL 许可，随应用本地提供；Segoe UI 使用 Windows 已安装字体。具体色值、官方 URL、下载地址、文件 SHA-256 与适配说明见 `APPEARANCE-SOURCES.md`。
- 将配色、字体和旧偏好迁移集中到 `dist/appearance-presets.js`，首次绘制与后续切换读取同一份定义。旧偏好自动映射到新预设，未知值和不可用存储均可回退。保留上轮圆环效果与页面布局。
- 外观面板改为四组配色及四组字体，保留实时预览、自动保存，增加所选配色／字体的官方来源链接。关键颜色使用官方原值；现有组件的悬停、渐变和阴影仍沿用自身样式。
- 文件：新增 `dist/appearance-presets.js`、`APPEARANCE-SOURCES.md` 和六个字体／许可文件；重构 `themes.js`、`theme-init.js`、`appearance.js`、`appearance.css`，清理 `themes.css`／`depth.css` 旧主题覆盖，在 `index.html` 接入共享定义，扩充 `package.json` 检查。
- 验证：语法检查通过；隔离验证四组角色色值、旧偏好迁移、异常存储值与独立字体选择。浏览器逐一切换四组预设并核对实际颜色及字体栈，三款新字体的加载检查均通过，无控制台错误；验证刷新保留选择，以及 GitHub 配色＋IBM 字体组合独立生效。1440px 桌面和 390px 手机未发现水平溢出，手机面板可滚动，预算环宽仍为 12px。测试使用当前空账本，未修改交易或预算。
- 验证后恢复到旧逻各斯偏好对应的 Microsoft Fluent 配色及 Segoe UI 字体。效果截图位于 `output/playwright/product-presets-desktop.png`。

### UI 精修 · 2026-10-11 · 圆环与外观方案

- 根据用户截图定向调整预算、每日预设和分类圆环。桌面预算环宽从 8px 增至 14px，预设环从 5px 增至 10px，分类环从 15px 增至 22px；窄屏分别使用 12px、8px 的预算／预设环宽。加入克制的内缘阴影和高光，保留现有面板布局。
- 右上角「配色方案」替换为「外观方案」入口，打开配色和字体预览面板。配色共 8 套，新增海盐青、鸢尾紫、琥珀金、雾玫瑰；字体共 5 套：账本经典、思源黑体、微软雅黑、等线、书页宋体。配色与字体可独立组合，点击立即生效并自动保存。
- 保留本地字体及许可，系统字体采用明确回退链；本机确认存在微软雅黑、等线、宋体文件。面板提示其他设备可能采用替代字体。初始字体偏好在首次绘制前应用，并支持同源标签页同步。
- 文件：新增 `dist/appearance.js`、`dist/appearance.css`；调整 `dist/index.html`、`themes.js`、`theme-init.js`、`themes.css`；扩充 `package.json` 语法检查；更新本文架构、存储键及日志。
- 验证：JavaScript 语法检查通过；浏览器检查 1440px 桌面、390px 手机分析页及外观面板，未发现水平溢出；手机面板可滚动。验证新增海盐青及宋体组合立即生效，刷新后仍保留；随后恢复逻各斯与账本经典。检查手机预算环宽 12px、预设外径 62px／内径 46px；当前测试账本为空，未修改交易或预算。
- 截图保存在 `output/playwright/appearance-desktop.png` 与 `output/playwright/rings-desktop.png`，不入库。

### UI 回退 · 2026-10-11

- 按用户要求撤回上一轮组件厚度与字体加粗调整，恢复修改前的界面。移除 `surfaces.css` 及其引用，恢复 `typography.css` 原有字重；保留此前功能与排版改动。
- 下方组件厚度与字体方案已回退，作为历史记录保留。

### UI 精修 · 2026-10-11 · 组件厚度与字体（已回退）

- 问题：仪表盘组件视觉单薄；字体小字重偏轻，最终排版覆盖降低了结余金额与表头的强调程度。
- 字体决策：按用户要求由两个 Agent 独立检查并直接讨论，达成保留本地 Noto Sans SC（中文）＋ Albert Sans（数字）的共识。正文 500、按钮和标签约 600、主金额 700、次金额 600、选中日期 650；辅助说明保留 450，数字继续等宽对齐。
- 视觉调整：浅灰底板上增加白色日历和每日支出面板；汇总卡片采用边缘高光、底缘和柔和投影；深色结余与预算卡片增加轻微渐变；输入区内凹。分析页趋势、分类构成及记账频率同步增加独立面板层次。
- 涉及文件：新增 `dist/surfaces.css`；调整 `dist/typography.css`；在 `dist/index.html` 接入表面样式；更新本文加载顺序与日志约定。
- 验证：`npm run check` 通过。浏览器检查 1440px 桌面、390px 手机的日历与分析页、手机记账弹窗，以及默认和逻各斯主题；检查尺寸下未发现页面水平溢出。确认三个汇总主金额最终字重均为 700，分析关键数字为 700。未新增或修改账本记录。
- 边界：浏览器检查使用当前空账本，尚未以长金额和大量交易记录做视觉验收。截图保存在 `output/playwright/`（不入库）。

### 未发布 · 2026-10-11

- 精修标题之外的文字：统一正文、操作、标签与辅助说明的字号、字重和行距；金额采用等宽数字。
- 精简日历与分析页重复小标题，保留必要图表名称及表单标签。展开汇总仅显示收起箭头，折叠后显示结余摘要。
- 检查桌面及 390px 窄屏布局、分析页和录入弹窗。

### 1.0.0 · 2026-10-11

#### 功能

- 月历账本及收支新增、编辑、删除、撤销。
- 每笔记录独立选择实际币种，支持原币统计和统一手动汇率汇总。
- 每日早餐、午餐、晚餐及通勤预设，可自行增删改；保留历史关联。
- 明细搜索与类型、币种筛选，JSON 导入导出，同源标签页同步。
- 月预算、进度圆环、分类占比、分段比例条与打卡热力格。
- 每日支出、每日收入、每日收支三种趋势视图。

#### 界面与交互

- 日历汇总按钮高亮对应日期，明细汇总按钮筛选对应大类。
- 明细选中条目后，表格收紧，右侧展示详情和编辑入口。
- 支出／收入按钮展开快捷录入托盘，日历提供当日「＋」入口。
- 自定义下拉组件、多套主题、本地字体、响应式布局及减少动态效果支持。
- 托盘、视图、月份和对话框使用过渡动效。

#### 修复与打磨

- 切换日期时复用每日预设控件，减少支出面板跳动。
- 图表切换视图直接更新柱形，保持容器尺寸、滚动位置和未保存的预算输入。
- 收支图以零轴上下分别表示收入与支出，采用独立比例尺，防止大额工资压扁消费柱形。
- 收支图标明上下范围，预算线使用支出比例尺。
- 每日预设区分零金额与未填写，零金额保存后可恢复并计入完成进度。
- 修改统一汇率后同步更新汇总、分析和打开的详情。
- 固定月份标题宽度与数字对齐，预留滚动条空间，稳定切月按钮位置。

#### 可选工作台与仓库整理

- 学习／财务入口、运行状态检查、按需启动和 Windows 启动器。
- 保留工作台素材及来源说明，提供不含本机路径的配置模板。
- 新增项目说明文档，整理架构、数据模型、运行方式和版本记录。

## 当前边界

- 无账号、云同步、银行接口或服务器账本数据库。
- 汇率由用户统一手动设置，并非自动获取交易当日汇率。
- 收支图上下比例尺独立，不能直接用上下柱高比较收支金额。
- UWMaster 需另行提供；仓库只有其工作台入口。
- 字体许可随对应文件保留，素材来源见 `hub/SOURCES.md`。仓库未添加统一开源许可证。

### 设置面板与默认币种 · 2026-10-13

- 顶栏外观、导入、导出合并为“设置”，提供记账、外观、备份三个分页，保留现有配色与字体选项。
- 默认记账币种可选择 USD 或 CNY，沿用账本的 currency 字段保存，旧数据继续兼容。新建普通记录、快捷收支和新预设使用该偏好；保存单笔其他币种不再覆盖默认值。已有记录和预设不变。
- 验证：JavaScript 语法检查、浏览器分页与表单交互、默认币种刷新保存、快捷记录保存与撤销。

### UI EXCollection · 2026-10-13

- 新增独立 EXCollection 系列，共 30 套外观（16 浅色、14 深色、19 套多色组合），参考 Figma、Slack、Discord、Spotify、Dropbox、Firefox、Linear 等产品官方网站与 Dracula、Catppuccin、Solarized 官方主题规范；逐项来源见 EXCOLLECTION.md。
- 每套定义页面、两种面板、控件、预算卡与八类图表色，配已有字体中的推荐组合。配色是面向账本的改编；保留参考色源数据，对运行时文字、强调和图表色做可读性修正。深色继续用色块层次，去除装饰性描边与阴影。
- 设置 → 外观增加“经典与主打 / EXCollection”页签，实验系列提供缩略卡、浅深色与多色筛选、惊喜一下、选中状态和回到默认。保留默认首推、原有 19 套配色、16 套字体与 4 套主打，共 49 套配色可用；保留当前设置、记账币种和备份功能。
- 新增可重建源数据与生成脚本；首屏初始化、切换和图表配色同步识别全部 EX ID。无偏好、无效偏好和存储不可用仍回到 original＋ledger。
- 验证：npm run check、git diff --check 通过；30 套首屏偏好、失效偏好、禁用存储、缺失实验资源与旧 ID 迁移通过检查。生成器检查文字、辅助文字、链接、主按钮、预算卡及全部热力格等级至少 4.5:1，八类图表色对三种背景至少 3:1，报告 output/ex-contrast-report.json。
- 浏览器逐一点击全部 30 套并核对实际底色、模式、字体和选中状态；筛选数量 16 / 14 / 19 / 30 正确，随机深色仍属于深色，刷新恢复选择，回默认恢复 original＋ledger 且首张主打选中。390px 检查对话框、页面与卡片无横向溢出；未发现控制台错误。验证复用隔离 localhost:4187 的虚构示例账本，未修改实际账本记录。
- 截图：output/excollection-gallery.png、output/excollection-dracula.png。
- 公网发布成功：原站点 https://owan-dayledger.owanlin.chatgpt.site ，版本 4；提交 635179776bbcded88441c1441a452f2d6f4664ff；部署 appgdep_6acf106d59748191bb162b4a490ca80b。保持原有 public 访问范围。静态发布包 output/dayledger-excollection.tar.gz，仅含网页资源与 hosting manifest，不含本地账本和私人项目日志。

### 品牌与静态部署 · 2026-12-10

- 产品改名为明账（Transpocket），更新网页标题、品牌、备份提示及本地工作台入口。
- 保留 dayledger-* 存储键与 version: 1 备份格式，兼容原有本地数据。
- 新增 GitHub Pages Actions 工作流，仅发布 dist/；本地账本需通过 JSON 导出后导入新网址，不自动同步。
