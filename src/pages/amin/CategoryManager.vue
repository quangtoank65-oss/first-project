<script setup>
import { ref } from 'vue'
import { store } from '../../store'

const isEditing = ref(false)
const currentCategory = ref({ id: null, name: '', description: '' })

const saveCategory = () => {
  if (isEditing.value) {
    const index = store.categories.findIndex(c => c.id === currentCategory.value.id)
    if (index !== -1) {
      store.categories[index] = { ...currentCategory.value }
    }
  } else {
    const newId = store.categories.length > 0 ? Math.max(...store.categories.map(c => c.id)) + 1 : 1
    store.categories.push({ ...currentCategory.value, id: newId })
  }
  resetForm()
}

const editCategory = (category) => {
  currentCategory.value = { ...category }
  isEditing.value = true
}

const deleteCategory = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa danh mục này?')) {
    const index = store.categories.findIndex(c => c.id === id)
    if (index !== -1) {
      store.categories.splice(index, 1)
    }
  }
}

const resetForm = () => {
  isEditing.value = false
  currentCategory.value = { id: null, name: '', description: '' }
}
</script>

<template>
  <div class="card mb-4">
    <div class="card-header d-flex justify-content-between align-items-center">
      <h5 class="mb-0">Quản lý Danh mục</h5>
    </div>
    <div class="card-body">
      <div class="row">
        <!-- Form -->
        <div class="col-md-4">
          <div class="card bg-light">
            <div class="card-body">
              <h6 class="card-title">{{ isEditing ? 'Cập nhật danh mục' : 'Thêm danh mục mới' }}</h6>
              <form @submit.prevent="saveCategory">
                <div class="mb-3">
                  <label class="form-label">Tên danh mục</label>
                  <input type="text" class="form-control" v-model="currentCategory.name" required>
                </div>
                <div class="mb-3">
                  <label class="form-label">Mô tả</label>
                  <textarea class="form-control" v-model="currentCategory.description" rows="3"></textarea>
                </div>
                <button type="submit" class="btn btn-primary me-2">{{ isEditing ? 'Lưu thay đổi' : 'Thêm mới' }}</button>
                <button type="button" class="btn btn-secondary" v-if="isEditing" @click="resetForm">Hủy</button>
              </form>
            </div>
          </div>
        </div>
        
        <!-- Table -->
        <div class="col-md-8">
          <table class="table table-bordered table-hover">
            <thead class="table-dark">
              <tr>
                <th>ID</th>
                <th>Tên danh mục</th>
                <th>Mô tả</th>
                <th width="150">Hành động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="category in store.categories" :key="category.id">
                <td>{{ category.id }}</td>
                <td>{{ category.name }}</td>
                <td>{{ category.description }}</td>
                <td>
                  <button class="btn btn-sm btn-warning me-2" @click="editCategory(category)">Sửa</button>
                  <button class="btn btn-sm btn-danger" @click="deleteCategory(category.id)">Xóa</button>
                </td>
              </tr>
              <tr v-if="store.categories.length === 0">
                <td colspan="4" class="text-center">Chưa có danh mục nào.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
