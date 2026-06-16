<template>
    <section class="my-5">
        <div class="container">
            <div class="row gy-4">
                <div class="col-lg-6">
                    <h1>Contact Us</h1>
                    <p class="lead text-muted">
                        Chúng tôi luôn sẵn sàng hỗ trợ bạn. Hãy gửi cho chúng tôi tin nhắn và chúng tôi sẽ phản hồi trong thời gian sớm nhất.
                    </p>
                    <ul class="list-unstyled">
                        <li class="mb-2"><strong>Địa chỉ:</strong> 123 Nguyễn Huệ, Quận 1, TP.HCM</li>
                        <li class="mb-2"><strong>Điện thoại:</strong> 0123 456 789</li>
                        <li class="mb-2"><strong>Email:</strong> support@coffeeexample.com</li>
                    </ul>
                    <div class="card border-0 shadow-sm p-4">
                        <h5>Giờ làm việc</h5>
                        <p class="mb-1">Thứ 2 - Thứ 6: 08:00 - 18:00</p>
                        <p>Thứ 7 - Chủ nhật: 09:00 - 16:00</p>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="card shadow-sm p-4">
                        <h2 class="h4 mb-4">Gửi tin nhắn cho chúng tôi</h2>
                        <form>
                            <div class="mb-3">
                                <label for="contactName" class="form-label">Tên của bạn</label>
                                <input type="text" id="contactName" class="form-control" placeholder="Nhập tên" />
                            </div>
                            <div class="mb-3">
                                <label for="contactEmail" class="form-label">Email</label>
                                <input type="email" id="contactEmail" class="form-control" placeholder="Nhập email" />
                            </div>
                            <div class="mb-3">
                                <label for="contactMessage" class="form-label">Nội dung</label>
                                <textarea id="contactMessage" class="form-control" rows="5" placeholder="Nhập tin nhắn"></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary">Gửi liên hệ</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>