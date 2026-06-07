<script setup>
import ProductVisual from './ProductVisual.vue'
import { useCart } from '../store/cart'
import { formatCurrency } from '../utils/format'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const { addToCart } = useCart()
</script>

<template>
  <article class="product-card">
    <RouterLink :to="`/products/${props.product.slug}`" class="product-image-link" :aria-label="`View ${props.product.name}`">
      <ProductVisual :product="props.product" />
    </RouterLink>

    <div class="product-card-body">
      <div class="product-meta">
        <span>{{ props.product.year }} · {{ props.product.category }}</span>
        <span>★ {{ props.product.rating }}</span>
      </div>
      <RouterLink :to="`/products/${props.product.slug}`" class="product-title">{{ props.product.name }}</RouterLink>
      <p>{{ props.product.short }}</p>
      <div class="color-row" aria-hidden="true">
        <span v-for="(swatch, index) in props.product.swatches" :key="`${props.product.id}-${index}`" :style="{ background: swatch }"></span>
      </div>
      <div class="product-card-footer">
        <div>
          <strong>{{ formatCurrency(props.product.price) }}</strong>
          <span>{{ formatCurrency(props.product.oldPrice) }}</span>
        </div>
        <button class="small-btn" type="button" @click="addToCart(props.product)">Add</button>
      </div>
    </div>
  </article>
</template>
