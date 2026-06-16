<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { store } from '../../store'

const router = useRouter()
const route = useRoute()
const postId = Number(route.params.id)

const newPost = ref({
  title: '',
  categoryId: '',
  excerpt: '',
  content: '',
  image: ''
})

const contentRef = ref(null)
const imgUrlInput = ref('')
const showImgInput = ref(false)
const errorMessage = ref('')

onMounted(() => {
  const existingPost = store.posts.find(p => p.id === postId)
  if (existingPost) {
    if (existingPost.authorId !== store.currentUser?.id) {
      errorMessage.value = 'Bạn không có quyền chỉnh sửa bài viết này.'
    } else {
      newPost.value = { ...existingPost }
      if (contentRef.value) {
        contentRef.value.innerHTML = existingPost.content
      }
    }
  } else {
    errorMessage.value = 'Không tìm thấy bài viết.'
  }
})

const updateContent = (e) => {
  newPost.value.content = e.target.innerHTML
}

const insertImage = () => {
  const url = imgUrlInput.value.trim()
  if (!url) return
  
  contentRef.value.focus()
  const imgTag = `<img src="${url}" alt="ảnh" style="max-width:100%;border-radius:8px;margin:8px 0;" />`
  document.execCommand('insertHTML', false, imgTag)
  
  newPost.value.content = contentRef.value.innerHTML
  imgUrlInput.value = ''
  showImgInput.value = false
}

const submitPost = () => {
  if (errorMessage.value) return

  const index = store.posts.findIndex(p => p.id === postId)
  if (index !== -1) {
    let finalImage = newPost.value.image
    if (!finalImage) {
      const tempDiv = document.createElement('div')
      tempDiv.innerHTML = newPost.value.content
      const firstImg = tempDiv.querySelector('img')
      if (firstImg && firstImg.src) {
        finalImage = firstImg.src
      }
    }

    store.posts[index] = {
      ...store.posts[index],
      ...newPost.value,
      image: finalImage
    }
    router.push('/profile')
  }
}
</script>

<template>
  <div class="container my-4">
    <div class="row justify-content-center">
      <div class="col-md-8">
        <div v-if="errorMessage" class="alert alert-danger">
          {{ errorMessage }}
          <div class="mt-2">
            <button class="btn btn-sm btn-outline-danger" @click="router.back()">Quay lại</button>
          </div>
        </div>

        <div class="card shadow-sm" v-else>
          <div class="card-header bg-white">
            <h4 class="mb-0">Chỉnh sửa bài viết</h4>
          </div>
          <div class="card-body">
            <form @submit.prevent="submitPost">
              <div class="mb-3">
                <label class="form-label">Tiêu đề bài viết</label>
                <input type="text" class="form-control" v-model="newPost.title" required>
              </div>
              
              <div class="mb-3">
                <label class="form-label">Danh mục</label>
                <select class="form-select" v-model="newPost.categoryId" required>
                  <option value="" disabled>-- Chọn danh mục --</option>
                  <option v-for="cat in store.categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                </select>
              </div>

              <div class="mb-3">
                <label class="form-label">Đoạn trích (Mô tả ngắn)</label>
                <textarea class="form-control" rows="2" v-model="newPost.excerpt" required></textarea>
              </div>

              <div class="mb-3">
                <label class="form-label">Nội dung chi tiết</label>
                <div class="border rounded mb-1 p-1 bg-light d-flex gap-1">
                  <button type="button" class="btn btn-sm btn-outline-secondary" @click="showImgInput = !showImgInput">
                    <i class="bi bi-image"></i> Chèn ảnh
                  </button>
                </div>
                <div v-if="showImgInput" class="input-group mb-2">
                  <input
                    v-model="imgUrlInput"
                    type="url"
                    class="form-control form-control-sm"
                    placeholder="Dán URL ảnh vào đây..."
                    @keyup.enter="insertImage"
                  />
                  <button type="button" class="btn btn-sm btn-primary" @click="insertImage">Chèn</button>
                  <button type="button" class="btn btn-sm btn-secondary" @click="showImgInput = false">Hủy</button>
                </div>
                <div
                  ref="contentRef"
                  class="form-control bg-white"
                  contenteditable="true"
                  style="min-height: 250px; overflow-y: auto; outline: none;"
                  @input="updateContent"
                  @blur="updateContent"
                ></div>
                <small class="text-muted">Nhấn nút <strong>Chèn ảnh</strong> để thêm ảnh vào nội dung.</small>
              </div>

              <div class="mb-3">
                <label class="form-label">URL Ảnh bìa (Không bắt buộc)</label>
                <input type="url" class="form-control" v-model="newPost.image" placeholder="https://...">
              </div>

              <div class="d-flex justify-content-end">
                <button type="button" class="btn btn-secondary me-2" @click="router.back()">Hủy</button>
                <button type="submit" class="btn btn-success">Lưu thay đổi</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
