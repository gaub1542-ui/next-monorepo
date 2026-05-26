# Build Your Own WordPress Clone with Next.js

### A Complete Beginner's Guide — From Zero to Production

> **Who is this for?** Someone who has NEVER built this kind of project before. We start from scratch — installing tools, writing your first line of code, all the way to a full CMS.

---

## 📋 Table of Contents

1. [What Are We Building?](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#1-what-are-we-building)
2. [Tools You Need to Install First](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#2-tools-you-need-to-install-first)
3. [Understanding the Tech Stack](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#3-understanding-the-tech-stack)
4. [Setting Up Cursor IDE](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#4-setting-up-cursor-ide)
5. [Creating Your Project from Zero](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#5-creating-your-project-from-zero)
6. [Folder Structure Explained](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#6-folder-structure-explained)
7. [Setting Up the Database](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#7-setting-up-the-database)
8. [Building the Admin Dashboard](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#8-building-the-admin-dashboard)
9. [Adding Authentication](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#9-adding-authentication)
10. [Creating Blog Posts (CRUD)](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#10-creating-blog-posts-crud)
11. [Media Upload System](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#11-media-upload-system)
12. [SEO System](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#12-seo-system)
13. [Page Builder](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#13-page-builder)
14. [User Roles & Permissions](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#14-user-roles--permissions)
15. [Using Cursor AI Effectively](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#15-using-cursor-ai-effectively)
16. [Development Roadmap (What to Build First)](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#16-development-roadmap-what-to-build-first)
17. [Common Mistakes & How to Avoid Them](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#17-common-mistakes--how-to-avoid-them)
18. [Useful Resources](https://claude.ai/chat/727b3fda-e5fb-4952-a893-8b44fc631411#18-useful-resources)

---

## 1. What Are We Building?

Think of **WordPress** — a system where you can:

- Write and publish blog posts
- Manage pages, images, and users
- Control who can do what (roles)
- Have a beautiful public website

We are building the **same thing**, but using **modern tools** that are faster, more scalable, and more developer-friendly.

### Final Project Has Two Parts

|Part|What It Is|URL Example|
|---|---|---|
|**Admin Panel**|Where you manage content|`yourdomain.com/admin`|
|**Public Website**|What visitors see|`yourdomain.com/blog/my-post`|

### Features We'll Build

```
✅ Admin Dashboard
✅ Login & Authentication
✅ Write/Edit/Delete Posts
✅ Image Upload & Media Library
✅ Categories & Tags
✅ SEO Settings
✅ Dynamic Public Pages
✅ Drag & Drop Page Builder
✅ User Roles (Admin, Editor, Author)
✅ Draft / Published States
```

---

## 2. Tools You Need to Install First

> Install these **before** you write a single line of code.

### Step 1 — Install Node.js

Node.js lets you run JavaScript on your computer (not just in a browser).

```bash
# Check if you already have it
node --version

# If not installed, go to:
https://nodejs.org
# Download the LTS version (recommended for most users)
```

After installing, verify:

```bash
node --version   # Should show v18 or higher
npm --version    # Should show a version number
```

---

### Step 2 — Install Git

Git tracks your code changes.

```bash
# Check if installed
git --version

# If not, download from:
https://git-scm.com
```

---

### Step 3 — Install PostgreSQL

PostgreSQL is our database (where all content is stored).

```bash
# Download from:
https://www.postgresql.org/download/

# OR install with Homebrew on Mac:
brew install postgresql@15
brew services start postgresql@15
```

After installing, verify:

```bash
psql --version
```

---

### Step 4 — Install Cursor IDE

Cursor is like VS Code but with built-in AI that understands your entire project.

```bash
# Download from:
https://cursor.com

# OR on Mac:
brew install cursor
```

---

### Step 5 — Install pnpm (Package Manager)

pnpm is faster than npm and handles monorepos better.

```bash
npm install -g pnpm

# Verify
pnpm --version
```

---

## 3. Understanding the Tech Stack

> Before coding, understand WHAT each tool does and WHY we use it.

### The Big Picture

```
User visits yourdomain.com
        ↓
   Next.js (Frontend + Backend)
        ↓
   Prisma ORM (Talks to Database)
        ↓
   PostgreSQL (Stores Data)
```

### Tools Explained Simply

|Tool|What It Is|Why We Use It|
|---|---|---|
|**Next.js 15**|React framework for building web apps|Handles both frontend UI and backend API in one project|
|**TypeScript**|JavaScript with types|Catches bugs before they happen|
|**Tailwind CSS**|CSS utility classes|Style components fast without writing CSS files|
|**shadcn/ui**|Pre-built UI components|Beautiful buttons, tables, forms — ready to use|
|**Prisma**|Database toolkit (ORM)|Write JavaScript instead of raw SQL|
|**PostgreSQL**|Database|Stores posts, users, media, settings|
|**Auth.js**|Authentication library|Handles login, sessions, JWT tokens|
|**Tiptap**|Rich text editor|Like a mini Word processor for writing posts|
|**UploadThing**|File upload service|Handles image uploads with CDN|
|**dnd-kit**|Drag & drop library|Used for the page builder|
|**Zod**|Validation library|Validates forms and API input|

---

## 4. Setting Up Cursor IDE

### Open Cursor and Learn the Key Shortcuts

|Shortcut|What It Does|Best For|
|---|---|---|
|`Tab`|Accept AI autocomplete|Completing code as you type|
|`Cmd+K`|Edit selected code with AI|Refactoring, fixing specific code|
|`Cmd+L`|Open AI chat sidebar|Asking questions about your code|
|`Cmd+I`|Agent mode (AI builds features)|Building entire features from scratch|
|`@filename`|Reference a file in chat|"Look at this file and fix it"|
|`@Codebase`|Reference entire project|"Where is auth handled in my project?"|

---

### Create Your Cursor Rules File

This file tells Cursor AI how your project works, so it gives better suggestions.

Create a file at: `.cursor/rules`

```markdown
# Project Rules

## Stack
- Next.js 15 App Router
- TypeScript strict mode
- Prisma ORM
- PostgreSQL
- Tailwind CSS
- shadcn/ui

## Architecture
- apps/admin = CMS dashboard
- apps/web = frontend website
- packages/db = Prisma schema
- packages/ui = shared UI components
- packages/types = shared TypeScript types

## Coding Rules
- Use Server Components by default
- Use Prisma only from @repo/db
- Never use `any` type
- Validate all input with Zod
- Use Server Actions for mutations
- Use next/image for all images
- API responses format: { success, data, message?, error? }

## Database Rules
- Always use relations between models
- Use enums for status fields
- Every model must have createdAt and updatedAt
- Use soft delete where appropriate

## Do NOT
- Do not use Pages Router (use App Router only)
- Do not create duplicate type definitions
- Do not fetch data in Client Components unnecessarily
```

---

## 5. Creating Your Project from Zero

### Step 1 — Create the Monorepo Structure

A **monorepo** means one repository with multiple apps inside. This lets the admin panel and public website share code.

```bash
# Create your project folder
mkdir my-cms
cd my-cms

# Initialize git
git init

# Create the monorepo config
touch pnpm-workspace.yaml
```

Inside `pnpm-workspace.yaml`:

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

---

### Step 2 — Create Root package.json

```bash
touch package.json
```

```json
{
  "name": "my-cms",
  "private": true,
  "scripts": {
    "dev": "pnpm --parallel dev",
    "build": "pnpm --parallel build"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

---

### Step 3 — Create the Apps

```bash
# Create folder structure
mkdir -p apps/admin apps/web
mkdir -p packages/db packages/ui packages/types packages/auth packages/editor
```

---

### Step 4 — Create the Admin App

```bash
cd apps/admin
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false
```

Answer prompts:

```
✔ Would you like to use src/ directory? No
✔ Would you like to use App Router? Yes
✔ Would you like to customize the default import alias? No
```

---

### Step 5 — Create the Public Web App

```bash
cd ../web
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false
cd ../..
```

---

### Step 6 — Install shadcn/ui in Admin

```bash
cd apps/admin
npx shadcn@latest init
```

Choose:

```
Style: Default
Base color: Slate
CSS variables: Yes
```

Add common components:

```bash
npx shadcn@latest add button input label card table badge dialog form
```

---

## 6. Folder Structure Explained

After setup, your project looks like this:

```
my-cms/
│
├── .cursor/
│   └── rules                  ← AI instructions
│
├── apps/
│   ├── admin/                 ← CMS Dashboard
│   │   ├── app/
│   │   │   ├── layout.tsx     ← Root layout
│   │   │   ├── page.tsx       ← Dashboard home
│   │   │   ├── (auth)/        ← Login pages
│   │   │   └── (dashboard)/   ← Protected admin pages
│   │   │       ├── posts/
│   │   │       ├── pages/
│   │   │       ├── media/
│   │   │       ├── users/
│   │   │       └── settings/
│   │   ├── components/        ← Admin-specific components
│   │   ├── lib/               ← Utility functions
│   │   └── hooks/             ← Custom React hooks
│   │
│   └── web/                   ← Public Website
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── page.tsx       ← Homepage
│       │   ├── blog/
│       │   │   └── [slug]/    ← Dynamic blog post pages
│       │   │       └── page.tsx
│       │   └── [slug]/        ← Dynamic CMS pages
│       │       └── page.tsx
│       └── components/
│
└── packages/
    ├── db/                    ← Database (Prisma)
    │   └── prisma/
    │       └── schema.prisma  ← All database models
    │
    ├── ui/                    ← Shared UI components
    ├── types/                 ← Shared TypeScript types
    ├── auth/                  ← Auth utilities
    └── editor/                ← Page builder blocks
```

> **Key Rule:** If both admin and web need something (like a type definition or UI component), put it in `packages/`. If only admin needs it, put it in `apps/admin/`.

---

## 7. Setting Up the Database

### Step 1 — Create the Database Package

```bash
cd packages/db
npm init -y
pnpm add prisma @prisma/client
pnpm add -D typescript
```

---

### Step 2 — Initialize Prisma

```bash
npx prisma init --datasource-provider postgresql
```

This creates:

```
packages/db/
├── prisma/
│   └── schema.prisma   ← Define your database here
└── .env                ← Database connection string
```

---

### Step 3 — Create Your Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Inside psql, create your database
CREATE DATABASE my_cms;
\q
```

Update `packages/db/.env`:

```env
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/my_cms"
```

---

### Step 4 — Define the Database Schema

This is the most important step. All your data lives here.

Open `packages/db/prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─────────────────────────────────────────
// ENUMS (fixed option lists)
// ─────────────────────────────────────────

enum PostStatus {
  DRAFT
  PUBLISHED
  SCHEDULED
  ARCHIVED
}

enum Role {
  SUPER_ADMIN
  ADMIN
  EDITOR
  AUTHOR
  USER
}

// ─────────────────────────────────────────
// USERS
// ─────────────────────────────────────────

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  password  String
  avatar    String?
  role      Role     @default(USER)

  posts     Post[]
  sessions  Session[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Session {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  token     String   @unique
  expiresAt DateTime

  createdAt DateTime @default(now())
}

// ─────────────────────────────────────────
// POSTS
// ─────────────────────────────────────────

model Post {
  id           String     @id @default(cuid())
  title        String
  slug         String     @unique
  excerpt      String?
  content      Json                        // Stores rich text as JSON
  featuredImg  String?
  status       PostStatus @default(DRAFT)
  publishedAt  DateTime?

  authorId     String
  author       User       @relation(fields: [authorId], references: [id])

  categories   Category[]
  tags         Tag[]
  seo          Seo?

  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt
}

// ─────────────────────────────────────────
// CATEGORIES & TAGS
// ─────────────────────────────────────────

model Category {
  id          String  @id @default(cuid())
  name        String  @unique
  slug        String  @unique
  description String?

  posts       Post[]

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Tag {
  id        String  @id @default(cuid())
  name      String  @unique
  slug      String  @unique

  posts     Post[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// ─────────────────────────────────────────
// PAGES (for static pages like About, Contact)
// ─────────────────────────────────────────

model Page {
  id        String   @id @default(cuid())
  title     String
  slug      String   @unique
  blocks    Json     // Page builder stores blocks as JSON
  status    PostStatus @default(DRAFT)

  seo       Seo?

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// ─────────────────────────────────────────
// MEDIA LIBRARY
// ─────────────────────────────────────────

model Media {
  id        String   @id @default(cuid())
  filename  String
  url       String
  mimeType  String
  size      Int      // File size in bytes

  createdAt DateTime @default(now())
}

// ─────────────────────────────────────────
// SEO
// ─────────────────────────────────────────

model Seo {
  id          String  @id @default(cuid())
  title       String?
  description String?
  keywords    String?
  ogImage     String?

  postId      String? @unique
  post        Post?   @relation(fields: [postId], references: [id])

  pageId      String? @unique
  page        Page?   @relation(fields: [pageId], references: [id])
}
```

---

### Step 5 — Run the Migration

This creates the actual tables in your PostgreSQL database.

```bash
cd packages/db
npx prisma migrate dev --name init
```

You'll see:

```
✔ Generated Prisma Client
✔ Created migration 'init'
✔ Applied migration
```

---

### Step 6 — View Your Database (Optional but Helpful)

```bash
npx prisma studio
```

This opens a browser-based database viewer at `http://localhost:5555`.

---

## 8. Building the Admin Dashboard

### Step 1 — Create the Layout

`apps/admin/app/layout.tsx`:

```tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'My CMS Admin',
  description: 'Content Management System',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
```

---

### Step 2 — Create the Sidebar

`apps/admin/components/sidebar.tsx`:

```tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/dashboard/posts', label: 'Posts', icon: '📝' },
  { href: '/dashboard/pages', label: 'Pages', icon: '📄' },
  { href: '/dashboard/media', label: 'Media', icon: '🖼️' },
  { href: '/dashboard/categories', label: 'Categories', icon: '🗂️' },
  { href: '/dashboard/users', label: 'Users', icon: '👥' },
  { href: '/dashboard/settings', label: 'Settings', icon: '⚙️' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 h-screen bg-gray-900 text-white p-4 fixed left-0 top-0">
      <div className="text-2xl font-bold mb-8 p-2">🏗️ My CMS</div>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              pathname.startsWith(item.href)
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
```

---

### Step 3 — Create Dashboard Layout

`apps/admin/app/(dashboard)/layout.tsx`:

```tsx
import { Sidebar } from '@/components/sidebar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 min-h-screen bg-gray-50">
        {children}
      </main>
    </div>
  )
}
```

---

## 9. Adding Authentication

### Step 1 — Install Auth.js

```bash
cd apps/admin
pnpm add next-auth@beta bcryptjs
pnpm add -D @types/bcryptjs
```

---

### Step 2 — Create Auth Config

`apps/admin/auth.ts`:

```ts
import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { prisma } from '@repo/db'
import bcrypt from 'bcryptjs'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        const { email, password } = credentials as {
          email: string
          password: string
        }

        // Find user in database
        const user = await prisma.user.findUnique({
          where: { email }
        })

        if (!user) return null

        // Check password
        const passwordMatch = await bcrypt.compare(password, user.password)
        if (!passwordMatch) return null

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }
      }
    })
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.id = user.id
      }
      return token
    },
    session({ session, token }) {
      session.user.role = token.role as string
      session.user.id = token.id as string
      return session
    }
  },
  pages: {
    signIn: '/login',
  }
})
```

---

### Step 3 — Create the Login Page

`apps/admin/app/(auth)/login/page.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (result?.error) {
      setError('Invalid email or password')
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6">Login to CMS</h1>

        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-2.5"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg p-2.5"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}
```

---

### Step 4 — Protect Routes with Middleware

`apps/admin/middleware.ts`:

```ts
import { auth } from './auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isOnLoginPage = req.nextUrl.pathname.startsWith('/login')

  if (!isLoggedIn && !isOnLoginPage) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  if (isLoggedIn && isOnLoginPage) {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
```

---

## 10. Creating Blog Posts (CRUD)

CRUD means: **C**reate, **R**ead, **U**pdate, **D**elete

### Step 1 — Create Post Server Actions

Server Actions let you run server-side code directly from your components.

`apps/admin/lib/actions/post.actions.ts`:

```ts
'use server'

import { prisma } from '@repo/db'
import { revalidatePath } from 'next/cache'
import { auth } from '@/auth'

// ── GET ALL POSTS ──────────────────────────
export async function getPosts() {
  return await prisma.post.findMany({
    include: {
      author: { select: { id: true, name: true } },
      categories: true,
    },
    orderBy: { createdAt: 'desc' },
  })
}

// ── CREATE POST ────────────────────────────
export async function createPost(data: {
  title: string
  slug: string
  content: object
  excerpt?: string
  status: 'DRAFT' | 'PUBLISHED'
}) {
  const session = await auth()
  if (!session?.user?.id) throw new Error('Unauthorized')

  const post = await prisma.post.create({
    data: {
      ...data,
      authorId: session.user.id,
    },
  })

  revalidatePath('/dashboard/posts')
  return post
}

// ── UPDATE POST ────────────────────────────
export async function updatePost(id: string, data: Partial<{
  title: string
  content: object
  status: 'DRAFT' | 'PUBLISHED'
}>) {
  const post = await prisma.post.update({
    where: { id },
    data,
  })

  revalidatePath('/dashboard/posts')
  revalidatePath(`/blog/${post.slug}`)
  return post
}

// ── DELETE POST ────────────────────────────
export async function deletePost(id: string) {
  await prisma.post.delete({ where: { id } })
  revalidatePath('/dashboard/posts')
}
```

---

### Step 2 — Create the Posts List Page

`apps/admin/app/(dashboard)/posts/page.tsx`:

```tsx
import { getPosts } from '@/lib/actions/post.actions'
import Link from 'next/link'

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Posts</h1>
        <Link
          href="/dashboard/posts/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + New Post
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-4 font-medium text-gray-600">Title</th>
              <th className="text-left p-4 font-medium text-gray-600">Author</th>
              <th className="text-left p-4 font-medium text-gray-600">Status</th>
              <th className="text-left p-4 font-medium text-gray-600">Date</th>
              <th className="text-left p-4 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-medium">{post.title}</td>
                <td className="p-4 text-gray-600">{post.author.name}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    post.status === 'PUBLISHED'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {post.status}
                  </span>
                </td>
                <td className="p-4 text-gray-600">
                  {new Date(post.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <Link
                    href={`/dashboard/posts/${post.id}/edit`}
                    className="text-blue-600 hover:underline mr-4"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {posts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No posts yet. Create your first post!
          </div>
        )}
      </div>
    </div>
  )
}
```

---

### Step 3 — Add the Rich Text Editor

```bash
cd apps/admin
pnpm add @tiptap/react @tiptap/pm @tiptap/starter-kit
```

`apps/admin/components/editor.tsx`:

```tsx
'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

interface EditorProps {
  content: object
  onChange: (content: object) => void
}

export function Editor({ content, onChange }: EditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    onUpdate({ editor }) {
      onChange(editor.getJSON())
    },
  })

  return (
    <div className="border rounded-lg overflow-hidden">
      {/* Toolbar */}
      <div className="flex gap-1 p-2 border-b bg-gray-50">
        <button
          onClick={() => editor?.chain().focus().toggleBold().run()}
          className={`px-3 py-1 rounded text-sm font-bold ${
            editor?.isActive('bold') ? 'bg-gray-200' : 'hover:bg-gray-100'
          }`}
        >
          B
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleItalic().run()}
          className={`px-3 py-1 rounded text-sm italic ${
            editor?.isActive('italic') ? 'bg-gray-200' : 'hover:bg-gray-100'
          }`}
        >
          I
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
          className="px-3 py-1 rounded text-sm hover:bg-gray-100"
        >
          H2
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
          className="px-3 py-1 rounded text-sm hover:bg-gray-100"
        >
          • List
        </button>
      </div>

      {/* Editor Area */}
      <EditorContent
        editor={editor}
        className="prose max-w-none p-4 min-h-[300px] focus:outline-none"
      />
    </div>
  )
}
```

---

## 11. Media Upload System

### Step 1 — Install UploadThing

```bash
cd apps/admin
pnpm add uploadthing @uploadthing/react
```

---

### Step 2 — Create Upload Router

`apps/admin/app/api/uploadthing/core.ts`:

```ts
import { createUploadthing, type FileRouter } from 'uploadthing/next'
import { auth } from '@/auth'

const f = createUploadthing()

export const ourFileRouter = {
  imageUploader: f({ image: { maxFileSize: '4MB' } })
    .middleware(async () => {
      const session = await auth()
      if (!session) throw new Error('Unauthorized')
      return { userId: session.user.id }
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Save to database
      await prisma.media.create({
        data: {
          filename: file.name,
          url: file.url,
          mimeType: file.type,
          size: file.size,
        }
      })
      return { url: file.url }
    }),
} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
```

---

### Step 3 — Create API Route

`apps/admin/app/api/uploadthing/route.ts`:

```ts
import { createRouteHandler } from 'uploadthing/next'
import { ourFileRouter } from './core'

export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
})
```

---

### Step 4 — Create Media Library Page

`apps/admin/app/(dashboard)/media/page.tsx`:

```tsx
import { prisma } from '@repo/db'
import Image from 'next/image'

export default async function MediaPage() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Media Library</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Upload Files
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {media.map((file) => (
          <div key={file.id} className="group relative bg-white rounded-lg overflow-hidden shadow border">
            <div className="aspect-square relative">
              <Image
                src={file.url}
                alt={file.filename}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-2">
              <p className="text-xs text-gray-600 truncate">{file.filename}</p>
            </div>
          </div>
        ))}
      </div>

      {media.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No media uploaded yet
        </div>
      )}
    </div>
  )
}
```

---

## 12. SEO System

### Step 1 — Create SEO Form Component

`apps/admin/components/seo-fields.tsx`:

```tsx
'use client'

import { useState } from 'react'

interface SeoFieldsProps {
  value: {
    title: string
    description: string
    keywords: string
    ogImage: string
  }
  onChange: (value: SeoFieldsProps['value']) => void
}

export function SeoFields({ value, onChange }: SeoFieldsProps) {
  return (
    <div className="space-y-4 p-4 border rounded-lg bg-gray-50">
      <h3 className="font-semibold text-gray-700">SEO Settings</h3>

      <div>
        <label className="block text-sm font-medium mb-1">
          SEO Title
          <span className={`ml-2 text-xs ${
            value.title.length > 60 ? 'text-red-500' : 'text-gray-400'
          }`}>
            {value.title.length}/60
          </span>
        </label>
        <input
          type="text"
          value={value.title}
          onChange={(e) => onChange({ ...value, title: e.target.value })}
          className="w-full border rounded-lg p-2.5"
          placeholder="SEO optimized title..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Meta Description
          <span className={`ml-2 text-xs ${
            value.description.length > 160 ? 'text-red-500' : 'text-gray-400'
          }`}>
            {value.description.length}/160
          </span>
        </label>
        <textarea
          value={value.description}
          onChange={(e) => onChange({ ...value, description: e.target.value })}
          className="w-full border rounded-lg p-2.5"
          rows={3}
          placeholder="Brief description for search engines..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Keywords</label>
        <input
          type="text"
          value={value.keywords}
          onChange={(e) => onChange({ ...value, keywords: e.target.value })}
          className="w-full border rounded-lg p-2.5"
          placeholder="keyword1, keyword2, keyword3"
        />
      </div>

      {/* Live Preview */}
      <div className="border rounded-lg p-4 bg-white">
        <p className="text-xs text-gray-500 mb-2">Search Preview:</p>
        <p className="text-blue-600 text-sm font-medium truncate">
          {value.title || 'Page Title'}
        </p>
        <p className="text-green-600 text-xs">yourdomain.com/page-slug</p>
        <p className="text-gray-600 text-xs mt-1 line-clamp-2">
          {value.description || 'Page description will appear here...'}
        </p>
      </div>
    </div>
  )
}
```

---

### Step 2 — Add SEO Metadata to Public Pages

`apps/web/app/blog/[slug]/page.tsx`:

```tsx
import type { Metadata } from 'next'
import { prisma } from '@repo/db'
import { notFound } from 'next/navigation'

// Generate SEO metadata for each post
export async function generateMetadata({
  params
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
    include: { seo: true }
  })

  if (!post) return {}

  return {
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt || '',
    openGraph: {
      title: post.seo?.title || post.title,
      description: post.seo?.description || '',
      images: post.seo?.ogImage ? [post.seo.ogImage] : [],
    }
  }
}

// The actual page component
export default async function BlogPost({
  params
}: {
  params: { slug: string }
}) {
  const post = await prisma.post.findUnique({
    where: {
      slug: params.slug,
      status: 'PUBLISHED'
    },
    include: {
      author: true,
      categories: true,
    }
  })

  if (!post) notFound()

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <div className="text-gray-500 mb-8">
        By {post.author.name} • {new Date(post.createdAt).toLocaleDateString()}
      </div>
      {/* Render rich text content here */}
    </article>
  )
}
```

---

## 13. Page Builder

The page builder lets you build pages visually by adding, editing, and reordering blocks.

### Step 1 — Install dnd-kit

```bash
cd apps/admin
pnpm add @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
```

---

### Step 2 — Define Block Types

`packages/types/src/blocks.ts`:

```ts
export type BlockType = 'hero' | 'features' | 'gallery' | 'faq' | 'cta' | 'testimonials'

export interface Block {
  id: string
  type: BlockType
  data: Record<string, unknown>
}

export interface HeroBlock extends Block {
  type: 'hero'
  data: {
    title: string
    subtitle: string
    buttonText: string
    buttonLink: string
    backgroundImage?: string
  }
}

export interface FeaturesBlock extends Block {
  type: 'features'
  data: {
    title: string
    items: Array<{
      icon: string
      title: string
      description: string
    }>
  }
}
```

---

### Step 3 — Create Block Renderer for Public Site

`apps/web/components/block-renderer.tsx`:

```tsx
import type { Block } from '@repo/types'

function HeroBlock({ data }: { data: any }) {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-center">
      <h1 className="text-5xl font-bold mb-4">{data.title}</h1>
      <p className="text-xl opacity-90 mb-8">{data.subtitle}</p>
      <a
        href={data.buttonLink}
        className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50"
      >
        {data.buttonText}
      </a>
    </section>
  )
}

function FeaturesBlock({ data }: { data: any }) {
  return (
    <section className="py-16 px-4">
      <h2 className="text-3xl font-bold text-center mb-12">{data.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {data.items?.map((item: any, i: number) => (
          <div key={i} className="text-center p-6">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Map block types to their components
const blockComponents: Record<string, React.ComponentType<{ data: any }>> = {
  hero: HeroBlock,
  features: FeaturesBlock,
}

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block) => {
        const Component = blockComponents[block.type]
        if (!Component) return null
        return <Component key={block.id} data={block.data} />
      })}
    </>
  )
}
```

---

## 14. User Roles & Permissions

### Roles Overview

|Role|Can Do|
|---|---|
|`SUPER_ADMIN`|Everything|
|`ADMIN`|Manage users, settings, all content|
|`EDITOR`|Edit & publish all posts|
|`AUTHOR`|Create & edit own posts (can't publish)|
|`USER`|View only (public site)|

---

### Create a Permission Helper

`apps/admin/lib/permissions.ts`:

```ts
import type { Role } from '@repo/db'

const rolePermissions: Record<Role, string[]> = {
  SUPER_ADMIN: ['*'],
  ADMIN: ['create_post', 'edit_post', 'delete_post', 'publish_post', 'manage_users', 'manage_settings'],
  EDITOR: ['create_post', 'edit_post', 'delete_post', 'publish_post'],
  AUTHOR: ['create_post', 'edit_own_post'],
  USER: [],
}

export function hasPermission(role: Role, permission: string): boolean {
  const permissions = rolePermissions[role]
  return permissions.includes('*') || permissions.includes(permission)
}

export function requirePermission(role: Role, permission: string): void {
  if (!hasPermission(role, permission)) {
    throw new Error(`Access denied: requires ${permission} permission`)
  }
}
```

---

## 15. Using Cursor AI Effectively

### The Right Way to Prompt Cursor

#### ❌ Too Vague (Bad)

```
Build login
```

#### ✅ Very Specific (Good)

```
Build JWT authentication using Auth.js.

Requirements:
- Email/password login
- bcrypt password hashing
- Prisma adapter for session storage
- Middleware to protect /dashboard routes
- Redirect to /dashboard after login
- Show error message if credentials are wrong

Files to modify:
- apps/admin/auth.ts
- apps/admin/middleware.ts
- apps/admin/app/(auth)/login/page.tsx
```

---

### The 4 Cursor Modes Explained

#### 1. Tab Autocomplete — Use While Typing

```ts
// Start typing, let Cursor finish
const posts = await prisma.post.findMany({
// ← Press Tab to accept the full suggestion
```

#### 2. Cmd+K — Fix or Improve Selected Code

Select a function, then press `Cmd+K` and type:

```
Add error handling and Zod validation to this function
```

#### 3. Cmd+L — Chat About Your Code

```
@apps/admin/lib/actions/post.actions.ts

Why is this Server Action returning a 500 error?
[paste the error here]
```

#### 4. Cmd+I — Agent Mode (Build Entire Features)

```
@schema.prisma @apps/admin/app/(dashboard)/posts/

Build a complete comment system:
- Comment model in schema (already see it in @schema.prisma)
- List comments per post
- Approve/reject comments
- Delete comments
- Paginated table view

Use shadcn/ui components and Server Actions.
```

---

### Reference Files with @

Always give Cursor context:

```
@schema.prisma             → Show the database schema
@apps/admin/app/           → Show the admin app folder
@Codebase                  → Search the entire project
@package.json              → Check installed packages
```

---

## 16. Development Roadmap (What to Build First)

Follow this order. Don't skip phases.

### ✅ Phase 1 — Foundation (Week 1)

```
□ Install all tools (Node, PostgreSQL, Cursor)
□ Create monorepo structure
□ Set up Next.js in apps/admin and apps/web
□ Set up Prisma with PostgreSQL
□ Create User and Post models
□ Run first migration
□ Open Prisma Studio and verify tables exist
```

### ✅ Phase 2 — Authentication (Week 1-2)

```
□ Install Auth.js
□ Create login page
□ Add middleware to protect /dashboard routes
□ Create first admin user in database
□ Test login/logout flow
```

### ✅ Phase 3 — Posts CRUD (Week 2)

```
□ Posts list page with table
□ Create new post form
□ Install Tiptap rich text editor
□ Edit existing post
□ Delete post
□ Draft/Published status toggle
□ Slug auto-generation from title
```

### ✅ Phase 4 — Media & Categories (Week 3)

```
□ Install UploadThing
□ Media upload component
□ Media library grid view
□ Create Category model and migration
□ Category management pages
□ Tag support
□ Assign categories to posts
```

### ✅ Phase 5 — Public Website (Week 3-4)

```
□ Public blog list page (/blog)
□ Dynamic post page (/blog/[slug])
□ Dynamic page route (/[slug])
□ 404 not found page
□ Basic navigation header
```

### ✅ Phase 6 — SEO (Week 4)

```
□ SEO form component
□ Connect SEO to posts and pages
□ generateMetadata in public pages
□ Create sitemap.xml (/app/sitemap.ts)
□ Create robots.txt (/app/robots.ts)
```

### ✅ Phase 7 — Page Builder (Week 5-6)

```
□ Define block types
□ Hero block component
□ Features block component
□ Drag & drop ordering
□ Block settings editor
□ Save blocks as JSON
□ Public page renderer
```

### ✅ Phase 8 — Advanced Features (Week 6+)

```
□ User management page
□ Role-based permissions
□ Comments system
□ Content scheduling
□ Post revisions
□ Full-text search
□ Analytics dashboard
□ API rate limiting
```

---

## 17. Common Mistakes & How to Avoid Them

### ❌ Mistake 1 — Building Everything at Once

**Problem:** Asking Cursor to "build a complete CMS" gives messy, incomplete code.

**Fix:** Build one feature at a time. Finish and test each feature before starting the next.

---

### ❌ Mistake 2 — Not Reviewing AI Code

**Problem:** Cursor-generated code can have security holes or wrong database queries.

**Always review for:**

- SQL injection risks
- Missing authentication checks
- No input validation
- Wrong Prisma relations

---

### ❌ Mistake 3 — Bad Database Design

**Problem:** Adding fields as you go creates a messy schema that's hard to change later.

**Fix:** Design ALL your models before writing any application code. Spend a full day on `schema.prisma`.

---

### ❌ Mistake 4 — No Shared Types

**Problem:** Admin and web apps use different TypeScript types for the same thing, causing bugs.

**Fix:** Always put types in `packages/types/` and import from there.

---

### ❌ Mistake 5 — Fetching Data in Client Components

**Problem:**

```tsx
// ❌ Wrong — runs in browser, exposes your database
'use client'
const posts = await prisma.post.findMany() // This won't even work!
```

**Fix:**

```tsx
// ✅ Correct — runs on server only
// No 'use client' directive needed
const posts = await prisma.post.findMany()
```

---

### ❌ Mistake 6 — Skipping the .cursor/rules File

Without rules, Cursor doesn't know your project conventions and gives generic code that doesn't fit.

Always create `.cursor/rules` at the start of every project.

---

## 18. Useful Resources

### Official Documentation

|Resource|Link|
|---|---|
|Next.js Docs|https://nextjs.org/docs|
|Prisma Docs|https://www.prisma.io/docs|
|PostgreSQL Docs|https://www.postgresql.org/docs|
|Tailwind CSS|https://tailwindcss.com/docs|
|shadcn/ui|https://ui.shadcn.com|
|Auth.js|https://authjs.dev|
|Tiptap Editor|https://tiptap.dev|
|dnd-kit|https://dndkit.com|
|UploadThing|https://uploadthing.com/docs|
|Cursor IDE|https://cursor.com|

### Learning Order (Recommended)

```
1. Next.js App Router basics
2. TypeScript fundamentals
3. Prisma ORM + PostgreSQL
4. Authentication patterns
5. Server Actions
6. File uploads
7. Rich text editors
8. Drag & drop interfaces
9. CMS architecture
10. Performance & caching
```

---

## 🎉 You're Ready to Start

Here's your checklist to begin right now:

```
□ Install Node.js (https://nodejs.org)
□ Install PostgreSQL (https://postgresql.org)
□ Install Cursor IDE (https://cursor.com)
□ Install pnpm: npm install -g pnpm
□ Create project folder: mkdir my-cms && cd my-cms
□ Follow Phase 1 steps from the Roadmap above
□ Create .cursor/rules file
□ Ask Cursor to help you with each step
```

> **Remember:** Every expert was once a beginner. Build one small thing, make it work, then build the next thing. You've got this. 🚀

---

_Guide based on modern Next.js 15 + Prisma + PostgreSQL stack. Last updated 2025._