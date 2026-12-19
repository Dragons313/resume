# 免费部署指南：Cloudflare Pages + `is-a.dev`

本目录（`resume-site/`）是完全独立的纯静态个人简历网站，不含手机号、私人投递记录或原始 PDF，可以直接推送到公开 GitHub 仓库并免费上线。

---

## 第 1 步：推送到 GitHub 公开仓库（PowerShell 5.1）

1. 在 GitHub 上新建一个**公开（Public）**仓库，例如 `yutao-resume`（不要勾选 `Add a README file`）。
2. 在本目录打开 PowerShell，关联并推送（把 `<你的GitHub用户名>` 和仓库名替换成真实值）：

```powershell
Set-Location -LiteralPath 'd:\wanyi\图片\简历\resume-site'
git remote add origin https://github.com/<你的GitHub用户名>/yutao-resume.git
git push -u origin main
```

> 安全提醒：只推送 `resume-site/` 目录。切勿把上级目录里的 `投递记录_*.md`、`BOSS定制招呼语.md` 或原始 PDF 放进来。

---

## 第 2 步：接入 Cloudflare Pages（免费服务器替代方案）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)（免费注册即可，无需绑卡）。
2. 进入左侧 **Workers & Pages** → **Create** → 选择 **Pages** → **Connect to Git**。
3. 授权 GitHub 并选择刚才推送的 `yutao-resume` 仓库。
4. 构建配置填写如下：
   - **Framework preset**：`None`
   - **Build command**：留空
   - **Build output directory**：`/`（或者留空，代表仓库根目录）
5. 点击 **Save and Deploy**。等待约 30 秒，即可获得一个默认域名，例如：
   `https://yutao-resume.pages.dev`

以后只要修改本地文件并执行 `git commit`、`git push`，Cloudflare Pages 会自动重新部署。

---

## 第 3 步：申请免费域名 `yourname.is-a.dev`

> 申请前请确认第 2 步的 `*.pages.dev` 已经部署成功并可访问，`is-a.dev` 审核时会检查站点是否真实上线。

1. Fork 官方仓库：[is-a-dev/register](https://github.com/is-a-dev/register)。
2. 在你的 Fork 仓库中，进入 `domains/` 目录，新建文件 `<你想要的前缀>.json`（例如 `domains/yutao.json`，仅使用小写字母、数字和短横线）。
3. 参考本目录下的 `deploy/is-a-dev-subdomain.example.json` 填写内容：

```json
{
  "owner": {
    "username": "你的GitHub用户名"
  },
  "records": {
    "CNAME": "yutao-resume.pages.dev"
  }
}
```

> 注意：`CNAME` 的值只填域名本身，**不要**带 `https://` 或末尾 `/`。

4. 向 `is-a-dev/register` 的 `main` 分支提交 Pull Request（PR），标题写 `Register yutao.is-a.dev`，并在描述里简短说明这是你的个人开发者简历/作品集网站。
5. 等待自动化检查通过及维护者审核合并（通常 1–2 天）。

---

## 第 4 步：在 Cloudflare Pages 绑定自定义域名

1. PR 合并后，回到 Cloudflare Dashboard → **Workers & Pages** → 你的项目 → **Custom domains** → **Set up a custom domain**，输入 `yutao.is-a.dev`。
2. **特别说明**：由于 `is-a.dev` 已加入 **Public Suffix List（PSL）**，部分情况下 Cloudflare 面板直接添加自定义域名可能会提示限制。若遇到限制，请按官方文档指引处理：
   - 打开 [is-a.dev 官方 Cloudflare Pages 文档](https://docs.is-a.dev/guides/cloudflare-pages/)；
   - 使用文档提供的绑定工具，或创建仅含 `Pages: Edit` 权限的 Cloudflare API Token 调用接口完成自定义域名绑定；
   - 绑定生效后，Cloudflare 会自动签发免费 HTTPS 证书。

---

## 第 5 步：不同岗位投递链接对照

网站已合并为**一份通用全量简历与作品集**，顶部四个「求职意向」胶囊可点击弹出专属岗位匹配速览弹窗。上线后（以 `https://yutao.is-a.dev` 为例）可携带参数投递，兼容 `?intent=` 与旧参数 `?role=`：

| 投递岗位 | 直达链接 | 行为说明 |
| :--- | :--- | :--- |
| AI 应用开发实习 | `https://yutao.is-a.dev/?intent=ai` | 顶部提示条 + 一键呼出 AI 方向匹配速览弹窗 |
| 后端开发 / C++ 实习 | `https://yutao.is-a.dev/?intent=backend` | 顶部提示条 + 一键呼出后端与 C++ 匹配速览弹窗 |
| 测试开发实习 | `https://yutao.is-a.dev/?intent=qa` | 顶部提示条 + 一键呼出测开方向匹配速览弹窗 |
| 游戏策划 / 原型 | `https://yutao.is-a.dev/?intent=game` | 顶部提示条 + 一键呼出游戏方向匹配速览弹窗 |

页面右上角支持一键切换浅色/深色主题与「打印 PDF」按钮，在浏览器打印面板中选择 **另存为 PDF**（A4、取消页眉页脚）即可生成干净的离线简历。
