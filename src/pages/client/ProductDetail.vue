<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { store } from '../../store'

const route = useRoute()
const router = useRouter()
const productId = Number(route.params.id)

const product = computed(() => store.products.find(p => p.id === productId))

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

const newComment = ref('')

const toggleLike = () => {
  if (!store.currentUser) {
    alert('Vui lòng đăng nhập để thích sản phẩm!')
    router.push('/login')
    return
  }
  const currentUserId = store.currentUser.id
  if (!product.value.likes) product.value.likes = []
  const index = product.value.likes.indexOf(currentUserId)
  if (index === -1) {
    product.value.likes.push(currentUserId)
  } else {
    product.value.likes.splice(index, 1)
  }
}

const isLiked = computed(() => {
  if (!store.currentUser || !product.value || !product.value.likes) return false
  return product.value.likes.includes(store.currentUser.id)
})

const addComment = () => {
  if (!store.currentUser) {
    alert('Vui lòng đăng nhập để bình luận!')
    router.push('/login')
    return
  }
  if (newComment.value.trim() === '') return
  if (!product.value.comments) product.value.comments = []
  
  const now = new Date()
  const dateString = now.toLocaleDateString('vi-VN') + ' ' + now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
  
  product.value.comments.push({
    id: Date.now(),
    userId: store.currentUser.id,
    userName: store.currentUser.name,
    content: newComment.value,
    dateTime: dateString
  })
  newComment.value = ''
}
</script>

<template>
  <div class="container my-5" v-if="product">
    <button class="btn btn-outline-secondary mb-4" @click="router.back()">
      <i class="bi bi-arrow-left"></i> Quay lại
    </button>
    <div class="card border-0 shadow-sm">
      <div class="row g-0">
        <div class="col-md-5">
          <img :src="product.image" class="img-fluid rounded-start h-100 object-fit-cover w-100" style="min-height: 400px;" :alt="product.title">
        </div>
        <div class="col-md-7">
          <div class="card-body p-5 d-flex flex-column h-100">
            <h2 class="card-title fw-bold mb-3">{{ product.title }}</h2>
            <h4 class="text-danger mb-4 fw-bold">{{ formatPrice(product.price) }}</h4>
            
            <h5 class="fw-semibold">Mô tả sản phẩm</h5>
            <p class="card-text fs-5 text-muted mb-4">{{ product.description }}</p>
            
            <div class="mt-auto">
              <button class="btn btn-lg" :class="isLiked ? 'btn-danger' : 'btn-outline-danger'" @click="toggleLike">
                <i class="bi" :class="isLiked ? 'bi-heart-fill' : 'bi-heart'"></i> 
                {{ isLiked ? 'Đã thích' : 'Thích' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bình luận sản phẩm -->
    <div class="card mt-5 border-0 shadow-sm">
      <div class="card-body p-5">
        <h4 class="fw-bold mb-4">Bình luận sản phẩm</h4>
        
        <form class="mb-4" @submit.prevent="addComment">
          <div class="mb-3">
            <textarea class="form-control" rows="3" placeholder="Viết bình luận của bạn..." v-model="newComment" required></textarea>
          </div>
          <button class="btn btn-primary" type="submit"><i class="bi bi-send"></i> Gửi bình luận</button>
        </form>

        <div class="comments-list">
          <div v-if="product.comments && product.comments.length > 0">
            <div v-for="comment in product.comments" :key="comment.id" class="d-flex mb-4">
              <div class="flex-shrink-0">
                <div class="bg-secondary rounded-circle text-white d-flex align-items-center justify-content-center fw-bold" style="width: 50px; height: 50px; font-size: 20px;">
                  {{ comment.userName.charAt(0).toUpperCase() }}
                </div>
              </div>
              <div class="ms-3 w-100 bg-light p-3 rounded">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <div class="fw-bold">{{ comment.userName }}</div>
                  <small class="text-muted">{{ comment.dateTime || 'Vừa xong' }}</small>
                </div>
                <div>{{ comment.content }}</div>
              </div>
            </div>
          </div>
          <p class="text-muted text-center" v-else>Chưa có bình luận nào cho sản phẩm này.</p>
        </div>
      </div>
    </div>
  </div>
  <div class="container my-5 text-center" v-else>
    <h2>Không tìm thấy sản phẩm!</h2>
    <button class="btn btn-primary mt-3" @click="router.push('/product')">Về trang Sản phẩm</button>
  </div>
</template>
