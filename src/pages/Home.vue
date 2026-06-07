<script setup>
import { computed, ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { hero, products } from '../data/products'
import { formatCurrency } from '../utils/format'

const featuredProducts = computed(() => products.slice(0, 4))
const driveMode = ref('Executive')

const collections = [
  {
    name: 'Coupe Edit',
    text: 'Sculpted silhouettes, premium finishes, and grand touring balance.',
  },
  {
    name: 'Track Mood',
    text: 'Sharper visuals, darker stance, and more aggressive performance cues.',
  },
  {
    name: 'Supercar',
    text: 'Statement vehicles curated to elevate the aspiration of the store.',
  },
]

const driveGuide = {
  Executive: {
    label: 'Daily luxury',
    recommendation: products[0],
    description: 'Balanced power, premium comfort, and understated drama for everyday driving.',
  },
  Weekend: {
    label: 'Weekend energy',
    recommendation: products[7],
    description: 'A more emotional color story with lower mileage and a striking presence.',
  },
  Track: {
    label: 'Track-day focus',
    recommendation: products[1],
    description: 'Built for drivers who want sharper visuals, louder intent, and stronger performance cues.',
  },
}
</script>

<template>
  <section class="hero-section">
    <div class="container hero-shell">
      <div class="hero-topline">
        <span v-for="label in hero.labels" :key="label">{{ label }}</span>
      </div>

      <div class="hero-grid showroom-hero">
        <div class="hero-copy">
          <span class="eyebrow">Veloce Atelier</span>
          <h1>{{ hero.title }}</h1>
          <p>{{ hero.subtitle }}</p>
          <div class="hero-actions">
            <RouterLink to="/products" class="primary-btn">Shop cars</RouterLink>
            <a href="#featured" class="secondary-btn">Explore picks</a>
          </div>
        </div>

        <div class="hero-poster">
          <img :src="hero.image" alt="Black sport car hero poster" class="hero-poster-image" />
          <div class="hero-poster-panel top">
            <span>Collection</span>
            <strong>Black Series</strong>
          </div>
          <div class="hero-poster-panel bottom">
            <span>Spotlight price</span>
            <strong>{{ formatCurrency(products[0].price) }}</strong>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section container showroom-strip" aria-label="Showroom promises">
    <div><strong>10</strong><span>Curated vehicles</span></div>
    <div><strong>4.8/5</strong><span>Average rating</span></div>
    <div><strong>Luxury</strong><span>Editorial product pages</span></div>
    <div><strong>Mobile</strong><span>Responsive shopping flow</span></div>
  </section>

  <section class="section container editorial-grid collections-grid">
    <div class="editorial-card tall collection-main">
      <span class="eyebrow">Store concept</span>
      <h2>Sport cars with a cleaner luxury retail feel.</h2>
      <p>This Vue project is redesigned as a sport car store rather than a parts catalog, using real imagery, smaller typography, and stronger e-commerce hierarchy.</p>
      <RouterLink to="/products" class="text-link">Browse showroom</RouterLink>
    </div>

    <div v-for="collection in collections" :key="collection.name" class="editorial-card small collection-card">
      <span>{{ collection.name }}</span>
      <p>{{ collection.text }}</p>
    </div>
  </section>

  <section id="featured" class="section muted-section">
    <div class="container">
      <div class="section-heading split">
        <div>
          <span class="eyebrow">Featured cars</span>
          <h2>Current picks</h2>
        </div>
        <RouterLink to="/products" class="text-link">View all vehicles</RouterLink>
      </div>

      <div class="product-grid">
        <ProductCard v-for="product in featuredProducts" :key="product.id" :product="product" />
      </div>
    </div>
  </section>

  <section class="section container">
    <div class="garage-builder drive-finder">
      <div>
        <span class="eyebrow">Interactive</span>
        <h2>Find your drive</h2>
        <p>Choose a mood and surface a recommendation. This interaction adds a more thoughtful UX layer beyond a standard product grid.</p>
        <RouterLink to="/products" class="primary-btn">See all cars</RouterLink>
      </div>

      <div class="builder-panel">
        <button
          v-for="mode in Object.keys(driveGuide)"
          :key="mode"
          type="button"
          :class="{ active: driveMode === mode }"
          @click="driveMode = mode"
        >
          <span>0{{ Object.keys(driveGuide).indexOf(mode) + 1 }}</span>
          {{ mode }}
        </button>
        <div class="builder-result rich-result">
          <small>{{ driveGuide[driveMode].label }}</small>
          <strong>{{ driveGuide[driveMode].recommendation.name }}</strong>
          <p>{{ driveGuide[driveMode].description }}</p>
          <span>{{ formatCurrency(driveGuide[driveMode].recommendation.price) }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
