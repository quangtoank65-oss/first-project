<script setup>
import { store } from '../../store'

const toggleLock = (user) => {
  if (user.role === 'admin') {
    alert('Không thể khóa tài khoản Admin!')
    return
  }
  user.isLocked = !user.isLocked
}
</script>

<template>
  <div class="card mb-4">
    <div class="card-header">
      <h5 class="mb-0">Quản lý Người dùng</h5>
    </div>
    <div class="card-body">
      <table class="table table-bordered table-hover align-middle">
        <thead class="table-dark">
          <tr>
            <th>ID</th>
            <th>Tên đăng nhập</th>
            <th>Họ và tên</th>
            <th>Quyền</th>
            <th>Trạng thái</th>
            <th width="150">Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in store.users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.username }}</td>
            <td>{{ user.name }}</td>
            <td>
              <span class="badge" :class="user.role === 'admin' ? 'bg-danger' : 'bg-primary'">
                {{ user.role.toUpperCase() }}
              </span>
            </td>
            <td>
              <span class="badge" :class="user.isLocked ? 'bg-secondary' : 'bg-success'">
                {{ user.isLocked ? 'Đã khóa' : 'Hoạt động' }}
              </span>
            </td>
            <td>
              <button 
                class="btn btn-sm" 
                :class="user.isLocked ? 'btn-success' : 'btn-danger'" 
                @click="toggleLock(user)"
                :disabled="user.role === 'admin'"
              >
                {{ user.isLocked ? 'Mở khóa' : 'Khóa User' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
