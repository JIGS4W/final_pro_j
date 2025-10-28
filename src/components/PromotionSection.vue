<template>
  <section class="promotion-section">
    <!-- <h2>โปรโมชั่นพิเศษ</h2> -->
    <div class="promotion-grid">
      <div
        v-for="promo in promotions"
        :key="promo.id"
        class="promo-card"
        @click="$emit('click', promo)"
      >
        <img :src="promo.image" :alt="promo.name" />
        <p class="promo-name">{{ promo.name }}</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "PromotionSection",
  data() {
    return {
      promotions: [
        { id: 1, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/1.png" },
        { id: 2, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/2.png" },
        { id: 3, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/3.png" },
        { id: 4, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/4.png" },
        { id: 5, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/5.png" },
        { id: 6, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/6.png" },
        { id: 7, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/7.png" },
        { id: 8, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/8.png" },
        { id: 9, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/9.png" },
        { id: 10, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/10.png" },
        { id: 11, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/11.png" },
        { id: 12, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/promotion/12.png" },
      ],
    };
  },
};
</script>


<style scoped>
.promotion-section {
  padding: 2rem 0;
  text-align: center;
  max-width: 900px; /* กำหนดความกว้างเท่ากับ Recently Sold/Trending */
  margin: 0 auto;

  /* background-color: #ea3f3f; ✅ เพิ่มพื้นหลังสีอ่อน */
  border-radius: 12px;        /* ✅ เพิ่มมุมโค้งมน (ถ้าต้องการ) */
  padding: 2rem;              /* ✅ เพิ่ม padding รอบๆ ให้สวย */
}

.promotion-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr); /* แถวละ 6 */
  gap: 1.5rem; /* เพิ่มระยะห่างระหว่างโปรโมชั่น */
}

.promo-card {
  cursor: pointer;
  transition: transform 0.3s;
}
.promo-card:hover {
  transform: scale(1.05);
}

.promo-card img {
  width: 70%;          /* ลดขนาดวงกลม */
  height: auto;         /* กำหนดให้เป็นวงกลมขนาดเล็ก */
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin: 0 auto;       /* กึ่งกลางในแต่ละช่อง */
}

</style>
