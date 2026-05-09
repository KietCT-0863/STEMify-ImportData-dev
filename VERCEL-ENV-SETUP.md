# Hướng dẫn setup Environment Variables trên Vercel

## ❌ Lỗi hiện tại:
```
Error: ❌ Missing required environment variable: NEXT_PUBLIC_IDENTITY_SERVER_URL
```

## ✅ Giải pháp:

### Bước 1: Truy cập Vercel Dashboard
1. Vào: https://vercel.com/dashboard
2. Chọn project của bạn
3. Click **Settings** (góc trên)
4. Click **Environment Variables** (menu bên trái)

### Bước 2: Thêm các biến môi trường

Click **Add New** và thêm từng biến sau:

#### 1. NEXT_PUBLIC_IDENTITY_SERVER_URL
- **Key:** `NEXT_PUBLIC_IDENTITY_SERVER_URL`
- **Value:** `https://api.stemify.site`
- **Environment:** Production, Preview, Development (chọn cả 3)

#### 2. NEXT_PUBLIC_API_URL
- **Key:** `NEXT_PUBLIC_API_URL`
- **Value:** `https://api.stemify.site`
- **Environment:** Production, Preview, Development

#### 3. NEXT_PUBLIC_CLIENT_ID
- **Key:** `NEXT_PUBLIC_CLIENT_ID`
- **Value:** `stemify-web-client`
- **Environment:** Production, Preview, Development

#### 4. NEXT_PUBLIC_SCOPES
- **Key:** `NEXT_PUBLIC_SCOPES`
- **Value:** `openid profile email offline_access roles`
- **Environment:** Production, Preview, Development

#### 5. NEXTAUTH_SECRET (QUAN TRỌNG!)
- **Key:** `NEXTAUTH_SECRET`
- **Value:** Generate secret mới (xem bên dưới)
- **Environment:** Production, Preview, Development

#### 6. AUTH_SECRET (QUAN TRỌNG!)
- **Key:** `AUTH_SECRET`
- **Value:** Dùng cùng giá trị với NEXTAUTH_SECRET
- **Environment:** Production, Preview, Development

### Bước 3: Generate Secret mới

**KHÔNG dùng secret cũ đã bị lộ!**

Chạy lệnh này để tạo secret mới:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Hoặc dùng online: https://generate-secret.vercel.app/32

Copy kết quả và paste vào `NEXTAUTH_SECRET` và `AUTH_SECRET`.

### Bước 4: Redeploy

1. Vào tab **Deployments**
2. Click vào deployment mới nhất
3. Click nút **⋯** (3 chấm)
4. Click **Redeploy**
5. Đợi build hoàn thành (2-3 phút)

### Bước 5: Kiểm tra

Sau khi deploy thành công:
1. Truy cập URL Vercel của bạn: `https://your-app.vercel.app`
2. Click "Sign In with STEMify"
3. Nếu gặp lỗi `invalid_client`, xem bước tiếp theo

---

## 🔧 Bước 6: Cập nhật Backend (Nếu cần)

Sau khi có URL Vercel, bạn cần thêm vào Backend:

### Cách 1: Sửa code Backend
File: `STEMify-Backend-dev/src/Services/Identity/Identity.Domain/Constants/SeedDataConstants.cs`

Thêm URL Vercel của bạn:
```csharp
RedirectUris: new[] { 
    // ... các URL khác
    "https://your-app.vercel.app/api/auth/callback/oidc",  // ← THÊM DÒNG NÀY
},
PostLogoutRedirectUris: new[] { 
    // ... các URL khác
    "https://your-app.vercel.app/",  // ← THÊM DÒNG NÀY
}
```

### Cách 2: Chạy SQL (Nhanh hơn)
```sql
-- PostgreSQL
UPDATE "OpenIddictApplications"
SET "RedirectUris" = "RedirectUris"::jsonb || '["https://your-app.vercel.app/api/auth/callback/oidc"]'::jsonb
WHERE "ClientId" = 'stemify-web-client';

UPDATE "OpenIddictApplications"
SET "PostLogoutRedirectUris" = "PostLogoutRedirectUris"::jsonb || '["https://your-app.vercel.app/"]'::jsonb
WHERE "ClientId" = 'stemify-web-client';
```

Thay `your-app.vercel.app` bằng URL thực tế của bạn!

---

## 📋 Checklist

- [ ] Đã thêm `NEXT_PUBLIC_IDENTITY_SERVER_URL`
- [ ] Đã thêm `NEXT_PUBLIC_API_URL`
- [ ] Đã thêm `NEXT_PUBLIC_CLIENT_ID`
- [ ] Đã thêm `NEXT_PUBLIC_SCOPES`
- [ ] Đã generate và thêm `NEXTAUTH_SECRET` mới
- [ ] Đã thêm `AUTH_SECRET` (cùng giá trị với NEXTAUTH_SECRET)
- [ ] Đã redeploy trên Vercel
- [ ] Đã thêm Vercel URL vào Backend
- [ ] Đã test login thành công

---

## ⚠️ Lưu ý quan trọng

1. **KHÔNG dùng secret cũ** (`5a3e4cce40c689b260168e20bd207a25`) - đã bị lộ!
2. **NEXTAUTH_URL** không cần set - Vercel tự động!
3. **Secrets phải giống nhau** - NEXTAUTH_SECRET = AUTH_SECRET
4. **Chọn đúng Environment** - Production, Preview, Development

---

## 🆘 Troubleshooting

### Lỗi: "Missing required environment variable"
→ Chưa thêm biến môi trường trên Vercel. Xem Bước 2.

### Lỗi: "invalid_client"
→ Chưa thêm Vercel URL vào Backend. Xem Bước 6.

### Lỗi: "NEXTAUTH_URL not set"
→ Không cần set! Vercel tự động. Nếu vẫn lỗi, thử thêm thủ công.

### Build thành công nhưng login không được
→ Kiểm tra Backend đã có Vercel URL chưa.

---

## 📞 Cần hỗ trợ?

Nếu vẫn gặp lỗi, cung cấp:
1. URL Vercel của bạn
2. Error message đầy đủ
3. Screenshot Environment Variables trên Vercel
