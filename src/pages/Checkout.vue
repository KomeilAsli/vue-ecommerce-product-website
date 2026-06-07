<script setup>
import { computed, reactive, ref } from 'vue'
import CartSummary from '../components/CartSummary.vue'
import { useCart } from '../store/cart'

const { state, clearCart } = useCart()
const orderPlaced = ref(false)

const form = reactive({
  name: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  payment: 'card',
})

const isFormReady = computed(() =>
  form.name && form.email && form.address && form.city && form.postalCode && state.items.length
)

const placeOrder = () => {
  if (!isFormReady.value) return
  orderPlaced.value = true
  clearCart()
}
</script>

<template>
  <section class="page-hero compact">
    <div class="container">
      <span class="eyebrow">Checkout</span>
      <h1>Secure your order</h1>
      <p>This checkout flow is designed to demonstrate layout structure, clear form grouping, and a polished order confirmation experience.</p>
    </div>
  </section>

  <section class="section container">
    <div v-if="orderPlaced" class="success-state">
      <div class="success-icon">✓</div>
      <h2>Order placed</h2>
      <p>Your demo order has been completed successfully. This confirmation state is included as part of the front-end UX demonstration.</p>
      <RouterLink to="/products" class="primary-btn">Continue shopping</RouterLink>
    </div>

    <div v-else-if="state.items.length" class="checkout-layout">
      <form class="checkout-form" @submit.prevent="placeOrder">
        <div class="form-section">
          <h2>Contact</h2>
          <div class="form-grid two">
            <label>
              Full name
              <input v-model="form.name" type="text" placeholder="Komeil Asli" required />
            </label>
            <label>
              Email
              <input v-model="form.email" type="email" placeholder="hello@example.com" required />
            </label>
          </div>
        </div>

        <div class="form-section">
          <h2>Delivery</h2>
          <label>
            Address
            <input v-model="form.address" type="text" placeholder="Street and number" required />
          </label>
          <div class="form-grid two">
            <label>
              City
              <input v-model="form.city" type="text" placeholder="Västerås" required />
            </label>
            <label>
              Postal code
              <input v-model="form.postalCode" type="text" placeholder="000 00" required />
            </label>
          </div>
        </div>

        <div class="form-section">
          <h2>Payment</h2>
          <div class="payment-options">
            <label :class="{ active: form.payment === 'card' }">
              <input v-model="form.payment" type="radio" value="card" /> Card
            </label>
            <label :class="{ active: form.payment === 'invoice' }">
              <input v-model="form.payment" type="radio" value="invoice" /> Invoice
            </label>
          </div>
        </div>

        <button class="primary-btn full" type="submit" :disabled="!isFormReady">Place demo order</button>
        <p class="form-note">No real payment is processed. This project is intended for portfolio presentation.</p>
      </form>

      <CartSummary />
    </div>

    <div v-else class="empty-state tall">
      <h2>No items</h2>
      <p>Add one or more cars to your cart before visiting checkout.</p>
      <RouterLink to="/products" class="primary-btn">Go to showroom</RouterLink>
    </div>
  </section>
</template>
