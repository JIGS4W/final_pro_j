<template>
  <div>
    <Banner />
    <BrandLogos @filter="filterBrand" />

    <section class="products-section">
      <h2>Recently Sold</h2>
      <div class="products-row">
        <ProductCard
          v-for="p in recentProducts"
          :key="p.id"
          :product="p"
        />
      </div>
    </section>
  </div>
</template>

<script>
import Banner from "../components/Banner.vue";
import BrandLogos from "../components/BrandLogos.vue";
import ProductCard from "../components/ProductCard.vue";
import { products } from "../stores/products";

export default {
  components: { Banner, BrandLogos, ProductCard },
  computed: {
    recentProducts() {
      return products.slice(0, 6);
    },
  },
  methods: {
    filterBrand(brand) {
      this.$router.push({ path: "/products", query: { brand } });
    },
  },
};
</script>
