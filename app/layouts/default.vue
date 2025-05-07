<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Navbar />
    <main class="flex-grow">
      <Nuxt />
    </main>
		<ChatWidget />
    <Footer />
  </div>
</template>

<script>
import Navbar from '~/components/Navbar.vue'
import Footer from '~/components/Footer.vue'

export default {
  components: {
    Navbar,
    Footer
  },
  head() {
    return {
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon-exitsnapai.png' },
        { rel: 'apple-touch-icon', href: '/favicon-exitsnapai.png' }
      ]
    }
  }
}
</script> 