# CloudBox Frontend

React TypeScript frontend cho CloudBox - Cloud Storage with Social Features

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Axios** - HTTP client
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Query** - Data fetching & caching
- **React Dropzone** - File upload
- **Lucide React** - Icons

## Features

✅ Authentication (Login/Register)
✅ File Upload with drag & drop
✅ File Management (List, Download, Delete)
✅ Folder Management
✅ Friends System (Add, Accept, Remove)
✅ File Sharing with friends
✅ Like & Favorite files
✅ Storage Statistics
✅ Search users
✅ Responsive design

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API

Sửa file `.env`:
```bash
VITE_API_URL=http://localhost:8000/v1
```

### 3. Run Development Server

```bash
npm run dev
```

App sẽ chạy tại: http://localhost:5173

## Project Structure

```
cloudbox-frontend/
├── public/
├── src/
│   ├── api/              # API calls
│   │   ├── auth.ts
│   │   ├── files.ts
│   │   ├── folders.ts
│   │   ├── friends.ts
│   │   └── storage.ts
│   ├── components/       # Reusable components
│   │   ├── layout/
│   │   ├── auth/
│   │   ├── files/
│   │   ├── friends/
│   │   └── ui/
│   ├── pages/           # Page components
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── FilesPage.tsx
│   │   ├── FriendsPage.tsx
│   │   └── SharedPage.tsx
│   ├── hooks/           # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useFiles.ts
│   │   └── useFriends.ts
│   ├── store/           # Zustand stores
│   │   └── authStore.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   ├── utils/           # Utilities
│   │   ├── axios.ts
│   │   └── helpers.ts
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Available Scripts

```bash
# Development
npm run dev              # Start dev server

# Build
npm run build           # Build for production

# Preview
npm run preview         # Preview production build

# Lint
npm run lint            # Run ESLint

# Type check
npm run type-check      # TypeScript type checking
```

## Environment Variables

Create `.env` file:

```bash
# API URL
VITE_API_URL=http://localhost:8000/v1

# For production
# VITE_API_URL=https://your-api-domain.com/v1
```

## Deployment

### Option 1: AWS S3 + CloudFront (Recommended)

```bash
# Build
npm run build

# Deploy to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

See `DEPLOYMENT_AWS.md` for detailed guide.

### Option 2: AWS Amplify

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Initialize
amplify init

# Add hosting
amplify add hosting

# Publish
amplify publish
```

### Option 3: Vercel/Netlify

```bash
# Just connect your Git repo
# They auto-detect Vite projects
```

## Features Overview

### Authentication
- ✅ Login with email/password
- ✅ Register new account
- ✅ JWT token management
- ✅ Auto logout on token expiry
- ✅ Protected routes

### File Management
- ✅ Upload files (drag & drop)
- ✅ View files in grid/list
- ✅ Download files
- ✅ Delete files
- ✅ Rename files
- ✅ Move to folders
- ✅ Filter by type (image, video, document)
- ✅ Search files

### Social Features
- ✅ Add friends
- ✅ Accept/reject friend requests
- ✅ Remove friends
- ✅ Share files with friends
- ✅ Like files
- ✅ Favorite files
- ✅ View shared files

### UI/UX
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark/light mode
- ✅ Loading states
- ✅ Error handling
- ✅ Toast notifications
- ✅ Confirmation dialogs
- ✅ Progress indicators

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## API Integration

Backend API endpoint được config trong `.env`:
```
VITE_API_URL=http://localhost:8000/v1
```

Axios instance tự động thêm:
- Bearer token vào headers
- Base URL
- Response interceptors
- Error handling

## Development Tips

### Hot Module Replacement
Vite hỗ trợ HMR - thay đổi code tự động reload

### TypeScript
- Sử dụng types từ `src/types/index.ts`
- VSCode sẽ tự động suggest

### State Management
- Auth state: Zustand store (`authStore.ts`)
- Server state: React Query
- UI state: React useState

### Styling
- Tailwind CSS utility classes
- Custom colors in `tailwind.config.js`
- Responsive: `sm:`, `md:`, `lg:`, `xl:` prefixes

## Troubleshooting

### CORS Error
Backend cần enable CORS cho frontend URL:
```python
# Backend: app/main.py
allow_origins=["http://localhost:5173"]
```

### API Connection Failed
Check backend đang chạy:
```bash
curl http://localhost:8000/health
```

### Build Errors
Clear cache và rebuild:
```bash
rm -rf node_modules dist
npm install
npm run build
```

## Contributing

1. Fork repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit PR

## License

MIT
