<script setup>
import { ref } from 'vue'
import { useCart } from '../store/cart'
import { formatCurrency } from '../utils/format'

const discountInput = ref('')
const { subtotal, discount, shipping, tax, total, applyDiscount, state } = useCart()

const submitDiscount = () => {
  applyDiscount(discountInput.value)
}
</script>

<template>
  <aside class="summary-card">
    <h2>Order</h2>
    <div class="summary-row">
      <span>Subtotal</span>
      <strong>{{ formatCurrency(subtotal) }}</strong>
    </div>
    <div class="summary-row discount">
      <span>Discount</span>
      <strong>- {{ formatCurrency(discount) }}</strong>
    </div>
    <div class="summary-row">
      <span>Delivery</span>
      <strong>{{ shipping === 0 ? 'Free' : formatCurrency(shipping) }}</strong>
    </div>
    <div class="summary-row">
      <span>Tax</span>
      <strong>{{ formatCurrency(tax) }}</strong>
    </div>

    <form class="discount-form" @submit.prevent="submitDiscount">
      <label for="discount">Promo code</label>
      <div>
        <input id="discount" v-model="discountInput" type="text" placeholder="Try VELOCITY10" />
        <button type="submit">Apply</button>
      </div>
      <small v-if="state.discountCode === 'VELOCITY10'">Promo code applied.</small>
    </form>

    <div class="summary-total">
      <span>Total</span>
      <strong>{{ formatCurrency(total) }}</strong>
    </div>

    <RouterLink to="/checkout" class="primary-btn full">Checkout</RouterLink>
  </aside>
</template>
