# Jordan AI 學院｜提示詞小卡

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
| jordan | admin123 | 管理員 |
| demo | demo123 | 學員（百寶箱關） |

登入後會記住裝置約 30 天，不必每次重打。

## Google 試算表名單

1. 用 Google 試算表新增一張表，第一列標題建議：

   `studentId,pin,name,role,status,home,inspiration,toolbox,profile`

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