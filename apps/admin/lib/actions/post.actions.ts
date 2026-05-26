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