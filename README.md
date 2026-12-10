# 明账 · Transpocket

基于日历的本地记账软件。记录每日开销、管理收支和预算，支持 USD／CNY 原币统计及手动汇率折算。

## GitHub Pages

网站地址：https://owan-lin.github.io/Financezerone/

在仓库 Settings → Pages 中将 Source 设为 GitHub Actions。推送 main 分支的 dist/ 或部署工作流变更后，自动发布 dist/ 静态文件，无需构建或后台服务。

从本地版迁移时，先导出 JSON 备份，再在网页版导入。不同网址、浏览器和设备的账本独立保存，GitHub Pages 不提供云同步。旧版日迹 JSON 备份仍可导入；为兼容本地已有数据，localStorage 键沿用 dayledger-*。

## 启动

Windows 可双击 `打开明账.cmd`：已有服务时直接打开；未启动时通过 Windows 管理服务独立启动后台守护进程，确认页面响应后打开浏览器。服务子进程退出后约 2 秒重试，一分钟内最多启动 5 次，避免端口冲突时不断重启。运行与退出日志保存在 `output/finance-service.log`。电脑重启或注销后需再次运行入口。

安装 Node.js 20 或更新版本，在项目目录执行：

```sh
npm start
```

打开 http://localhost:4173 。无需安装第三方依赖，无构建步骤，`dist/` 就是可编辑的网页源文件。

## 功能

- 日历收支、每日开销预设、完整记账与快捷收入／支出录入。
- 条目详情侧栏、编辑、删除、撤销，明细搜索与类型／币种筛选。
- 每笔交易独立币种；统计支持原币和统一手动汇率折算。
- 月预算、进度圆环、分类占比、热力格及每日支出／收入／收支图。
- 多套配色、本地字体、响应式布局与过渡动画。
- JSON 账本导入导出、同源浏览器标签页同步。

数据保存在当前浏览器当前网址的 localStorage，不上传服务器。清除浏览器数据会删除账本，请定期导出。当前 JSON 备份包含记录和预设，不包含预算、汇率及界面偏好。

## 可选工作台

复制 `hub/apps.example.json` 为 `hub/apps.json`，填写外部 UWMaster 路径和 Python 路径后，运行 `npm run hub`，打开 http://127.0.0.1:4180 。Windows 也可双击 `打开个人工作台.cmd`。

UWMaster 本身不包含在仓库中，单独运行记账不需要它。本机配置和日志不入库。

## 文档

[项目说明、架构、版本记录与更新日志](PROJECT.md)



检查：`npm run check`；工作台逻辑验证：`node hub/tests.cjs`。

字体许可随字体保留；工作台素材来源见 [hub/SOURCES.md](hub/SOURCES.md)。
