<script setup>
import CartSummary from '../components/CartSummary.vue'
import ProductVisual from '../components/ProductVisual.vue'
import { useCart } from '../store/cart'
import { formatCurrency } from '../utils/format'

const { state, updateQuantity, removeFromCart, clearCart } = useCart()
</script>

<template>
  <section class="page-hero compact">
    <div class="container">
      <span class="eyebrow">Cart</span>
      <h1>Your garage</h1>
      <p>Review selected vehicles, adjust quantity, and continue to a demo checkout designed as part of the UX/UI concept.</p>
    </div>
  </section>

  <section class="section container">
    <div v-if="state.items.length" class="cart-layout">
      <div class="cart-list">
        <div class="cart-list-header">
          <h2>Selected cars</h2>
          <button type="button" class="text-button" @click="clearCart">Clear cart</button>
        </div>

        <article v-for="item in state.items" :key="item.id" class="cart-item">
          <ProductVisual :product="item" />
          <div class="cart-item-info">
            <span>{{ item.year }} · {{ item.category }}</span>
            <h3>{{ item.name }}</h3>
            <p>{{ formatCurrency(item.price) }} each</p>
          </div>
          <div class="quantity-control">
            <label :for="`qty-${item.id}`">Qty</label>
            <input :id="`qty-${item.id}`" :value="item.quantity" type="number" min="1" @input="updateQuantity(item.id, $event.target.value)" />
          </div>
          <strong>{{ formatCurrency(item.price * item.quantity) }}</strong>
          <button type="button" class="remove-btn" @click="removeFromCart(item.id)">Remove</button>
        </article>
      </div>

      <CartSummary />
    </div>

    <div v-else class="empty-state tall">
      <h2>Cart is empty</h2>
      <p>Add one or more cars to test the shopping and checkout flow.</p>
      <RouterLink to="/products" class="primary-btn">Browse showroom</RouterLink>
    </div>
  </section>
</template>
