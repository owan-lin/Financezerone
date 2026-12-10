# 中文字体调研与应用

日期：2026-10-12。适用：日迹的中文外观精选；全部原有配色和字体方案保留。

这次的目标是让中文本身体现不同气质，同时照顾账本的小字号、密集数字和跨设备显示。字体来源取自作者仓库、Google Fonts 官方仓库；下载原始字库留在 `output/chinese-font-sources/`，网页使用 WOFF2 字体，无需安装系统字体。

| 方案 | 中文标题 | 中文正文 | 数字 | 设计取舍 |
| --- | --- | --- | --- | --- |
| 霞鹜文楷 | 霞鹜文楷 GB 屏幕版 | 同标题 | Albert Sans | 屏幕版笔画厚实，楷书有手记感，适合日常阅读 |
| 思源宋体 | Noto Serif SC 600 | Noto Serif SC | Albert Sans | 宋体笔画对比和字重层次，金额保留无衬线字形 |
| 小薇书宋 | 站酷小薇 | 站酷小薇 | Fraunces | 更有性格的宋体，配合柔和衬线数字 |
| 黄油方糖 | 站酷庆科黄油 | 站酷庆科黄油 | Space Grotesk | 方圆结合的紧凑中文字形，突出几何感 |
| 快乐手账 | 站酷快乐 | 现有思源黑体 | Albert Sans | 饱满俏皮字形只用于大标题，密集正文保持稳定 |
| 墨迹题签 | Ma Shan Zheng | 霞鹜文楷 GB 屏幕版 | Albert Sans | 毛笔题签与温厚文楷搭配，避免小字号大量毛笔字影响阅读 |

主标题、每日日期标题和表单标题使用独立的标题字体变量；标签、按钮、表格与辅助文字仍遵循原有排版。静态字体保留真实字重，避免浏览器强行合成粗体。罕见字缺失时由内置思源黑体补足。

## 来源

- 霞鹜文楷 GB 屏幕版：[作者说明](https://github.com/lxgw/LxgwWenKai-Screen)、[发布文件](https://github.com/lxgw/LxgwWenKai-Screen/releases)。作者说明屏幕版以更厚的字重为基准，针对屏幕阅读调整。
- 思源宋体：[Noto CJK 官方说明](https://github.com/notofonts/noto-cjk/blob/main/Serif/README.md)、[Google Fonts 字库](https://github.com/google/fonts/tree/main/ofl/notoserifsc)。
- 站酷小薇：[Google Fonts 字库](https://github.com/google/fonts/tree/main/ofl/zcoolxiaowei)。
- 站酷庆科黄油：[Google Fonts 字库](https://github.com/google/fonts/tree/main/ofl/zcoolqingkehuangyou)。
- 站酷快乐：[上游仓库](https://github.com/googlefonts/zcool-kuaile)、[Google Fonts 字库](https://github.com/google/fonts/tree/main/ofl/zcoolkuaile)。
- Ma Shan Zheng：[Google Fonts 字库](https://github.com/google/fonts/tree/main/ofl/mashanzheng)。

## 网页加载

每套中文字体分为完整字库和比较卡片的小型预览子集。卡片预览只保留固定文案所需字形，打开面板不会触发六套完整字库下载；选中后才按页面实际文字使用完整字库。字体和随附许可均在 `dist/fonts/chinese/`，不依赖外部字体 CDN。

处理脚本：`scripts/prepare-chinese-fonts.py`。临时构建工具安装在 `output/font-build-tools/`，不引入网页运行依赖。原始字体哈希、文件体积和预览缺字检查保存在 `output/chinese-font-sources/build-report.json`，下载地址在同目录 `sources.json`。
