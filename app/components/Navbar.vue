<template>
  <nav class="bg-white shadow-sm border-b-4 border-black">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-center h-16 md:h-24">
        <div class="flex">
          <div class="flex-shrink-0 flex items-center">
            <nuxt-link to="/" class="flex items-center">
              <img :src="require('~/assets/images/logo.svg')" alt="ExitSnapAI Exit Report Generator" class="h-8 w-auto md:h-auto md:w-80" />
            </nuxt-link>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>