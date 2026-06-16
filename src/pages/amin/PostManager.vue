<script setup>
import { ref, computed } from 'vue'
import { store } from '../../store'

const isEditing = ref(false)
const currentPost = ref({ id: null, title: '', excerpt: '', content: '', categoryId: '', image: '' })

const savePost = () => {
  if (isEditing.value) {
    const index = store.posts.findIndex(p => p.id === currentPost.value.id)
    if (index !== -1) {
      store.posts[index] = { 
        ...store.posts[index],
        ...currentPost.value 
      }
    }
  } else {
    const newId = store.posts.length > 0 ? Math.max(...store.posts.map(p => p.id)) + 1 : 1
    store.posts.push({ 
      ...currentPost.value, 
      id: newId,
      authorId: store.currentUser.id,
      authorName: store.currentUser.name,
      likes: [],
      comments: []
    })
  }
  resetForm()
}

const editPost = (post) => {
  currentPost.value = { ...post }
  isEditing.value = true
}

const deletePost = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
    const index = store.posts.findIndex(p => p.id === id)
    if (index !== -1) {
      store.posts.splice(index, 1)
    }
  }
}

const resetForm = () => {
  isEditing.value = false
  currentPost.value = { id: null, title: '', excerpt: '', content: '', categoryId: '', image: '' }
}

const getCategoryName = (id) => {
  const cat = store.categories.find(c => c.id === id)
  return cat ? cat.name : 'Không rõ'
}

const viewingLikesFor = ref(null)
const viewingCommentsFor = ref(null)

const viewLikes = (id) => {
  viewingCommentsFor.value = null
  viewingLikesFor.value = viewingLikesFor.value === id ? null : id
}

const viewComments = (id) => {
  viewingLikesFor.value = null
  viewingCommentsFor.value = viewingCommentsFor.value === id ? null : id
}

const deleteAdminComment = (postId, commentId) => {
  if (confirm('Xóa bình luận này?')) {
    const post = store.posts.find(p => p.id === postId)
    if (post) {
      const index = post.comments.findIndex(c => c.id === commentId)
      if (index !== -1) {
        post.comments.splice(index, 1)
      }
    }
  }
}

const getUserName = (userId) => {
  const user = store.users.find(u => u.id === userId)
  return user ? user.name : 'Unknown'
}
</script>

<template>
  <div class="card mb-4">
    <div class="card-header">
      <h5 class="mb-0">Quản lý Bài viết</h5>
    </div>
    <div class="card-body">
      <div class="row">
        <!-- Form -->
        <div class="col-md-4">
          <div class="card bg-light">
            <div class="card-body">
              <h6 class="card-title">{{ isEditing ? 'Cập nhật bài viết' : 'Thêm bài viết mới' }}</h6>
              <form @submit.prevent="savePost">
                <div class="mb-3">
                  <label class="form-label">Tiêu đề</label>
                  <input type="text" class="form-control" v-model="currentPost.title" required>
                </div>
                <div class="mb-3">
                  <label class="form-label">Danh mục</label>
                  <select class="form-select" v-model="currentPost.categoryId" required>
                    <option value="" disabled>Chọn danh mục...</option>
                    <option v-for="cat in store.categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                  </select>
                </div>
                <div class="mb-3">
                  <label class="form-label">Tóm tắt (Excerpt)</label>
                  <textarea class="form-control" v-model="currentPost.excerpt" rows="2" required></textarea>
                </div>
                <div class="mb-3">
                  <label class="form-label">Nội dung</label>
                  <textarea class="form-control" v-model="currentPost.content" rows="4" required></textarea>
                </div>
                <div class="mb-3">
                  <label class="form-label">URL Ảnh</label>
                  <input type="url" class="form-control" v-model="currentPost.image">
                </div>
                <button type="submit" class="btn btn-primary me-2">{{ isEditing ? 'Lưu thay đổi' : 'Thêm mới' }}</button>
                <button type="button" class="btn btn-secondary" v-if="isEditing" @click="resetForm">Hủy</button>
              </form>
            </div>
          </div>
        </div>
        
        <!-- Table -->
        <div class="col-md-8">
          <table class="table table-bordered table-hover align-middle">
            <thead class="table-dark">
              <tr>
                <th>ID</th>
                <th>Ảnh</th>
                <th>Tiêu đề / Tác giả</th>
                <th>Danh mục</th>
                <th>Tương tác</th>
                <th width="120">Hành động</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="post in store.posts" :key="post.id">
                <tr>
                  <td>{{ post.id }}</td>
                  <td><img :src="post.image" alt="img" width="50" height="50" class="object-fit-cover rounded"></td>
                  <td>
                    <strong>{{ post.title }}</strong><br>
                    <small class="text-muted">Bởi: {{ post.authorName }}</small>
                  </td>
                  <td>{{ getCategoryName(post.categoryId) }}</td>
                  <td>
                    <button class="btn btn-sm btn-outline-danger me-1" @click="viewLikes(post.id)" title="Xem danh sách Like"><i class="bi bi-heart-fill"></i> {{ post.likes?.length || 0 }} Likes</button>
                    <button class="btn btn-sm btn-outline-info" @click="viewComments(post.id)" title="Quản lý Bình luận"><i class="bi bi-chat-dots"></i> {{ post.comments?.length || 0 }} CMTs</button>
                  </td>
                  <td>
                    <button class="btn btn-sm btn-warning mb-1 w-100" @click="editPost(post)">Sửa</button>
                    <button class="btn btn-sm btn-danger w-100" @click="deletePost(post.id)">Xóa</button>
                  </td>
                </tr>
                <!-- Hiển thị danh sách Thích -->
                <tr v-if="viewingLikesFor === post.id" class="table-light">
                  <td colspan="6">
                    <div class="p-2">
                      <h6 class="fw-bold">Danh sách người dùng đã Thích:</h6>
                      <ul class="mb-0" v-if="post.likes && post.likes.length > 0">
                        <li v-for="userId in post.likes" :key="userId">
                          {{ getUserName(userId) }} (ID: {{ userId }})
                        </li>
                      </ul>
                      <p class="text-muted mb-0" v-else>Chưa có ai thích bài viết này.</p>
                    </div>
                  </td>
                </tr>
                <!-- Hiển thị danh sách Bình luận -->
                <tr v-if="viewingCommentsFor === post.id" class="table-light">
                  <td colspan="6">
                    <div class="p-2">
                      <h6 class="fw-bold">Danh sách Bình luận:</h6>
                      <div v-if="post.comments && post.comments.length > 0">
                        <div v-for="comment in post.comments" :key="comment.id" class="border-bottom py-2 d-flex justify-content-between align-items-center">
                          <div>
                            <strong>{{ comment.userName }}</strong>: {{ comment.content }}
                          </div>
                          <button class="btn btn-sm btn-danger" @click="deleteAdminComment(post.id, comment.id)">Xóa</button>
                        </div>
                      </div>
                      <p class="text-muted mb-0" v-else>Chưa có bình luận nào.</p>
                    </div>
                  </td>
                </tr>
              </template>
              <tr v-if="store.posts.length === 0">
                <td colspan="6" class="text-center">Chưa có bài viết nào.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
