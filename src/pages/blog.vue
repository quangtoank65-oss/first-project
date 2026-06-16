<script setup>
import { store } from '../store'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()

const toggleLike = (post) => {
  if (!store.currentUser) {
    alert('Vui lòng đăng nhập để thích bài viết!')
    router.push('/login')
    return
  }
  const currentUserId = store.currentUser.id
  const index = post.likes.indexOf(currentUserId)
  if (index === -1) {
    post.likes.push(currentUserId)
  } else {
    post.likes.splice(index, 1)
  }
}

const isLiked = (post) => {
  return store.currentUser ? post.likes.includes(store.currentUser.id) : false
}
</script>

<template>
  <div class="container my-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Blog</h1>
      <!-- Nút Đăng bài cho Bảo vệ cuối môn -->
      <RouterLink to="/create-post" class="btn btn-success">Đăng bài viết mới</RouterLink>
    </div>

    <div class="row">
      <div class="col-md-4 mb-4" v-for="post in store.posts" :key="post.id">
        <div class="card h-100 shadow-sm">
          <img v-if="post.image" :src="post.image" class="card-img-top object-fit-cover" height="200" :alt="post.title">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ post.title }}</h5>
            <p class="card-text text-muted">{{ post.excerpt }}</p>
            <div class="mt-auto">
              <p class="small text-muted mb-3">Bởi {{ post.authorName }}</p>
              <div class="d-flex gap-2 mb-3">
                <button class="btn btn-sm flex-fill" :class="isLiked(post) ? 'btn-danger' : 'btn-outline-danger'" @click="toggleLike(post)">
                  <i class="bi" :class="isLiked(post) ? 'bi-heart-fill' : 'bi-heart'"></i> {{ post.likes.length }}
                </button>
                <RouterLink :to="`/post/${post.id}`" class="btn btn-sm btn-outline-primary flex-fill">
                  <i class="bi bi-chat"></i> {{ post.comments.length }}
                </RouterLink>
              </div>
              <RouterLink :to="`/post/${post.id}`" class="btn btn-primary w-100">Đọc tiếp</RouterLink>
            </div>
          </div>
        </div>
      </div>
      <div v-if="store.posts.length === 0" class="col-12 text-center">
        <p>Chưa có bài viết nào.</p>
      </div>
    </div>
  </div>
</template>
