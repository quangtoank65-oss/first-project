<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import Banner from './Banner.vue';
import { store } from '../../store';

const products = computed(() => store.products.slice(0, 8)); // Get first 8 products for featured
</script>

<template>
<div>
  <Banner></Banner>
</div>
    <div class="d-flex align-items-center justify-content-between">
        <h4 class="my-3">SẢN PHẨM NỔI BẬT</h4>
        <RouterLink to="/product" class="btn btn-outline-success btn-sm">XEM TẤT CẢ</RouterLink>
    </div>

    <div class="row">
        <div class="col-xl-3 col-md-4 mt-3" v-for="product in products" :key="product.id">
            <div class="card h-100">
                <div class="box-product">
                    <img :src="product.image" class="card-img-top img-fit-contain" :alt="product.title">
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">{{ product.title }}</h5>
                    <p class="card-text flex-grow-1">{{ product.description }}</p>
                    <div class="mt-auto">
                        <RouterLink :to="`/product/${product.id}`" class="btn btn-outline-success btn-sm">Xem chi tiết</RouterLink>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.box-product {
    height: 300px;
    overflow: hidden;
}

.img-fit-contain {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.box-slider {
    height: 400px;
    overflow: hidden;
}

.two-line-ellipsis {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
}
</style>