# Netlify 部署（不用 GitHub）

这个学院网站有 **登入、API**，不能像纯静态网页那样只拖一个文件夹到 [Netlify Drop](https://app.netlify.com/drop)。  
正确做法：在你电脑用 **Netlify CLI 上传**（第一次登录后，以后双击脚本即可）。

## 一、打包（可选）

在项目文件夹执行：

```powershell
powershell -ExecutionPolicy Bypass -File scripts\package-netlify-source.ps1
```

会生成：`dist\CSAI-Netlify-deploy.zip`（不含 `node_modules`、不含你的 `.env.local`）。

解压到任意目录后，在下面步骤里于**该目录**打开终端。

## 二、环境变量

复制 `.env.example` 为 `.env.local`，填好：

```env
NEXTAUTH_URL=https://你的站点.netlify.app
NEXTAUTH_SECRET=一串随机长密码
STUDENT_ROSTER_CSV_URL=试算表CSV网址
STUDENT_ROSTER_EDIT_URL=试算表编辑连结
```

第一次部署时 `NEXTAUTH_URL` 可先填 `https://placeholder.netlify.app`，拿到正式网址后改 `.env.local` 再部署一次。

## 三、第一次上线（只需做一次）

1. 安装依赖：`npm install`
2. 登录 Netlify（会打开浏览器）：

```bat
npx netlify-cli login
```

3. 部署并创建站点（会得到 `https://xxxx.netlify.app`）：

```bat
deploy-netlify.bat
```

或手动：

```bat
npx netlify-cli deploy --build --prod --site-name jordan-ai-academy-你的代号
```

（`site-name` 全小写、勿重复；若已创建过站点，可改成 `netlify link` 后只跑 `deploy-netlify.bat`。）

4. 到 Netlify 控制台 → 你的站点 → **Domain** 复制正式网址，改 `.env.local` 里的 `NEXTAUTH_URL`，再执行一次 `deploy-netlify.bat`。

## 四、以后更新

改完代码后，在同一文件夹双击 **`deploy-netlify.bat`** 即可，不必动 GitHub。

## 五、「我的资料」存档说明

Netlify 无服务器硬盘，学员在「我的资料」存的内容**可能无法长期保留**。  
学员名单以 **Google 试算表** 为准不受影响。