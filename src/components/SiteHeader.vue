<script setup>
import { ref } from 'vue'
import { useCart } from '../store/cart'

const isOpen = ref(false)
const { itemCount } = useCart()

const closeMenu = () => {
  isOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <nav class="nav container" aria-label="Main navigation">
      <RouterLink to="/" class="brand" @click="closeMenu">
        <span class="brand-mark">VA</span>
        <span>Veloce Atelier</span>
      </RouterLink>

      <button class="menu-toggle" type="button" :aria-expanded="isOpen" aria-label="Toggle navigation" @click="isOpen = !isOpen">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div class="nav-links" :class="{ open: isOpen }">
        <RouterLink to="/" @click="closeMenu">Home</RouterLink>
        <RouterLink to="/products" @click="closeMenu">Showroom</RouterLink>
        <RouterLink to="/cart" class="cart-link" @click="closeMenu">
          Cart <span>{{ itemCount }}</span>
        </RouterLink>
        <RouterLink to="/checkout" class="nav-cta" @click="closeMenu">Checkout</RouterLink>
      </div>
    </nav>
  </header>
</template>
