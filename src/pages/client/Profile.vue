<script setup>
import { ref, computed } from 'vue'
import { store } from '../../store'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()

const myPosts = computed(() => {
  return store.posts.filter(p => p.authorId === store.currentUser.id)
})

// Chỉnh sửa thông tin
const isEditingProfile = ref(false)
const profileForm = ref({
  name: store.currentUser.name,
  email: store.currentUser.email,
  password: store.currentUser.password,
  avatar: store.currentUser.avatar || ''
})
const profileMessage = ref('')

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      profileForm.value.avatar = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const saveProfile = () => {
  if (!profileForm.value.name.trim() || !profileForm.value.email.trim() || !profileForm.value.password) {
    profileMessage.value = 'Vui lòng nhập đủ tên, email và mật khẩu!'
    return
  }
  const result = store.updateProfile(store.currentUser.id, profileForm.value)
  if (result.success) {
    isEditingProfile.value = false
    profileMessage.value = 'Cập nhật thành công!'
    setTimeout(() => { profileMessage.value = '' }, 3000)
  } else {
    profileMessage.value = result.message
  }
}

const handleDeletePost = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
    store.deletePost(id)
  }
}
</script>

<template>
  <div class="container my-4">
    <div v-if="profileMessage" class="alert alert-info alert-dismissible fade show" role="alert">
      {{ profileMessage }}
      <button type="button" class="btn-close" @click="profileMessage = ''"></button>
    </div>
    
    <div class="row">
      <!-- Thông tin cá nhân -->
      <div class="col-md-4 mb-4">
        <div class="card shadow-sm">
          <div class="card-body text-center" v-if="!isEditingProfile">
            <img v-if="store.currentUser.avatar" :src="store.currentUser.avatar" alt="Avatar" class="rounded-circle mb-3 object-fit-cover" style="width: 100px; height: 100px;">
            <div v-else class="bg-secondary rounded-circle d-inline-block mb-3" style="width: 100px; height: 100px;"></div>
            
            <h4 class="card-title">{{ store.currentUser.name }}</h4>
            <p class="text-muted mb-1">{{ store.currentUser.email }}</p>
            <p class="text-muted">@{{ store.currentUser.username }}</p>
            <span class="badge mb-3" :class="store.currentUser.role === 'admin' ? 'bg-danger' : 'bg-primary'">
              Vai trò: {{ store.currentUser.role.toUpperCase() }}
            </span>
            <div>
              <button class="btn btn-outline-primary btn-sm" @click="isEditingProfile = true">Chỉnh sửa thông tin</button>
            </div>
          </div>
          
          <div class="card-body" v-else>
            <h5 class="card-title mb-3">Chỉnh sửa thông tin</h5>
            <form @submit.prevent="saveProfile">
              <div class="mb-2 text-start">
                <label class="form-label small">Họ và tên</label>
                <input type="text" class="form-control form-control-sm" v-model="profileForm.name" required>
              </div>
              <div class="mb-2 text-start">
                <label class="form-label small">Email</label>
                <input type="email" class="form-control form-control-sm" v-model="profileForm.email" required>
              </div>
              <div class="mb-2 text-start">
                <label class="form-label small">Mật khẩu</label>
                <input type="password" class="form-control form-control-sm" v-model="profileForm.password" required>
              </div>
              <div class="mb-3 text-start">
                <label class="form-label small">Ảnh đại diện</label>
                <input type="file" class="form-control form-control-sm" @change="handleFileUpload" accept="image/*">
                <div v-if="profileForm.avatar" class="mt-2 text-center">
                  <small class="text-muted d-block mb-1">Ảnh xem trước:</small>
                  <img :src="profileForm.avatar" class="rounded-circle object-fit-cover" style="width: 60px; height: 60px;">
                </div>
              </div>
              <div class="d-flex justify-content-between">
                <button type="button" class="btn btn-sm btn-secondary" @click="isEditingProfile = false; profileMessage = ''">Hủy</button>
                <button type="submit" class="btn btn-sm btn-success">Lưu thay đổi</button>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      <!-- Danh sách bài viết của tôi -->
      <div class="col-md-8">
        <div class="card shadow-sm">
          <div class="card-header bg-white d-flex justify-content-between align-items-center">
            <h5 class="mb-0">Bài viết của tôi</h5>
            <RouterLink to="/create-post" class="btn btn-sm btn-success">Đăng bài mới</RouterLink>
          </div>
          <div class="card-body">
            <div class="list-group list-group-flush">
              <div v-for="post in myPosts" :key="post.id" class="list-group-item px-0 py-3 d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center">
                  <img v-if="post.image" :src="post.image" alt="img" width="80" height="60" class="object-fit-cover rounded me-3">
                  <div v-else class="bg-secondary rounded me-3 d-flex align-items-center justify-content-center text-white" style="width: 80px; height: 60px;">
                    <i class="bi bi-card-text"></i>
                  </div>
                  <div>
                    <h6 class="mb-1"><RouterLink :to="`/post/${post.id}`" class="text-decoration-none text-dark">{{ post.title }}</RouterLink></h6>
                    <small class="text-muted">{{ post.likes.length }} lượt thích · {{ post.comments.length }} bình luận</small>
                  </div>
                </div>
                <div class="d-flex gap-2">
                  <RouterLink :to="`/edit-post/${post.id}`" class="btn btn-sm btn-outline-warning">Sửa</RouterLink>
                  <button class="btn btn-sm btn-outline-danger" @click="handleDeletePost(post.id)">Xóa</button>
                </div>
              </div>
              <div v-if="myPosts.length === 0" class="text-center py-4 text-muted">
                Bạn chưa có bài viết nào.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
