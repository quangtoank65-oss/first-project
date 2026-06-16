<script setup>
import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <div class="d-flex" style="min-height: 100vh;">
    <!-- Sidebar -->
    <div class="bg-dark text-white p-3" style="width: 250px;">
      <h3 class="mb-4 text-center">Admin Panel</h3>
      <ul class="nav flex-column">
        <li class="nav-item mb-2">
          <RouterLink to="/admin/dashboard" class="nav-link text-white" active-class="active bg-primary rounded">Dashboard</RouterLink>
        </li>
        <li class="nav-item mb-2">
          <RouterLink to="/admin/categories" class="nav-link text-white" active-class="active bg-primary rounded">Quản lý danh mục</RouterLink>
        </li>
        <li class="nav-item mb-2">
          <RouterLink to="/admin/posts" class="nav-link text-white" active-class="active bg-primary rounded">Quản lý bài viết</RouterLink>
        </li>
        <li class="nav-item mb-2">
          <RouterLink to="/admin/users" class="nav-link text-white" active-class="active bg-primary rounded">Quản lý Users</RouterLink>
        </li>
        <li class="nav-item mt-4">
          <RouterLink to="/" class="nav-link text-warning">Về trang Client</RouterLink>
        </li>
      </ul>
    </div>
    
    <!-- Main content -->
    <div class="flex-grow-1 bg-light">
      <nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom p-3 mb-4">
        <div class="container-fluid">
          <span class="navbar-brand mb-0 h1">Quản trị hệ thống</span>
        </div>
      </nav>
      
      <div class="container-fluid px-4">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>