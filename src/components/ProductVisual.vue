<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
  large: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="product-visual" :class="{ large }">
    <img class="product-photo" :src="product.image" :alt="product.name" :style="{ objectPosition: product.imagePosition || 'center center' }" />
    <div class="visual-overlay"></div>
    <div class="visual-copy">
      <span>{{ product.badge }}</span>
      <strong>{{ product.category }}</strong>
    </div>
    <div class="spec-card spec-one">
      <span>Power</span>
      <strong>{{ product.power }}</strong>
    </div>
    <div class="spec-card spec-two">
      <span>Drive</span>
      <strong>{{ product.driveType }}</strong>
    </div>
  </div>
</template>
