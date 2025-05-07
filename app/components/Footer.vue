<template>
  <footer class="bg-white border-t-4 border-black">
    <div class="max-w-7xl flex flex-col md:flex-row md:items-center md:justify-between mx-auto py-6 md:py-8 px-4 sm:px-6 lg:px-8">
      <div class="md:mt-0 md:order-1">
        <p class="text-center text-lg text-black">
          &copy; {{ new Date().getFullYear() }} ExitSnapAI. All rights reserved.
        </p>
      </div>
			<div class="flex flex-col md:flex-row justify-center items-center md:space-x-6 my-6 md:my-0 md:order-2">
				<a href="mailto:support@exitsnapai.com" class="text-lg hover:underline">Support</a>
				<span class="mx-2 hidden md:block">|</span>
				<nuxt-link to="/privacy" class="text-lg hover:underline">Privacy Policy</nuxt-link>
				<span class="mx-2 hidden md:block">|</span>
				<nuxt-link to="/terms" class="text-lg hover:underline">Terms of Service</nuxt-link>
			</div>
			<div class="flex justify-center space-x-6 md:order-3">
        <a href="https://x.com/exitsnap" target="_blank" class="text-black icon-transition">
          <span class="sr-only">X</span>
					<svg class="h-6 w-6" fill="none" height="24" name="twitter" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" data-v-2606a290=""><path d="M18.3263 1.90381H21.6998L14.3297 10.3273L23 21.7898H16.2112L10.894 14.8378L4.80995 21.7898H1.43443L9.31743 12.7799L1 1.90381H7.96111L12.7674 8.25814L18.3263 1.90381ZM17.1423 19.7706H19.0116L6.94539 3.81694H4.93946L17.1423 19.7706Z" fill="#000000"></path></svg>
        </a>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script> 