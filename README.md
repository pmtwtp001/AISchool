# CS AI 学院｜提示词小卡

學員用 **學號 + 密碼** 登入（不需 Google OAuth）。名單與權限在 **Google 試算表** 管理；「我的資料」等內容存在伺服器 `data/store.json`。

## 本機啟動

```bash
cd jordan-studio
npm install
npm run dev
```

PowerShell 若擋 `npm`，可用：

```bat
cmd /c "npm.cmd run dev"
```

打開 http://localhost:3000/login

本機預設讀 `data/roster.csv`：

| 學號 | 密碼 | 角色 |
|------|------|------|
| cs | admin123 | 管理員 |
| demo | demo123 | 學員（百寶箱關） |

登入後會記住裝置約 30 天，不必每次重打。

## Google 試算表名單

1. 用 Google 試算表新增一張表，第一列標題建議：

   `studentId,pin,name,role,status,home,inspiration,toolbox,vip,profile`

2. 每一行一位學員。`role` 填 `admin` 或 `student`；`status` 填 `active` 或 `disabled`；模組欄填 `yes` / `no`（或 `開` / `關`）。

3. **檔案 → 共用 → 發佈到網路**（或「知道連結者可檢視」），取得 **CSV 匯出網址**，格式類似：

   `https://docs.google.com/spreadsheets/d/試算表ID/export?format=csv`  
   （若加上 `gid=0` 卻讀不到，請先改成不要 gid；只有非第一個工作表才需要正確的 gid。）

4. 在 `.env.local` 設定：

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=請改成隨機長字串
STUDENT_ROSTER_CSV_URL=上面的CSV網址
STUDENT_ROSTER_EDIT_URL=https://docs.google.com/spreadsheets/d/試算表ID/edit
```

5. 重啟 `npm run dev`。後台可點「打開學員試算表」編輯；改完試算表約 1 分鐘內網站會讀到新名單。

`.env.local` **未設定** `STUDENT_ROSTER_CSV_URL` 時，使用本機 `data/roster.csv`。

## 提示词示范图（勿 push GitHub）

`public/prompt-examples/` 约有 1088 张 webp，**已写入 `.gitignore`，请不要提交到 GitHub**。本机如何准备、部署时要注意什么，见 [`public/prompt-examples/README.md`](public/prompt-examples/README.md)。

## 本機打包

```bat
cd jordan-studio
npm install
npm run build
```

成功後會產生 `.next` 資料夾（給 Netlify 雲端建置用，不必手動上傳）。

## 部署到 Netlify

1. 登入 [Netlify](https://www.netlify.com/) → **Add new site** → **Import an existing project** → 選 GitHub **`pmtwtp001/AISchool`**。
2. 建置設定（有 `netlify.toml` 會自動帶入）：
   - **Build command:** `npm run build`
   - **Base directory:** 留空（repo 根目錄就是專案）
3. **Site configuration → Environment variables** 新增：

| 變數 | 說明 |
|------|------|
| `NEXTAUTH_URL` | 正式網址，例如 `https://你的網站.netlify.app`（部署完用 Netlify 給的網域） |
| `NEXTAUTH_SECRET` | 隨機長字串（與本機可不同） |
| `STUDENT_ROSTER_CSV_URL` | Google 試算表 CSV 網址 |
| `STUDENT_ROSTER_EDIT_URL` | 試算表編輯連結 |

4. **Deploy site**。第一次完成後，把 `NEXTAUTH_URL` 改成實際網址再 **Redeploy** 一次（登入 cookie 才正確）。

**注意：** Netlify 上「我的資料」寫入 `store.json` **可能無法長期保存**（無狀態主機）。學員名單以 Google 試算表為準沒問題；若正式上線要穩定存 profile，之後需改雲端資料庫或 Netlify Blobs。