<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Navbar />
    <main class="flex-grow">
      <Nuxt />
    </main>
		<ChatWidget />
    <Footer />
    <CookieBanner @cookies-accepted="handleCookiesAccepted" @cookies-declined="handleCookiesDeclined" />
  </div>
</template>

<script>
import Navbar from '~/components/Navbar.vue'
import Footer from '~/components/Footer.vue'
import CookieBanner from '~/components/CookieBanner.vue'

export default {
  components: {
    Navbar,
    Footer,
    CookieBanner
  },
  head() {
    return {
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon-exitsnapai.png' },
        { rel: 'apple-touch-icon', href: '/favicon-exitsnapai.png' }
      ]
    }
  },
  methods: {
    handleCookiesAccepted() {
      // Инициализация Google Analytics после принятия cookies
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('consent', 'update', {
          'analytics_storage': 'granted'
        })
      }
    },
    handleCookiesDeclined() {
      // Отключение Google Analytics при отказе от cookies
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('consent', 'update', {
          'analytics_storage': 'denied'
        })
      }
    }
  }
}
</script> 