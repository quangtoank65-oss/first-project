<template>
  <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item .box-banner active">
      <img src="https://i.pinimg.com/564x/9f/f8/d4/9ff8d46793a445dbf8781756aed736f4.jpg" class="d-block w-100 carousel-img" alt="Banner 1">
    </div>
    <div class="carousel-item .box-banner">
      <img src="https://i.pinimg.com/564x/b2/2b/4c/b22b4c4341dc0514ba5126c917839ba7.jpg" class="d-block w-100 carousel-img" alt="Banner 2">
    </div>
    <div class="carousel-item .box-banner ">
      <img src="https://i.pinimg.com/564x/ab/c8/06/abc80650578ef473de92a69aae13c342.jpg" class="d-block w-100 carousel-img" alt="Banner 3">
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
</template>
<style scoped>
.carousel {
        position: relative;
}

.carousel-indicators {
        position: absolute;
        right: 0;
        bottom: 0;
        left: 0;
        z-index: 2;
        display: flex;
        justify-content: center;
        padding: 0;
        margin-right: 15%;
        margin-bottom: 1rem;
        margin-left: 15%;
}

.carousel-inner {
        position: relative;
        width: 100%;
        overflow: hidden;
}

.box-banner {
        height: 600px;
        overflow: hidden;
}

.carousel-img {
        height: 400px;
        object-fit: cover;
        object-position: center;
}
</style>