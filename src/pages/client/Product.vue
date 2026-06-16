<script setup>
import { ref, computed } from 'vue'

import { store } from '../../store'

const searchTerm = ref('')
const query = ref('')

const products = computed(() => store.products)

const filteredProducts = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return products.value
  return products.value.filter(p => p.title.toLowerCase().includes(q))
})

const handleSearch = () => {
  query.value = searchTerm.value
}

const clearFilters = () => {
  searchTerm.value = ''
  query.value = ''
}
</script>

<template>
  <div class="row mt-5">
    <div class="col-3">
      <!-- List group 1: Search + Categories -->
      <div class="card border-0 shadow-sm mb-3">
        <div class="card-header fw-bold text-white" style="background:#2d8a4e">
          🔍 Tìm kiếm
        </div>
        <div class="card-body">
          <div class="d-flex gap-2">
            <input v-model="searchTerm" @keyup.enter="handleSearch" class="form-control" type="text" placeholder="Tìm kiếm cà phê..." />
            <button class="btn btn-primary" @click="handleSearch">Tìm kiếm</button>
          </div>
        </div>
      </div>

      <!-- List group 2: Categories -->
      <div class="card border-0 shadow-sm mb-3">
        <div class="card-header fw-bold text-white" style="background:#e6a817">
          🗂️ Danh mục
        </div>
        <div class="card-body p-2">
          <div class="list-group list-group-flush">
            <a href="#" class="list-group-item list-group-item-action active">Rang đậm</a>
            <a href="#" class="list-group-item list-group-item-action">Rang vừa</a>
            <a href="#" class="list-group-item list-group-item-action">Rang nhạt</a>
            <a href="#" class="list-group-item list-group-item-action">Espresso</a>
            <a href="#" class="list-group-item list-group-item-action">Cà phê không caffeine</a>
            <a href="#" class="list-group-item list-group-item-action">Cà phê nguyên bản</a>
            <a href="#" class="list-group-item list-group-item-action disabled" tabindex="-1" aria-disabled="true">Cà phê hương vị</a>
          </div>
        </div>
      </div>

      <!-- List group 3: Price -->
      <div class="mt-3">
        <div class="card border-0 shadow-sm">
          <div class="card-header fw-bold text-white" style="background:#e6a817">
            💰 Giá cả
          </div>
          <div class="card-body">
            <div class="d-flex gap-2 mb-3">
              <input class="form-control form-control-sm" type="number" placeholder="Tối thiểu" />
              <input class="form-control form-control-sm" type="number" placeholder="Tối đa" />
            </div>
            <button class="btn btn-outline-secondary w-100" @click="clearFilters">Xóa bộ lọc</button>
          </div>
        </div>
      </div>

    </div>

    <div class="col-9">
      <div class="row">
        <div class="col-md-4 mb-4" v-for="product in filteredProducts" :key="product.id">
          <div class="card h-100 shadow-sm border-0">
            <img :src="product.image" class="card-img-top w-100 object-fit-cover" style="height: 250px;" :alt="product.title">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{ product.title }}</h5>
              <p class="card-text flex-grow-1">{{ product.description }}</p>
              <div class="mt-auto">
                <RouterLink :to="`/product/${product.id}`" class="btn btn-primary">Xem chi tiết</RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>