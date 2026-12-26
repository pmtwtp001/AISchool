# 提示词示范图（勿提交 GitHub）

此目录约有 **1088** 张 `example-*.webp`，仅供本机预览与 Netlify 静态资源使用，**不要** `git add` / push 到 GitHub（已在仓库根目录 `.gitignore` 忽略）。

## 本机如何取得图片

1. 若你本机已有完整目录（例如从 `jordan-ai-portal` 复制过），放在这里即可，路径需与 `data/prompts.json` 里的 `/prompt-examples/...` 一致。
2. 或在本仓库外执行 `jordan-ai-portal` 的下载脚本后，把生成的 `public/prompt-examples/` 整夹复制到此处：

   ```bash
   cd ../jordan-ai-portal
   npm run download:prompt-images
   ```

3. 没有图片时，提示词页仍可浏览文字，只是示範图会显示不出来。

## 部署（Netlify）

- **Git 建置**：因图片未进仓库，需在发布前用 CI、本机打包脚本等方式把 `public/prompt-examples/` 放进部署产物；或改用 CDN / 外站 URL（见 `src/lib/brand.ts` 的 `mediaUrl`）。
- **手动 zip 部署**（`scripts/package-netlify-source.ps1`）：会包含本机此目录（若存在），适合你先在本机备好图再打包。