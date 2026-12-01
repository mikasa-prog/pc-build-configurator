# 装机配置器 · 静态站点（发布版）

纯前端页面，双击 `index.html` 就能用；放到 GitHub Pages 上则是公开链接，手机也能开。

- 本地预览：在**本目录**执行 `python -m http.server 8000`，打开 <http://127.0.0.1:8000/>（也可以直接双击 index.html）
- 上传时**整个目录都要传**，`data/`、`prices/`、`rules/` 三个子目录一个都不能少，缺了页面就没数据。

## 目录里有什么

| 文件 | 作用 |
|---|---|
| `index.html` | 页面结构 |
| `app.js` | 全部逻辑：预算档 / 内存方案 / 选型 / 合计 |
| `style.css` | 样式 |
| `parts.js` | 占比、缓冲、四个预算档、三种内存方案 |
| `data/catalog.js` | 型号库（30 条规格） |
| `prices/prices.js` | 价格表 |
| `rules/compatibility.js` | 兼容性规则 |
| `README.md` | 本文件 |
| `.nojekyll` | 让 GitHub 别用 Jekyll 处理，按静态文件直出 |

> 数据文件在发布版里统一用 `.js` 扩展名，内容是 `window.X = 数据`。项目源目录里它们的扩展名是 `.json`，只是为了避免静态托管服务器按 MIME 类型拦住 `.json` 脚本才换的，内容一字不差。

---

## 三步上线（GitHub Pages）

### 第 1 步：建仓库并上传这个目录

1. 打开 <https://github.com>，登录后点右上角 **＋ → New repository**。
2. 仓库名随便起（例如 `pc-build-config`），**选 Public**（免费账号的 Pages 只支持公开仓库），不要勾 README / .gitignore。
3. 进入新仓库，点 **uploading an existing file**，把**本目录里的全部文件和三个子目录**拖进去（可以把 `dist` 文件夹里的内容直接拖，注意别多套一层 `dist/`）。
4. 提交（Commit changes）。

> 会用 git 的话：`git init` → `git add .` → `git commit -m "init"` → `git remote add origin <仓库地址>` → `git push -u origin main`。

### 第 2 步：开启 Pages

1. 仓库页 → **Settings**（顶部标签）→ 左侧 **Pages**。
2. **Build and deployment → Source** 选 **Deploy from a branch**。
3. **Branch** 选 **main**，目录选 **/ (root)**，点 **Save**。

### 第 3 步：等一分钟，拿链接

1. 回到 **Settings → Pages** 顶部，等 1 分钟左右，出现 **Your site is live at …**。
2. 链接形如：`https://<你的用户名>.github.io/<仓库名>/`
3. 打开链接，看到「装机配置器」和四个预算档按钮就成功了。

---

## 这些必须你自己做（我不代劳）

| 事项 | 说明 |
|---|---|
| 注册 / 登录 GitHub | 需要你的账号；没有就先注册（要邮箱验证） |
| 创建仓库、点授权 | 仓库归属、公开/私有由你决定，得登录后操作 |
| 上传文件 | 网页拖拽或本机 `git push`，都要你的账号权限 |
| 开启 GitHub Pages | Settings 里的操作只有仓库所有者能做 |
| 可能的二次验证 | 登录时的邮箱/手机验证码、2FA，都只能你来 |

## 注意事项

- **仓库要 Public**：免费账号的 Pages 不支持私有仓库（私有要 Pro）。
- **别改目录结构**：`index.html` 用相对路径引 `parts.js`、`prices/prices.js`、`data/catalog.js`、`rules/compatibility.js`，子目录必须原样保留。
- **改价格**：在项目里改 `prices/prices.json`，重新复制成 `prices/prices.js` 上传，Pages 一分钟左右自动更新。
- **链接是公开的**：任何人拿到链接都能打开，价格表也在页面源码里，别放敏感信息。
- 上传后如果 404：先确认 `index.html` 在仓库**根目录**（不是 `dist/` 子目录），再确认 Pages 的 Branch 是 main、目录是 `/ (root)`。

---

## 本地自检记录（2026-11-27）

在干净目录 `dist/` 里起本地 http 服务验证：

- 首页与全部资源 `200`：`index.html`、`app.js`、`style.css`、`parts.js`、`data/catalog.js`、`prices/prices.js`、`rules/compatibility.js`、`README.md`
- 数据文件 MIME 均为 `text/javascript`，页面逻辑在发布版上复跑：默认 6000 档（不含显卡、用核显）、内存默认 2×16G（¥1,059 参考价）、切 1×16G 正确显示「未核价」且不计入合计
- 结论：干净目录可直接部署，无缺文件、无报错
