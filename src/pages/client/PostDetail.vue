<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { store } from '../../store'

const route = useRoute()
const router = useRouter()
const postId = Number(route.params.id)

const post = computed(() => store.posts.find(p => p.id === postId))

const newComment = ref('')
const editingCommentId = ref(null)
const editCommentContent = ref('')
const replyingToId = ref(null)
const replyContent = ref('')

const toggleLike = () => {
  if (!post.value) return
  const currentUserId = store.currentUser.id
  const index = post.value.likes.indexOf(currentUserId)
  if (index === -1) {
    post.value.likes.push(currentUserId)
  } else {
    post.value.likes.splice(index, 1)
  }
}

const isLiked = computed(() => {
  return post.value ? post.value.likes.includes(store.currentUser.id) : false
})

const addComment = () => {
  if (newComment.value.trim() === '') return
  const newId = Date.now() // Mock ID
  post.value.comments.push({
    id: newId,
    userId: store.currentUser.id,
    userName: store.currentUser.name,
    content: newComment.value,
    replies: []
  })
  newComment.value = ''
}

const deleteComment = (commentId) => {
  if (confirm('Xóa bình luận này?')) {
    const index = post.value.comments.findIndex(c => c.id === commentId)
    if (index !== -1) {
      post.value.comments.splice(index, 1)
    }
  }
}

const startEdit = (comment) => {
  editingCommentId.value = comment.id
  editCommentContent.value = comment.content
}

const saveEdit = (comment) => {
  comment.content = editCommentContent.value
  editingCommentId.value = null
}

const deleteReply = (comment, replyId) => {
  if (confirm('Xóa phản hồi này?')) {
    const index = comment.replies.findIndex(r => r.id === replyId)
    if (index !== -1) {
      comment.replies.splice(index, 1)
    }
  }
}

const startReply = (comment) => {
  replyingToId.value = comment.id
  replyContent.value = ''
}

const addReply = (comment) => {
  if (replyContent.value.trim() === '') return
  const newId = Date.now()
  if (!comment.replies) comment.replies = []
  comment.replies.push({
    id: newId,
    userId: store.currentUser.id,
    userName: store.currentUser.name,
    content: replyContent.value
  })
  replyingToId.value = null
  replyContent.value = ''
}
</script>

<template>
  <div class="container my-4" v-if="post">
    <!-- Nút quay lại -->
    <button class="btn btn-secondary mb-3" @click="router.back()">Quay lại</button>

    <div class="row">
      <!-- Bài viết -->
      <div class="col-lg-8">
        <h1 class="fw-bolder mb-1">{{ post.title }}</h1>
        <div class="text-muted fst-italic mb-2">Đăng bởi {{ post.authorName }}</div>
        
        <figure class="mb-4" v-if="post.image">
          <img class="img-fluid rounded object-fit-cover w-100" style="max-height: 400px;" :src="post.image" :alt="post.title" />
        </figure>
        
        <section class="mb-5">
          <div class="fs-5 mb-4 post-content" v-html="post.content"></div>
          
          <button class="btn" :class="isLiked ? 'btn-danger' : 'btn-outline-danger'" @click="toggleLike">
            ♥ {{ isLiked ? 'Đã thích' : 'Thích' }} ({{ post.likes.length }})
          </button>
        </section>
        
        <!-- Bình luận -->
        <section class="mb-5">
          <div class="card bg-light">
            <div class="card-body">
              <!-- Form thêm bình luận -->
              <form class="mb-4" @submit.prevent="addComment">
                <textarea class="form-control mb-2" rows="3" placeholder="Viết bình luận của bạn..." v-model="newComment" required></textarea>
                <button class="btn btn-primary" type="submit">Gửi bình luận</button>
              </form>
              
              <!-- Danh sách bình luận -->
              <div class="d-flex mb-4" v-for="comment in post.comments" :key="comment.id">
                <div class="flex-shrink-0"><div class="bg-secondary rounded-circle" style="width: 50px; height: 50px;"></div></div>
                <div class="ms-3 w-100">
                  <div class="fw-bold">{{ comment.userName }}</div>
                  
                  <!-- Chế độ xem hoặc sửa -->
                  <div v-if="editingCommentId !== comment.id">
                    {{ comment.content }}
                    <div class="mt-2" v-if="comment.userId === store.currentUser.id">
                      <button class="btn btn-sm btn-link p-0 text-warning me-2" @click="startEdit(comment)">Sửa</button>
                      <button class="btn btn-sm btn-link p-0 text-danger" @click="deleteComment(comment.id)">Xóa</button>
                    </div>
                  </div>
                  <div v-else class="mt-2">
                    <textarea class="form-control mb-2" v-model="editCommentContent"></textarea>
                    <button class="btn btn-sm btn-success me-2" @click="saveEdit(comment)">Lưu</button>
                    <button class="btn btn-sm btn-secondary" @click="editingCommentId = null">Hủy</button>
                  </div>

                  <!-- Nút trả lời -->
                  <div class="mt-2">
                    <button class="btn btn-sm btn-outline-primary" @click="startReply(comment)" v-if="replyingToId !== comment.id">Trả lời</button>
                  </div>
                  
                  <!-- Form trả lời -->
                  <div class="mt-3" v-if="replyingToId === comment.id">
                    <form @submit.prevent="addReply(comment)">
                      <textarea class="form-control mb-2" rows="2" placeholder="Nhập trả lời..." v-model="replyContent" required></textarea>
                      <button class="btn btn-sm btn-primary me-2" type="submit">Gửi</button>
                      <button class="btn btn-sm btn-secondary" type="button" @click="replyingToId = null">Hủy</button>
                    </form>
                  </div>

                  <!-- Danh sách trả lời -->
                  <div class="d-flex mt-4" v-for="reply in comment.replies" :key="reply.id">
                    <div class="flex-shrink-0"><div class="bg-secondary rounded-circle" style="width: 40px; height: 40px;"></div></div>
                    <div class="ms-3 w-100">
                      <div class="fw-bold">{{ reply.userName }}</div>
                      
                      <div v-if="editingCommentId !== reply.id">
                        {{ reply.content }}
                        <div class="mt-1" v-if="reply.userId === store.currentUser.id">
                          <button class="btn btn-sm btn-link p-0 text-warning me-2" @click="startEdit(reply)">Sửa</button>
                          <button class="btn btn-sm btn-link p-0 text-danger" @click="deleteReply(comment, reply.id)">Xóa</button>
                        </div>
                      </div>
                      <div v-else class="mt-2">
                        <textarea class="form-control mb-2" v-model="editCommentContent"></textarea>
                        <button class="btn btn-sm btn-success me-2" @click="saveEdit(reply)">Lưu</button>
                        <button class="btn btn-sm btn-secondary" @click="editingCommentId = null">Hủy</button>
                      </div>

                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
      
      <!-- Sidebar placeholder -->
      <div class="col-lg-4">
        <div class="card mb-4">
          <div class="card-header">Thông tin tác giả</div>
          <div class="card-body">
            Đây là bài viết của <strong>{{ post.authorName }}</strong>.
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="container my-4" v-else>
    <h2>Bài viết không tồn tại</h2>
    <button class="btn btn-primary mt-3" @click="router.push('/blog')">Quay lại Blog</button>
  </div>
</template>
