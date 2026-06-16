<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
    <footer class="bg-dark text-white pt-5 pb-3">
        <div class="container">
            <div class="row">
                <div class="col-lg-4 col-md-6 mb-4">
                    <h5 class="fw-bold mb-3 text-warning">FPoly Coffee</h5>
                    <p class="text-light">Mang đến cho bạn những trải nghiệm cà phê tuyệt vời nhất với hương vị nguyên bản và chất lượng hàng đầu. Khơi nguồn sáng tạo mỗi ngày.</p>
                    <div class="d-flex gap-3 mt-3">
                        <a href="#" class="text-white fs-4"><i class="bi bi-facebook"></i></a>
                        <a href="#" class="text-white fs-4"><i class="bi bi-instagram"></i></a>
                        <a href="#" class="text-white fs-4"><i class="bi bi-twitter"></i></a>
                    </div>
                </div>
                
                <div class="col-lg-2 col-md-6 mb-4">
                    <h5 class="fw-bold mb-3">Liên kết</h5>
                    <ul class="list-unstyled">
                        <li class="mb-2"><RouterLink to="/" class="text-light text-decoration-none hover-white">Trang chủ</RouterLink></li>
                        <li class="mb-2"><RouterLink to="/product" class="text-light text-decoration-none hover-white">Sản phẩm</RouterLink></li>
                        <li class="mb-2"><RouterLink to="/blog" class="text-light text-decoration-none hover-white">Tin tức</RouterLink></li>
                        <li class="mb-2"><RouterLink to="/contact" class="text-light text-decoration-none hover-white">Liên hệ</RouterLink></li>
                    </ul>
                </div>
                
                <div class="col-lg-3 col-md-6 mb-4">
                    <h5 class="fw-bold mb-3">Chính sách</h5>
                    <ul class="list-unstyled">
                        <li class="mb-2"><a href="#" class="text-light text-decoration-none hover-white">Chính sách bảo mật</a></li>
                        <li class="mb-2"><a href="#" class="text-light text-decoration-none hover-white">Điều khoản sử dụng</a></li>
                        <li class="mb-2"><a href="#" class="text-light text-decoration-none hover-white">Chính sách đổi trả</a></li>
                        <li class="mb-2"><a href="#" class="text-light text-decoration-none hover-white">Phương thức thanh toán</a></li>
                    </ul>
                </div>
                
                <div class="col-lg-3 col-md-6 mb-4">
                    <h5 class="fw-bold mb-3">Liên hệ</h5>
                    <ul class="list-unstyled text-light">
                        <li class="mb-2"><i class="bi bi-geo-alt me-2 text-warning"></i>Toà nhà FPT Polytechnic, P. Trịnh Văn Bô, Nam Từ Liêm, Hà Nội</li>
                        <li class="mb-2"><i class="bi bi-telephone me-2 text-warning"></i>0123 456 789</li>
                        <li class="mb-2"><i class="bi bi-envelope me-2 text-warning"></i>contact@fpoly.edu.vn</li>
                    </ul>
                </div>
            </div>
            
            <hr class="border-secondary mt-4 mb-3">
            
            <div class="text-center text-light small">
                <p class="mb-0">Copyright © 2026 FPoly Coffee - All Rights Reserved</p>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.hover-white:hover {
    color: white !important;
    transition: color 0.3s ease;
}
</style>