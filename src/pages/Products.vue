<script setup>
import { computed, ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { categories, products } from '../data/products'

const selectedCategory = ref('All')
const sortBy = ref('featured')
const search = ref('')
const viewMode = ref('grid')

const filteredProducts = computed(() => {
  let result = [...products]

  if (selectedCategory.value !== 'All') {
    result = result.filter((product) => product.category === selectedCategory.value)
  }

  if (search.value.trim()) {
    const searchTerm = search.value.toLowerCase()
    result = result.filter((product) =>
      [product.name, product.category, String(product.year)].some((value) =>
        value.toLowerCase().includes(searchTerm)
      )
    )
  }

  if (sortBy.value === 'price-low') result.sort((a, b) => a.price - b.price)
  if (sortBy.value === 'price-high') result.sort((a, b) => b.price - a.price)
  if (sortBy.value === 'rating') result.sort((a, b) => b.rating - a.rating)
  if (sortBy.value === 'year-new') result.sort((a, b) => b.year - a.year)

  return result
})
</script>

<template>
  <section class="page-hero compact">
    <div class="container page-hero-grid">
      <div>
        <span class="eyebrow">Showroom</span>
        <h1>Sport cars</h1>
        <p>Explore the archive, filter by category, and compare a curated set of high-impact product cards built to feel more like a premium retail experience.</p>
      </div>
      <div class="hero-note">
        <strong>{{ filteredProducts.length }}</strong>
        <span>Cars available</span>
      </div>
    </div>
  </section>

  <section class="section container">
    <div class="shop-toolbar">
      <div class="search-box">
        <label for="product-search">Search</label>
        <input id="product-search" v-model="search" type="search" placeholder="Search AMG, BMW, Mustang..." />
      </div>
      <div class="sort-box">
        <label for="sort">Sort</label>
        <select id="sort" v-model="sortBy">
          <option value="featured">Featured</option>
          <option value="year-new">Newest year</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>
      <div class="view-toggle" aria-label="View mode">
        <button type="button" :class="{ active: viewMode === 'grid' }" @click="viewMode = 'grid'">Grid</button>
        <button type="button" :class="{ active: viewMode === 'compact' }" @click="viewMode = 'compact'">Compact</button>
      </div>
    </div>

    <div class="filter-pills" aria-label="Product categories">
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        :class="{ active: selectedCategory === category }"
        @click="selectedCategory = category"
      >
        {{ category }}
      </button>
    </div>

    <div v-if="filteredProducts.length" class="product-grid archive-grid" :class="{ compact: viewMode === 'compact' }">
      <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
    </div>

    <div v-else class="empty-state">
      <h2>No cars found</h2>
      <p>Try a different category or search keyword.</p>
      <button type="button" class="secondary-btn" @click="search = ''; selectedCategory = 'All'">Reset</button>
    </div>
  </section>
</template>
