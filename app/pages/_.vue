<template>
  <div class="bg-primary flex items-center justify-center py-20 px-4 md:py-24">
    <div class="max-w-5xl w-full mx-auto bg-white px-5 py-10 md:p-20 border-2 border-black border-shadow-primary text-center">
      <div class="mb-8">
        <h1 class="text-black font-special-gothic font-extrabold sm:text-9xl md:text-9xl pb-4">404</h1>
        <h2 class="text-3xl font-special-gothic font-semibold">Oops! Page Not Found</h2>
        <p class="text-xl md:text-2xl mt-4 mb-8 md:mt-8">
          The page you're looking for doesn't exist.
        </p>
      </div>
      <div>
        <router-link 
          to="/" 
          class="link-btn inline-flex items-center px-4 py-4 md:px-8 md:py-4 border border-[2px] border-black font-special-gothic text-lg md:text-xl text-white bg-secondary border-shadow-primary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
        >
          Back to Home <span class="ml-2 text-2xl">👉</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFound',
  metaInfo: {
    title: 'ExitSnapAI | 404 Page Not Found'
  }
}
</script>

<style scoped>
.link-btn:hover {
	box-shadow: 2px 2px 0 black;
}
</style> 