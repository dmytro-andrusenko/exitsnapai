<template>
  <div class="bg-primary flex items-center justify-center py-20 px-4 md:py-32">
    <div class="max-w-5xl w-full mx-auto bg-white px-5 py-10 md:p-28 border-2 border-black border-shadow-primary text-center">
      <div class="mb-8">
        <h1 class="text-3xl text-black font-special-gothic font-extrabold md:text-5xl mb-4">Payment Cancelled</h1>
        <p class="text-xl md:text-2xl mt-4 mb-8 md:mt-8">
          Your payment was cancelled. You can try again later.
        </p>
      </div>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <router-link 
          to="/" 
          class="link-btn inline-flex items-center justify-center px-4 py-4 md:px-8 md:py-4 border border-[2px] border-black text-lg md:text-xl font-special-gothic text-white bg-secondary border-shadow-primary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
        >
          Back to Home <span class="ml-2 text-2xl">👉</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PaymentCancel',
  head() {
    return {
      title: 'ExitSnapAI | Payment Cancelled'
    }
  }
}
</script>

<style scoped>
.link-btn:hover {
  box-shadow: 2px 2px 0 black;
}
</style> 