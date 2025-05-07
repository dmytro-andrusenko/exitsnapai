<template>
  <transition
    enter-active-class="ease-out duration-300"
    enter-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="ease-in duration-200"
    leave-class="opacity-100"
    leave-to-class="opacity-0"
  >
		<div v-if="show" class="fixed z-50 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 backdrop-blur-sm bg-white bg-opacity-70 transition-opacity" aria-hidden="true" @click="closeModal"></div>
        <transition
          enter-active-class="ease-out duration-300"
          enter-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          enter-to-class="opacity-100 translate-y-0 sm:scale-100"
          leave-active-class="ease-in duration-200"
          leave-class="opacity-100 translate-y-0 sm:scale-100"
          leave-to-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
        >
          <div class="inline-block align-bottom bg-white px-4 pt-5 pb-4 text-left overflow-hidden border-[3px] border-black border-shadow-primary transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-8">
            <div class="absolute top-4 right-4">
              <button 
                type="button" 
                class="text-black hover:text-gray-500 border-none !shadow-none outline-none transition ease-in-out duration-150" 
                @click="closeModal"
              >
                <span class="sr-only">Close</span>
                <svg class="h-8 w-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div>
              <div class="mt-4 text-center sm:mt-6">
								<div class="mx-auto flex items-center justify-center text-4xl pb-2">🔓</div>
                <h3 class="font-special-gothic text-center text-2xl font-extrabold underline" id="modal-title">
                  Unlock Your Exit Edge
                </h3>
                <div class="mt-3">
                  <p class="text-xl">
                    Gain full access to premium insights — including acquirers, tailored growth advice, and a pro-grade acquisition pitch. Just one payment. Yours forever.
                  </p>
                  <div class="bg-tertiary rounded-lg p-6 mt-8 text-left">
                    <h4 class="font-special-gothic text-lg font-medium text-center mb-3">What You'll Get:</h4>
                    <ul class="space-y-2.5">
                      <li class="flex items-start">
                        <span class="text-green-500 mr-2 flex-shrink-0 font-bold">✅</span>
                        <span class="text-md text-black">Detailed list of potential acquirer targets</span>
                      </li>
                      <li class="flex items-start">
                        <span class="text-green-500 mr-2 flex-shrink-0 font-bold">✅</span>
                        <span class="text-md text-black">Strategic growth recommendations</span>
                      </li>
                      <li class="flex items-start">
                        <span class="text-green-500 mr-2 flex-shrink-0 font-bold">✅</span>
                        <span class="text-md text-black">Downloadable PDF pitch ready to share</span>
                      </li>
                      <li class="flex items-start">
                        <span class="text-green-500 mr-2 flex-shrink-0 font-bold">✅</span>
                        <span class="text-md text-black">Deal structure insights and strategies</span>
                      </li>
                    </ul>
                  </div>
                  <div class="mt-3 text-center">
                    <p class="text-xs text-gray-500">
                      Your data has been saved. The full report will be generated after payment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-6 sm:mt-8">
              <button 
                type="button" 
                class="w-full flex items-center justify-center px-2 py-4 md:px-8 md:py-4 border border-[2px] border-black text-lg md:text-xl font-special-gothic text-center text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
                @click="unlock"
                :disabled="loading"
              >
                <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ loading ? 'Processing...' : 'Unlock All Insights for $5' }} <span class="ml-2 text-2xl">🚀</span>
              </button>
              <p class="text-xs text-center mt-4 text-gray-500">Secure payment powered by Stripe</p>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'PaymentModal',
  props: {
    show: {
      type: Boolean,
      default: false
    },
    companyData: {
      type: Object,
      required: false,
      default: () => ({})
    }
  },
  data() {
    return {
      loading: false
    }
  },
  watch: {
    show(newVal) {
      if (newVal) {
        document.addEventListener('keydown', this.handleKeyDown);
      } else {
        document.removeEventListener('keydown', this.handleKeyDown);
      }
    }
  },
  mounted() {
    if (this.show) {
      document.addEventListener('keydown', this.handleKeyDown);
    }
  },
  beforeDestroy() {
    document.removeEventListener('keydown', this.handleKeyDown);
  },
  methods: {
    handleKeyDown(e) {
      if (e.key === 'Escape') {
        this.closeModal();
      }
    },
    closeModal() {
      this.$emit('close');
    },
    async unlock() {
      try {
        this.loading = true
        
        let reportId;
        
        // Check if we have company data to save
        if (Object.keys(this.companyData).length > 0) {
          // First, save company data and get a report ID
          const saveResponse = await this.$axios.post('/api/report/save-data', this.companyData)
          
          if (!saveResponse.data.success) {
            throw new Error(saveResponse.data.message || 'Failed to save company data')
          }
          
          reportId = saveResponse.data.reportId
        } else {
          // If no company data, show error
          throw new Error('No company data available. Please fill in the form first.')
        }
        
        // Create a Stripe payment session for this report
        const response = await this.$axios.post('/api/payment/create-session', {
          reportId: reportId
        })
        
        if (response.data.success && response.data.url) {
          // Redirect to Stripe checkout page
          window.location.href = response.data.url
        } else {
          this.$emit('error', 'Failed to create payment session')
        }
      } catch (error) {
        console.error('Payment session error:', error)
        this.$emit('error', error.response?.data?.message || error.message || 'An error occurred while creating the payment session')
      } finally {
        this.loading = false
      }
    }
  }
}
</script> 