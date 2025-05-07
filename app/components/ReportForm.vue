<template>
  <div class="bg-white border-4 border-black border-shadow-primary overflow-hidden">
    <form @submit.prevent="submitForm" class="space-y-6 p-4 md:p-8">
      <div>
        <label for="companyName" class="block text-lg md:text-xl font-bold text-black">Startup Name</label>
        <div class="mt-2">
          <input 
            id="companyName" 
            v-model="formData.companyName" 
            type="text"
            required
            :class="{
              'block w-full px-4 py-4 border-2 border-black border-shadow-primary text-black sm:text-md placeholder-gray-500 placeholder:text-xl focus:outline-none rounded-none': true,
              'border-red-500 border-shadow-primary-red': validationTriggered && !formData.companyName,
              'border-black': !validationTriggered || formData.companyName
            }"
            placeholder="e.g. Billion Dollar Company"
          >
          <p v-if="validationTriggered && !formData.companyName" class="mt-2 text-sm font-bold text-red-500">
            Startup Name is required
          </p>
        </div>
      </div>
      <div>
        <label for="website" class="block text-lg md:text-xl font-bold text-black">Website URL</label>
        <div class="mt-2">
          <input 
            id="website" 
            v-model="formData.website"
            type="url"
						required
            :class="{
              'block w-full px-4 py-4 border-2 border-black border-shadow-primary text-black sm:text-md placeholder-gray-500 placeholder:text-xl focus:outline-none rounded-none': true,
              'border-red-500 border-shadow-primary-red': validationTriggered && !formData.website,
              'border-black': !validationTriggered || formData.website
            }"
            placeholder="https://yourwebsite.com"
          >
					<p v-if="validationTriggered && !formData.website" class="mt-2 text-sm font-bold text-red-500">
            Website URL is required
          </p>
        </div>
      </div>
      <div>
        <label for="monthlyRevenue" class="block text-lg md:text-xl font-bold text-black">Monthly Recurring Revenue (USD)</label>
        <div class="mt-2 relative rounded-lg shadow-sm">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span class="text-gray-500 sm:text-md">$</span>
          </div>
          <input 
            id="monthlyRevenue" 
            v-model="formData.monthlyRevenue" 
            type="number" 
            required
            min="0"
            :class="{
              'block w-full pl-10 pr-4 py-4 border-2 border-black border-shadow-primary text-black sm:text-md placeholder-gray-500 placeholder:text-xl focus:outline-none rounded-none': true,
              'border-red-500 border-shadow-primary-red': validationTriggered && !formData.monthlyRevenue,
              'border-black': !validationTriggered || formData.monthlyRevenue
            }"
            placeholder="e.g. 7,500"
          >
        </div>
				<p v-if="validationTriggered && !formData.monthlyRevenue" class="mt-2 text-sm font-bold text-red-500">
					Monthly Revenue is required
				</p>
      </div>
      <div>
        <label for="industry" class="block text-lg md:text-xl font-bold text-black">Niche / Industry</label>
        <div class="relative mt-2">
          <select
            id="industry"
            v-model="formData.industry"
            required
            :class="{
              'block w-full bg-white px-4 py-4 border-2 border-black border-shadow-primary text-black sm:text-md placeholder-gray-500 placeholder:text-xl focus:outline-none cursor-pointer appearance-none rounded-none': true,
              'border-red-500 border-shadow-primary-red': validationTriggered && !formData.industry,
              'border-black': !validationTriggered || formData.industry
            }"
          >
            <option value="" disabled>Select your industry</option>
            <option value="SaaS">SaaS</option>
            <option value="E-commerce">E-commerce</option>
            <option value="Marketplace">Marketplace</option>
            <option value="Content/Media">Content/Media</option>
            <option value="Fintech">Fintech</option>
            <option value="Other">Other</option>
          </select>
          <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
            <svg class="h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
          </div>
        </div>
				<p v-if="validationTriggered && !formData.industry" class="mt-2 text-sm font-bold text-red-500">
					Industry is required
				</p>
      </div>
      <div class="pt-2 flex justify-center">
        <button 
          type="button" 
          @click="toggleAdditionalDetails" 
          class="flex items-center text-black font-bold text-md underline !shadow-none border-none focus:outline-none"
        >
          <svg v-if="!showAdditionalFields" class="h-5 w-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          <svg v-else class="h-5 w-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 12H6"></path>
          </svg>
          {{ showAdditionalFields ? 'Show required fields' : 'Add more details (optional)' }}
        </button>
      </div>
      <div v-if="showAdditionalFields" class="space-y-6 pt-2 mt-2">
        <div>
          <label for="userCount" class="block text-lg md:text-xl font-bold text-black">
            User or Customer Count (Optional)
          </label>
          <div class="mt-2">
            <input 
              id="userCount" 
              v-model="formData.userCount" 
              type="number" 
              min="0"
              class="block w-full bg-white px-4 py-4 border-2 border-black border-shadow-primary text-black sm:text-md placeholder-gray-500 placeholder:text-xl focus:outline-none rounded-none"
              placeholder="e.g. 1000"
            >
          </div>
        </div>
        <div>
          <label for="growthRate" class="block text-lg md:text-xl font-bold text-black">
            Current Growth Rate (Optional)
          </label>
          <div class="mt-2">
            <input 
              id="growthRate" 
              v-model="formData.growthRate" 
              type="text" 
              class="block w-full bg-white px-4 py-4 border-2 border-black border-shadow-primary text-black sm:text-md placeholder-gray-500 placeholder:text-xl focus:outline-none rounded-none"
              placeholder="e.g. 10% MoM"
            >
          </div>
        </div>
        <div>
          <label for="fundingStatus" class="block text-lg md:text-xl font-bold text-black">
            Funding Status (Optional)
          </label>
          <div class="relative mt-2">
            <select 
              id="fundingStatus" 
              v-model="formData.fundingStatus" 
              class="block w-full bg-white px-4 py-4 border-2 border-black border-shadow-primary text-black sm:text-md placeholder-gray-500 placeholder:text-xl focus:outline-none cursor-pointer appearance-none rounded-none"
            >
              <option value="">Select funding status</option>
              <option value="Bootstrapped">Bootstrapped</option>
              <option value="Pre-seed">Pre-seed</option>
              <option value="Seed">Seed</option>
              <option value="Series A">Series A</option>
              <option value="Series B+">Series B+</option>
              <option value="Crowdfunded">Crowdfunded</option>
              <option value="Grant-Funded">Grant-Funded</option>
              <option value="Other">Other</option>
            </select>
            <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
              <svg class="h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
        <div>
          <label for="customerType" class="block text-lg md:text-xl font-bold text-black">
            Customer Type (Optional)
          </label>
          <div class="relative mt-2">
            <select 
              id="customerType" 
              v-model="formData.customerType" 
              class="block w-full bg-white px-4 py-4 border-2 border-black border-shadow-primary text-black sm:text-md placeholder-gray-500 placeholder:text-xl focus:outline-none cursor-pointer appearance-none rounded-none"
            >
              <option value="">Select one</option>
              <option value="B2B">Business-to-Business (B2B)</option>
              <option value="B2C">Business-to-Consumer (B2C)</option>
              <option value="Both">Both B2B and B2C</option>
              <option value="Nonprofit">Nonprofit / Community-led</option>
              <option value="Education">Education / Public Sector</option>
              <option value="Other">Other</option>
            </select>
            <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
              <svg class="h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
				<div>
					<label for="additionalDetails" class="block text-lg md:text-xl font-bold text-black">
						<span class="flex items-center">
							<span>Additional Context (Optional)</span>
						</span>
					</label>
					<div class="mt-2">
						<textarea 
							id="additionalDetails" 
							v-model="formData.additionalDetails" 
							rows="4" 
							class="block w-full bg-white px-4 py-4 border-2 border-black border-shadow-primary text-black sm:text-md placeholder-gray-500 placeholder:text-xl focus:outline-none resize-none rounded-none"
							placeholder="Share more details about your business, customers, growth rate, or any other information that would help us generate a more accurate report..."
						></textarea>
					</div>
				</div>
      </div>
      <div>
        <button 
          type="submit" 
          class="w-full flex justify-center items-center px-4 py-4 md:px-8 md:py-4 border border-[2px] border-black text-lg md:text-xl font-special-gothic text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
          :disabled="loading"
          @click="triggerValidation"
        >
          <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          {{ loading ? 'Processing...' : 'Generate Report' }} <span class="ml-2 text-2xl">🦄</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: 'ReportForm',
  data() {
    return {
      formData: {
        companyName: '',
        website: '',
        monthlyRevenue: '',
        industry: '',
        additionalDetails: '',
        // Additional fields
        userCount: '',
        growthRate: '',
        fundingStatus: '',
        customerType: ''
      },
      showAdditionalFields: false,
      loading: false,
      validationTriggered: false
    }
  },
  methods: {
    toggleAdditionalDetails() {
      this.showAdditionalFields = !this.showAdditionalFields;
    },
    hasRequiredFields() {
      return this.formData.companyName &&
						 this.formData.website &&
             this.formData.monthlyRevenue &&
             this.formData.industry;
    },
    triggerValidation() {
      // Активируем отображение ошибок
      this.validationTriggered = true;
    },
    async submitForm() {
      try {
        // Проверка валидации уже активирована кнопкой через @click="triggerValidation"
        
        // Проверяем обязательные поля
        if (!this.hasRequiredFields()) {
          this.$emit('form-error', 'Please fill in all required fields')
          return
        }

        this.loading = true
        
        // Pass the form data to the parent component
        this.$emit('form-submitted', { ...this.formData })
        
        // Reset form
        this.resetForm()
      } catch (error) {
        console.error('Form submission error:', error)
        this.$emit('form-error', error.response?.data?.message || 'An error occurred while submitting the form')
      } finally {
        this.loading = false
      }
    },
    resetForm() {
      this.formData = {
        companyName: '',
        website: '',
        monthlyRevenue: '',
        industry: '',
        additionalDetails: '',
        // Reset additional fields too
        userCount: '',
        growthRate: '',
        fundingStatus: '',
        customerType: ''
      }
      this.showAdditionalFields = false
      this.validationTriggered = false
    }
  }
}
</script> 