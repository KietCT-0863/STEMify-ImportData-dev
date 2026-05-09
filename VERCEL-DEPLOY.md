# Deploy STEMify Import Tool lên Vercel

## Bước 1: Chuẩn bị code

### 1.1. Push code lên GitHub
```bash
cd STEMify-ImportData-dev/stemify-import-tool
git init
git add .
git commit -m "Initial commit: STEMify Import Tool"
git remote add origin https://github.com/your-username/stemify-import-tool.git
git push -u origin main
```

**LƯU Ý:** File `.gitignore` đã được cấu hình để:
- ✅ KHÔNG push `server.js` (chỉ dùng cho localhost)
- ✅ KHÔNG push `certificates/` (chỉ dùng cho localhost)
- ✅ KHÔNG push `.env.local` (chứa config localhost)
- ✅ KHÔNG push `START.bat` (chỉ dùng cho Windows)

---

## Bước 2: Deploy lên Vercel

### 2.1. Tạo project trên Vercel
1. Truy cập: https://vercel.com
2. Click "Add New" → "Project"
3. Import repository từ GitHub
4. Chọn repo: `stemify-import-tool`

### 2.2. Cấu hình Environment Variables
Trong phần "Environment Variables", thêm:

```
NEXT_PUBLIC_IDENTITY_SERVER_URL=https://api.stemify.site
NEXT_PUBLIC_API_URL=https://api.stemify.site
NEXT_PUBLIC_CLIENT_ID=stemify-web-client
NEXT_PUBLIC_SCOPES=openid profile email offline_access roles
NEXTAUTH_SECRET=5a3e4cce40c689b260168e20bd207a25
AUTH_SECRET=5a3e4cce40c689b260168e20bd207a25
```

**QUAN TRỌNG:** `NEXTAUTH_URL` sẽ tự động được set bởi Vercel!

### 2.3. Deploy
1. Click "Deploy"
2. Đợi build hoàn thành (2-3 phút)
3. Vercel sẽ cung cấp URL: `https://your-app-name.vercel.app`

---

## Bước 3: Cập nhật Backend

Sau khi deploy, bạn cần thêm Vercel URL vào Backend:

### Cách 1: Sửa code Backend
File: `STEMify-Backend-dev/src/Services/Identity/Identity.Domain/Constants/SeedDataConstants.cs`

Thêm Vercel URL vào `stemify-web-client`:
```csharp
RedirectUris: new[] { 
    "https://ste-mify-frontend-dev.vercel.app/api/auth/callback/oidc",
    "https://localhost:3000/api/auth/callback/oidc",
    "http://localhost:3000/api/auth/callback/oidc",
    "https://your-app-name.vercel.app/api/auth/callback/oidc",  // ← THÊM DÒNG NÀY
    "https://robotsteam.com.vn/api/auth/callback/oidc",
    "https://www.robotsteam.com.vn/api/auth/callback/oidc",
    "https://stemify.site/api/auth/callback/oidc"
},
PostLogoutRedirectUris: new[] { 
    "https://ste-mify-frontend-dev.vercel.app/",
    "https://localhost:3000/",
    "http://localhost:3000/",
    "https://your-app-name.vercel.app/",  // ← THÊM DÒNG NÀY
    "https://robotsteam.com.vn/",
    "https://www.robotsteam.com.vn/",
    "https://stemify.site/"
}
```

Sau đó deploy lại Backend.

### Cách 2: Chạy SQL trực tiếp (Nhanh hơn)
```sql
-- PostgreSQL
UPDATE "OpenIddictApplications"
SET "RedirectUris" = "RedirectUris"::jsonb || '["https://your-app-name.vercel.app/api/auth/callback/oidc"]'::jsonb
WHERE "ClientId" = 'stemify-web-client';

UPDATE "OpenIddictApplications"
SET "PostLogoutRedirectUris" = "PostLogoutRedirectUris"::jsonb || '["https://your-app-name.vercel.app/"]'::jsonb
WHERE "ClientId" = 'stemify-web-client';
```

---

## Bước 4: Test

1. Truy cập: `https://your-app-name.vercel.app`
2. Click "Sign In with STEMify"
3. Login thành công! ✅

---

## So sánh Localhost vs Vercel

| Feature | Localhost | Vercel |
|---------|-----------|--------|
| HTTPS | ⚠️ Self-signed certificate | ✅ Let's Encrypt (trusted) |
| URL | https://localhost:3000 | https://your-app.vercel.app |
| Browser Warning | ⚠️ Có cảnh báo | ✅ Không có cảnh báo |
| Custom Server | ✅ Cần `server.js` | ❌ Không cần |
| Certificates | ✅ Cần tự tạo | ❌ Vercel tự động |
| Deploy | ❌ Chỉ local | ✅ Public URL |

---

## Lưu ý quan trọng

### Files KHÔNG được push lên Git:
- ❌ `server.js` - Chỉ dùng cho localhost
- ❌ `certificates/` - Chỉ dùng cho localhost
- ❌ `.env.local` - Chứa config localhost
- ❌ `START.bat` - Chỉ dùng cho Windows
- ❌ `node_modules/` - Dependencies

### Files CẦN push lên Git:
- ✅ `src/` - Source code
- ✅ `public/` - Static files
- ✅ `package.json` - Dependencies
- ✅ `next.config.js` - Next.js config
- ✅ `tailwind.config.ts` - Tailwind config
- ✅ `tsconfig.json` - TypeScript config
- ✅ `.gitignore` - Git ignore rules
- ✅ `.env.production.example` - Example env vars

---

## Troubleshooting

### Lỗi: "invalid_client"
→ Chưa thêm Vercel URL vào Backend. Xem Bước 3.

### Lỗi: "NEXTAUTH_URL not set"
→ Thêm `NEXTAUTH_URL` vào Environment Variables trên Vercel.

### Lỗi: Build failed
→ Kiểm tra `package.json` có đúng dependencies không.

---

## Kết luận

✅ Vercel tự động xử lý HTTPS
✅ Không cần custom server
✅ Không cần tự tạo certificates
✅ Deploy đơn giản, nhanh chóng

**Localhost HTTPS chỉ dùng cho development!**
**Production nên dùng Vercel hoặc hosting có HTTPS sẵn.**
