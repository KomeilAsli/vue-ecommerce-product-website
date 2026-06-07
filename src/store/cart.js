import { reactive, computed } from 'vue'

const state = reactive({
  items: [],
  discountCode: '',
})

export function useCart() {
  const addToCart = (product, quantity = 1) => {
    const existing = state.items.find((item) => item.id === product.id)

    if (existing) {
      existing.quantity += quantity
      return
    }

    state.items.push({ ...product, quantity })
  }

  const removeFromCart = (productId) => {
    state.items = state.items.filter((item) => item.id !== productId)
  }

  const updateQuantity = (productId, quantity) => {
    const item = state.items.find((product) => product.id === productId)
    if (!item) return
    item.quantity = Math.max(1, Number(quantity))
  }

  const clearCart = () => {
    state.items = []
    state.discountCode = ''
  }

  const applyDiscount = (code) => {
    state.discountCode = code.trim().toUpperCase()
  }

  const subtotal = computed(() =>
    state.items.reduce((total, item) => total + item.price * item.quantity, 0)
  )

  const discount = computed(() => (state.discountCode === 'VELOCITY10' ? subtotal.value * 0.1 : 0))
  const shipping = computed(() => (subtotal.value > 150 || subtotal.value === 0 ? 0 : 14))
  const tax = computed(() => (subtotal.value - discount.value) * 0.12)
  const total = computed(() => subtotal.value - discount.value + shipping.value + tax.value)
  const itemCount = computed(() => state.items.reduce((total, item) => total + item.quantity, 0))

  return {
    state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyDiscount,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    itemCount,
  }
}
