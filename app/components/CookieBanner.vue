<template>
  <div v-if="!accepted" class="fixed bottom-0 left-0 md:bottom-4 md:left-4 z-50">
    <div class="bg-white p-4 md:p-6 border-black border-t-4 md:border-2 border-shadow-primary max-w-md content-anim">
      <div class="flex items-start gap-4">
        <div class="hidden md:block flex-shrink-0">
					<span class="text-2xl md:text-6xl">🍪</span>
        </div>
        <div class="flex-1">
          <h3 class="text-xl text-center md:text-left font-special-gothic font-bold mb-2">
            We use cookies
          </h3>
          <p class="text-xl text-center md:text-left text-black mb-4 md:mb-6">
            We use cookies to enhance your experience on our website. By continuing to use this site, you agree to our cookie policy.
          </p>
          <div class="flex space-x-4 justify-center md:justify-start">
            <button
              @click="declineCookies"
              class="inline-flex items-center px-3 py-2 md:px-5 md:py-2 border border-[2px] border-black text-md md:text-md font-special-gothic text-black bg-primary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
            >
              Decline
            </button>
						<button
              @click="acceptCookies"
              class="inline-flex items-center px-3 py-2 md:px-5 md:py-2 border border-[2px] border-black text-md md:text-md font-special-gothic text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'CookieBanner',
  data() {
    return {
      accepted: false
    }
  },
  mounted() {
    const cookieConsent = localStorage.getItem('cookieConsent')
    if (cookieConsent === 'accepted') {
      this.accepted = true
    }
  },
  methods: {
    acceptCookies() {
      localStorage.setItem('cookieConsent', 'accepted')
      this.accepted = true
      this.$emit('cookies-accepted')
    },
    declineCookies() {
      localStorage.setItem('cookieConsent', 'declined')
      this.accepted = true
      this.$emit('cookies-declined')
    }
  }
}
</script>