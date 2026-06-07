<script setup>
import { computed, ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductVisual from '../components/ProductVisual.vue'
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'
import { useCart } from '../store/cart'
import { formatCurrency } from '../utils/format'

const route = useRoute()
const router = useRouter()
const quantity = ref(1)
const justAdded = ref(false)
const selectedTrim = ref('')
const { addToCart } = useCart()

const product = computed(() => products.find((item) => item.slug === route.params.slug))
const relatedProducts = computed(() => products.filter((item) => item.id !== product.value?.id).slice(0, 3))

watchEffect(() => {
  if (product.value?.trims?.length) {
    selectedTrim.value = product.value.trims[0]
  }
})

const addProduct = () => {
  if (!product.value) return
  addToCart(product.value, quantity.value)
  justAdded.value = true
  setTimeout(() => {
    justAdded.value = false
  }, 1800)
}

if (!product.value) {
  router.replace('/products')
}
</script>

<template>
  <section v-if="product" class="section container product-details">
    <div class="details-gallery">
      <span class="product-badge">{{ product.badge }}</span>
      <ProductVisual :product="product" large />
    </div>

    <div class="details-content">
      <RouterLink to="/products" class="text-link">← Back</RouterLink>
      <span class="eyebrow">{{ product.year }} · {{ product.category }}</span>
      <h1>{{ product.name }}</h1>
      <p class="details-description">{{ product.description }}</p>
      <div class="rating-line">
        <span>★ {{ product.rating }}</span>
        <span>{{ product.mileage }}</span>
        <span>{{ product.stock }}</span>
      </div>

      <div class="price-line">
        <strong>{{ formatCurrency(product.price) }}</strong>
        <span>{{ formatCurrency(product.oldPrice) }}</span>
      </div>

      <div class="fitment-box">
        <label>Select trim</label>
        <div>
          <button v-for="option in product.trims" :key="option" type="button" :class="{ active: selectedTrim === option }" @click="selectedTrim = option">
            {{ option }}
          </button>
        </div>
        <small>Selected trim: {{ selectedTrim }}</small>
      </div>

      <div class="feature-list">
        <div>{{ product.power }}</div>
        <div>{{ product.driveType }}</div>
        <div>{{ product.transmission }}</div>
        <div>{{ product.mileage }}</div>
        <div v-for="feature in product.features" :key="feature">{{ feature }}</div>
      </div>

      <div class="buy-panel">
        <label for="quantity">Qty</label>
        <input id="quantity" v-model="quantity" type="number" min="1" max="3" />
        <button type="button" class="primary-btn" @click="addProduct">Add to cart</button>
      </div>
      <p v-if="justAdded" class="success-message">Added to cart.</p>
    </div>
  </section>

  <section class="section muted-section">
    <div class="container">
      <div class="section-heading split">
        <div>
          <span class="eyebrow">Similar cars</span>
          <h2>You may like</h2>
        </div>
      </div>
      <div class="product-grid">
        <ProductCard v-for="item in relatedProducts" :key="item.id" :product="item" />
      </div>
    </div>
  </section>
</template>
