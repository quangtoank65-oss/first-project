<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { store } from '../../store'

const router = useRouter()
const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMsg = ref('')
const loading = ref(false)

const handleRegister = () => {
  errorMsg.value = ''

  if (!name.value.trim()) {
    errorMsg.value = 'Vui lòng nhập họ và tên.'
    return
  }
  if (!email.value.trim()) {
    errorMsg.value = 'Vui lòng nhập email.'
    return
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.value.trim())) {
    errorMsg.value = 'Vui lòng nhập email hợp lệ (phải có @ và tên miền).'
    return
  }
  if (!password.value || password.value.length < 6) {
    errorMsg.value = 'Mật khẩu phải có ít nhất 6 ký tự.'
    return
  }
  if (password.value !== confirmPassword.value) {
    errorMsg.value = 'Xác nhận mật khẩu không khớp.'
    return
  }

  loading.value = true
  setTimeout(() => {
    const result = store.register(name.value.trim(), email.value.trim(), password.value)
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
              <i class="bi bi-person-plus me-2 text-success"></i>Đăng ký
            </h2>

            <div v-if="errorMsg" class="alert alert-danger alert-dismissible fade show" role="alert">
              <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ errorMsg }}
              <button type="button" class="btn-close" @click="errorMsg = ''"></button>
            </div>

            <form @submit.prevent="handleRegister" novalidate>
              <div class="mb-3">
                <label for="reg-name" class="form-label fw-semibold">Họ và tên</label>
                <div class="input-group">
                  <span class="input-group-text"><i class="bi bi-person"></i></span>
                  <input
                    id="reg-name"
                    v-model="name"
                    type="text"
                    class="form-control"
                    placeholder="Nhập họ và tên"
                    autocomplete="name"
                  >
                </div>
              </div>

              <div class="mb-3">
                <label for="reg-email" class="form-label fw-semibold">Email</label>
                <div class="input-group">
                  <span class="input-group-text"><i class="bi bi-envelope"></i></span>
                  <input
                    id="reg-email"
                    v-model="email"
                    type="email"
                    class="form-control"
                    placeholder="Nhập email"
                    autocomplete="email"
                  >
                </div>
              </div>

              <div class="mb-3">
                <label for="reg-password" class="form-label fw-semibold">Mật khẩu</label>
                <div class="input-group">
                  <span class="input-group-text"><i class="bi bi-lock"></i></span>
                  <input
                    id="reg-password"
                    v-model="password"
                    type="password"
                    class="form-control"
                    placeholder="Ít nhất 6 ký tự"
                    autocomplete="new-password"
                  >
                </div>
              </div>

              <div class="mb-4">
                <label for="reg-confirm" class="form-label fw-semibold">Xác nhận mật khẩu</label>
                <div class="input-group">
                  <span class="input-group-text"><i class="bi bi-lock-fill"></i></span>
                  <input
                    id="reg-confirm"
                    v-model="confirmPassword"
                    type="password"
                    class="form-control"
                    :class="{ 'is-invalid': confirmPassword && confirmPassword !== password }"
                    placeholder="Nhập lại mật khẩu"
                    autocomplete="new-password"
                  >
                  <div class="invalid-feedback">Mật khẩu không khớp.</div>
                </div>
              </div>

              <button type="submit" class="btn btn-success w-100 py-2" :disabled="loading">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
                <i v-else class="bi bi-person-check me-2"></i>
                {{ loading ? 'Đang đăng ký...' : 'Đăng ký' }}
              </button>
            </form>

            <hr class="my-4">
            <p class="text-center text-muted small mb-0">
              Đã có tài khoản?
              <RouterLink to="/login" class="text-primary fw-semibold text-decoration-none">Đăng nhập ngay</RouterLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
