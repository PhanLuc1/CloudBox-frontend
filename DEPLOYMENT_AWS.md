# Deploy Frontend lên AWS

## 🎯 3 Options để Deploy Frontend

### ✅ Option 1: AWS S3 + CloudFront (RECOMMENDED - Fastest, Cheapest)

**Ưu điểm:**
- ✅ Rất rẻ (~$1-3/tháng)
- ✅ CDN toàn cầu
- ✅ HTTPS miễn phí
- ✅ Tốc độ cực nhanh

**Chi phí:** ~$0.50-3/tháng

---

### ✅ Option 2: AWS Amplify (EASIEST)

**Ưu điểm:**
- ✅ Dễ nhất, CI/CD tự động
- ✅ Connect GitHub và auto deploy
- ✅ HTTPS, domain, monitoring tất cả có sẵn

**Chi phí:** FREE cho 1000 build minutes/tháng

---

### ✅ Option 3: Vercel/Netlify (SUPER EASY - FREE)

**Ưu điểm:**
- ✅ Hoàn toàn FREE
- ✅ 1 click deploy
- ✅ Auto CI/CD

---

## 📖 Detailed Guides

## OPTION 1: S3 + CloudFront (RECOMMEND cho Production)

### Bước 1: Build Frontend

```bash
# Trong folder cloudbox-frontend
npm install
npm run build
# Output: folder dist/
```

### Bước 2: Tạo S3 Bucket

```bash
# Tạo bucket
aws s3 mb s3://cloudbox-frontend-YOUR-NAME --region us-east-1

# Enable static website hosting
aws s3 website s3://cloudbox-frontend-YOUR-NAME \
  --index-document index.html \
  --error-document index.html
```

**Hoặc dùng AWS Console:**
1. Vào https://s3.console.aws.amazon.com
2. Create bucket
3. Tên: `cloudbox-frontend-YOUR-NAME`
4. Region: us-east-1
5. Bỏ check "Block all public access"
6. Create bucket

### Bước 3: Config Bucket Policy

```bash
# Tạo file policy.json
cat > policy.json << 'EOF'
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::cloudbox-frontend-YOUR-NAME/*"
    }
  ]
}
EOF

# Apply policy
aws s3api put-bucket-policy \
  --bucket cloudbox-frontend-YOUR-NAME \
  --policy file://policy.json
```

### Bước 4: Upload Build Files

```bash
cd dist
aws s3 sync . s3://cloudbox-frontend-YOUR-NAME --delete

# Với cache headers
aws s3 sync . s3://cloudbox-frontend-YOUR-NAME --delete \
  --cache-control "public, max-age=31536000" \
  --exclude "index.html" \
  --exclude "*.json"

aws s3 cp index.html s3://cloudbox-frontend-YOUR-NAME/index.html \
  --cache-control "no-cache"
```

### Bước 5: Setup CloudFront (CDN)

**Qua AWS Console:**
1. Vào https://console.aws.amazon.com/cloudfront
2. Create distribution
3. Origin domain: Chọn S3 bucket của bạn
4. Origin access: Public
5. Viewer protocol policy: Redirect HTTP to HTTPS
6. Default root object: `index.html`
7. Error pages:
   - Error code: 403
   - Response: /index.html
   - Status code: 200
   - (Repeat for 404)
8. Create distribution

### Bước 6: Update API URL

Sau khi có CloudFront URL hoặc custom domain, update API URL trong backend CORS:

```python
# Backend: app/main.py
allow_origins=[
    "https://YOUR-CLOUDFRONT-ID.cloudfront.net",
    "https://your-domain.com"
]
```

### Bước 7: Test

Truy cập CloudFront URL: `https://YOUR-ID.cloudfront.net`

---

## OPTION 2: AWS Amplify (Auto CI/CD)

### Bước 1: Push Code lên GitHub

```bash
cd cloudbox-frontend
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/cloudbox-frontend.git
git push -u origin main
```

### Bước 2: Setup Amplify

1. Vào https://console.aws.amazon.com/amplify
2. "Host web app"
3. Connect GitHub
4. Chọn repository: cloudbox-frontend
5. Branch: main
6. Build settings (tự động detect Vite):
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: dist
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
7. Environment variables:
   - `VITE_API_URL`: URL backend của bạn
8. Save and deploy

### Bước 3: Done!

Amplify sẽ tự động:
- Build và deploy
- Setup HTTPS
- Tạo domain (xxx.amplifyapp.com)
- Auto deploy khi push code mới

---

## OPTION 3: Vercel/Netlify (SUPER EASY)

### Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd cloudbox-frontend
vercel

# Follow prompts, done!
```

### Netlify:

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
cd cloudbox-frontend
netlify deploy --prod

# Hoặc drag & drop folder dist/ vào https://app.netlify.com/drop
```

---

## 🔧 Environment Variables

Nhớ set environment variables:

```bash
# .env.production
VITE_API_URL=https://your-backend-api.com/v1
```

Với Amplify/Vercel/Netlify: Set trong dashboard UI

---

## 🔄 Update Code

### S3 + CloudFront:
```bash
npm run build
aws s3 sync dist/ s3://cloudbox-frontend-YOUR-NAME --delete
aws cloudfront create-invalidation \
  --distribution-id YOUR-CLOUDFRONT-ID \
  --paths "/*"
```

### Amplify/Vercel/Netlify:
```bash
git add .
git commit -m "Update"
git push
# Auto deploy!
```

---

## 💰 Cost Comparison

| Option | Chi phí/tháng | Độ khó | Features |
|--------|---------------|--------|----------|
| S3 + CloudFront | $0.50-3 | ⭐⭐ | CDN, HTTPS, Fast |
| Amplify | FREE* | ⭐ | CI/CD, HTTPS, Domain |
| Vercel/Netlify | FREE | ⭐ | CI/CD, HTTPS, Domain |

*Amplify: FREE 1000 build minutes, 15GB bandwidth/tháng

---

## 🎯 Recommendation

**Cho bạn:**
1. **Test/Development**: Vercel/Netlify (FREE, 1 click)
2. **Production nhỏ**: Amplify (FREE, auto CI/CD)
3. **Production lớn**: S3 + CloudFront (Rẻ, scalable)

---

## 🆘 Troubleshooting

### CORS Error
Backend chưa allow frontend domain:
```python
# app/main.py
allow_origins=["https://your-frontend-url.com"]
```

### 404 Error khi refresh
S3/CloudFront chưa config SPA routing:
- S3: Set error document = index.html
- CloudFront: Add custom error response

### Build Failed
Check node version: `node --version` (cần >= 18)
```bash
npm install
npm run build
```

---

## ✨ Bonus: Custom Domain

### Với CloudFront:
1. Mua domain (Route 53 hoặc GoDaddy, etc)
2. Request SSL certificate (ACM)
3. Add CNAME record: `www -> CloudFront URL`
4. Add alternate domain trong CloudFront

### Với Amplify/Vercel/Netlify:
1. Trong dashboard, add custom domain
2. Update DNS records
3. Done! HTTPS tự động

---

**Chúc bạn deploy thành công! 🚀**

Bất kỳ câu hỏi nào, cứ hỏi tôi!
