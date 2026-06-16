<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { store } from '../../store'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMsg = ref('')
const loading = ref(false)

const handleLogin = () => {
  errorMsg.value = ''
  if (!email.value || !password.value) {
    errorMsg.value = 'Vui lòng nhập đầy đủ email và mật khẩu.'
    return
  }

  loading.value = true
  setTimeout(() => {
    const result = store.login(email.value, password.value)
    loading.value = false
    if (result.success) {
      router.push('/')
    } else {
      errorMsg.value = result.message
    }
  }, 600)
}
</script>

<template>
  <div class="container my-5">
    <div class="row justify-content-center">
      <div class="col-md-6 col-lg-5">
        <div class="card shadow">
          <div class="card-body p-5">
            <h2 class="card-title text-center mb-4">
              <i class="bi bi-box-arrow-in-right me-2 text-primary"></i>Đăng nhập
            </h2>

            <div v-if="errorMsg" class="alert alert-danger alert-dismissible fade show" role="alert">
              <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ errorMsg }}
              <button type="button" class="btn-close" @click="errorMsg = ''"></button>
            </div>

            <form @submit.prevent="handleLogin" novalidate>
              <div class="mb-3">
                <label for="login-email" class="form-label fw-semibold">Email</label>
                <div class="input-group">
                  <span class="input-group-text"><i class="bi bi-envelope"></i></span>
                  <input
                    id="login-email"
                    v-model="email"
                    type="email"
                    class="form-control"
                    placeholder="Nhập email của bạn"
                    autocomplete="email"
                  >
                </div>
              </div>

              <div class="mb-4">
                <label for="login-password" class="form-label fw-semibold">Mật khẩu</label>
                <div class="input-group">
                  <span class="input-group-text"><i class="bi bi-lock"></i></span>
                  <input
                    id="login-password"
                    v-model="password"
                    type="password"
                    class="form-control"
                    placeholder="Nhập mật khẩu"
                    autocomplete="current-password"
                  >
                </div>
              </div>

              <button type="submit" class="btn btn-primary w-100 py-2" :disabled="loading">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
                <i v-else class="bi bi-box-arrow-in-right me-2"></i>
                {{ loading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
              </button>
            </form>

            <hr class="my-4">
            <p class="text-center text-muted small mb-0">
              Chưa có tài khoản?
              <RouterLink to="/register" class="text-primary fw-semibold text-decoration-none">Đăng ký ngay</RouterLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
