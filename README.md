# 每日认知边界拓展 · 交互阅读站 V2

## 本地预览

双击 `index.html`，已有第 002–008 篇全文与交互组件。不依赖网络库。浏览器若限制 file:// 存储，请用固定本地服务器或发布后使用同一网址；已读、反思笔记和主题存于浏览器，备份可导出并导入。周统计从周一开始，阅读量按实际完成日期记录。

## 发布 GitHub Pages

**注意：普通免费 GitHub Pages 站点及公开仓库中的文章会被任何人访问。阅读进度与独立思考笔记只存本地，不会上传。公开前请检查文章内容是否适合公开。**

方式一：打开 https://github.com/new ，创建独立仓库 `cognition-journal`（建议不要覆盖任何已有项目），将 `index.html`、`articles.json`、`.nojekyll` 上传到仓库根目录，提交至 `main`。Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save。等待页面显示实际访问地址后访问。Windows Edge/Chrome 可把网站安装成应用（若浏览器支持）或创建桌面快捷方式。不要把预期网址当作已发布地址。

方式二：Windows 安装 Git 与 GitHub CLI（gh），使用 `gh auth login` 登录对应账号，并确保 `gh auth status` 成功。解压本包后运行 `Deploy_GitHub.bat`，脚本会要求确认公开发布，创建专用仓库、提交站点并尝试启用 Pages。若仓库已存在脚本停止，不覆盖。失败时按提示手动启用 Pages。脚本尚未对真实 GitHub 账号执行。

## 每日文章自动更新接口

`articles.json` 是文章清单，格式 `{"articles":[{"markdown":"完整文章文本"},...]}`。每日追加一篇时，保留原有文章；检查篇号重复、日期、引用和 JSON 格式后提交。网页每 5 分钟和每次打开自动获取更新；也可以手动同步。日常只改 JSON，不需要重新部署网页代码。已读状态不会随新文章更新而清空。实际自动更新仍需给每日任务授权访问该仓库并修改任务提示词，当前未连接。

## 交互文章协议

文章正文仍可使用轻量 Markdown（仅作为内部数据格式），交互由网页原生 HTML/SVG/JS 渲染。添加以下 fenced JSON 区块即可；禁止执行来自文章的任意 JavaScript/HTML。

````text
```cognition
{"type":"growth","title":"累积优势实验室","initial":100}
```
````

支持类型：`growth`（初始资源、增长率、时间）、`information`（gain、loss）、`weights`（labels、a、b 数值数组）、`simpson`（内置原文三组案例）、`scatter`（可拖动数据点和备选滑块）、`causal`（内置共同原因图）、`music`（原文虚构示意选择，无音频）、`flow`（steps 为 [名称,解释] 数组、loop 可选）、`source`（title、url、description）。每个未来主题只使用适合它的组件；新机制需要新增受控渲染类型，不要强行套用旧案例。

示例：
````text
```cognition
{"type":"flow","title":"过程示意","steps":[["输入","条件"],["反馈","实际结果"]],"loop":true}
```
```cognition
{"type":"source","title":"论文名称","url":"https://doi.org/10.xxxx/example","description":"作者 · 年份 · 期刊"}
```
````

最后一个链接只是结构示例，不是真实文献，不要发布。新文章应保留实际来源和延伸阅读，以及独立思考题。内置文章依据原归档正文；既有参考文献未重新核验，交互为解释性重建，不是原平台组件，也不是实测数据。

## 测试范围

在 Chromium 测试环境中以本地 HTML 内容注入方式验证：七篇文章的交互组件、滑块更新、辛普森分组、读完打卡及笔记重新打开保留（模拟本地存储）、375px 视口无页面级横向溢出。真实浏览器导航在当前沙箱被限制，未测试实际 GitHub Pages 网络发布、跨设备同步或真实存储持久性；部署脚本也未在真实账号上执行。