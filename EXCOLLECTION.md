# EXCollection · 30 套实验外观

2026-10-13。独立于已有 19 套配色、16 套字体与 4 套主打方案；默认 original＋ledger 继续保留在首位。

入口：设置 → 外观 → EXCollection。包含 16 套浅色、14 套深色，其中 19 套采用多色组合。点击卡片同时应用配色和推荐字体，字体仍可单独调整。支持筛选、惊喜一下与回到默认。

## 调研与改编

参考产品官方网站、品牌资料及公开主题规范。下面的链接是研究入口；方案是为记账页面重新分配色彩角色的改编，并非宣称完整复刻这些产品。品牌强调色用于图表、圆环和重点区域，面板用色块分层，避免装饰性描边。浅色与深色各自设置文字、控件和预算卡颜色。

| 编号 | 方案 | 模式 | 推荐字体 | 参考来源 |
| --- | --- | --- | --- | --- |
| EX01 | Figma 拼色 · 多色 | 浅色 | 太空几何 | [Figma](https://www.figma.com/blog/figma-on-figma-evolving-our-visual-language/) |
| EX02 | Slack 果酱 · 多色 | 浅色 | 清晰账本 | [Slack](https://slack.com/media-kit) |
| EX03 | Discord 派对 · 多色 | 深色 | 思源黑体 | [Discord](https://discord.com/branding) |
| EX04 | Notion 墨与纸 | 浅色 | 思源宋体 | [Notion](https://notion.notion.site/Notion-Brand-Guidelines-db8fda2d1f0048bba1f4e547dfc48830) |
| EX05 | Spotify 黑胶 | 深色 | 清晰账本 | [Spotify](https://developer.spotify.com/documentation/design) |
| EX06 | Duolingo 果园 · 多色 | 浅色 | 快乐手账 | [Duolingo](https://blog.duolingo.com/hub/design/) |
| EX07 | Firefox 日落 · 多色 | 浅色 | 太空几何 | [Firefox](https://brand.mozilla.com/all-brands) |
| EX08 | Arc 棱镜 · 多色 | 浅色 | 复古书刊 | [Arc](https://arc.net/) |
| EX09 | Canva 潮汐 · 多色 | 浅色 | 清晰账本 | [Canva](https://www.canva.com/) |
| EX10 | Framer 电蓝 · 多色 | 深色 | 太空几何 | [Framer](https://www.framer.com/) |
| EX11 | Stripe 光谱 · 多色 | 浅色 | 太空几何 | [Stripe](https://stripe.com/newsroom/brand-assets) |
| EX12 | Linear 月灰 | 深色 | 清晰账本 | [Linear](https://linear.app/now/behind-the-latest-design-refresh) |
| EX13 | Raycast 赤焰 · 多色 | 深色 | 思源黑体 | [Raycast](https://www.raycast.com/press) |
| EX14 | Vercel 单色场 | 深色 | 终端账簿 | [Vercel](https://vercel.com/geist/colors) |
| EX15 | GitHub 贡献图 | 深色 | 清晰账本 | [GitHub Primer](https://primer.style/product/primitives/color/) |
| EX16 | VS Code 调色台 · 多色 | 深色 | 终端账簿 | [Visual Studio Code](https://code.visualstudio.com/docs/configure/themes) |
| EX17 | Obsidian 紫晶 | 深色 | 思源宋体 | [Obsidian](https://obsidian.md/) |
| EX18 | Superhuman 酒红 | 深色 | 复古书刊 | [Superhuman](https://superhuman.com/) |
| EX19 | Things 雨后 | 浅色 | 清晰账本 | [Things](https://culturedcode.com/things/features/) |
| EX20 | Todoist 番茄 | 浅色 | 思源黑体 | [Todoist](https://todoist.com/) |
| EX21 | Trello 蓝图 | 浅色 | 太空几何 | [Trello](https://trello.com/) |
| EX22 | Asana 珊瑚花园 · 多色 | 浅色 | 汽水圆体 | [Asana](https://asana.com/brand) |
| EX23 | Airbnb 假日 · 多色 | 浅色 | 霞鹜文楷 | [Airbnb](https://newsroom.airbnb.com/media-assets/) |
| EX24 | Pinterest 红丝绒 | 深色 | 复古书刊 | [Pinterest](https://business.pinterest.com/brand-guidelines/) |
| EX25 | Dropbox 撞色纸 · 多色 | 浅色 | 太空几何 | [Dropbox](https://brand.dropbox.com/color) |
| EX26 | Mailchimp 香蕉派 · 多色 | 浅色 | 黄油方糖 | [Mailchimp](https://mailchimp.com/about/brand-assets/) |
| EX27 | Headspace 软糖 · 多色 | 浅色 | 快乐手账 | [Headspace](https://www.headspace.com/) |
| EX28 | Dracula 午夜糖 · 多色 | 深色 | 终端账簿 | [Dracula](https://draculatheme.com/contribute) |
| EX29 | Catppuccin 摩卡 · 多色 | 深色 | 霞鹜文楷 | [Catppuccin](https://github.com/catppuccin/catppuccin) |
| EX30 | Solarized 琥珀海 · 多色 | 深色 | 思源宋体 | [Solarized](https://ethanschoonover.com/solarized/) |

## 实现与验证

- 配色定义：scripts/ex-collection-source.json；生成：node scripts/build-ex-collection.cjs。
- 生成运行数据与样式：dist/ex-collection.js、dist/ex-collection.css；选择面板：dist/appearance.js、dist/ex-gallery.css。
- 每套具有独立页面底色、两种面板色、控件底色、预算卡底色及八类图表色；字体复用已有内置与系统组合。
- 原始参考色保留在 JSON，文字和图表用色由生成器调整到可读的近似颜色。正文、辅助文字、链接、主按钮、预算卡文字和热力格数字检测最低 4.5:1；数据图形对页面与图表背景检测最低 3:1。对比度报告：output/ex-contrast-report.json。
- 首屏初始化识别全部 EX 偏好；无效偏好与不可用存储回退原始默认。经典方案仍独立保留。
- 浏览器验证 30 套切换、筛选、随机选择、刷新恢复与默认恢复；390px 手机尺寸检查页面、对话框和预览卡片无横向溢出。
