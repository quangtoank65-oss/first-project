<script setup>
import { RouterLink } from 'vue-router'
import { store } from '../../store'

const handleLogout = () => {
  store.logout()
}
</script>

<template>
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container-fluid">
        <RouterLink to="/" class="navbar-brand">FPoly</RouterLink>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <RouterLink to="/" class="nav-link" active-class="active">Home</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink to="/product" class="nav-link" active-class="active">Products</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink to="/blog" class="nav-link" active-class="active">Blog</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink to="/contact" class="nav-link" active-class="active">Contact</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink to="/about" class="nav-link" active-class="active">About</RouterLink>
        </li>
      </ul>
      <div class="d-flex align-items-center gap-3">


        <div class="d-flex align-items-center gap-2">
          <template v-if="!store.currentUser">
          <RouterLink to="/login" class="btn btn-outline-primary btn-sm">
            <i class="bi bi-box-arrow-in-right me-1"></i>Đăng nhập
          </RouterLink>
          <RouterLink to="/register" class="btn btn-primary btn-sm">
            <i class="bi bi-person-plus me-1"></i>Đăng ký
          </RouterLink>
        </template>
        <div v-else class="dropdown">
          <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2" style="width: 32px; height: 32px; font-size: 14px; font-weight: bold;">
              {{ store.currentUser.name.charAt(0).toUpperCase() }}
            </div>
            {{ store.currentUser.name }}
          </a>
          <ul class="dropdown-menu dropdown-menu-end">
            <li><RouterLink class="dropdown-item" to="/profile"><i class="bi bi-person me-2"></i>Hồ sơ cá nhân</RouterLink></li>
            <li v-if="store.currentUser.role === 'admin'"><RouterLink class="dropdown-item" to="/admin/dashboard"><i class="bi bi-shield-lock me-2"></i>Trang quản trị (Admin)</RouterLink></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item text-danger" href="#" @click.prevent="handleLogout"><i class="bi bi-box-arrow-right me-2"></i>Đăng xuất</a></li>
          </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</nav>
</template>