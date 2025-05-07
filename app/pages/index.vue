<template>
  <div class="min-h-screen">
    <section class="bg-primary">
			<div class="pt-12 pb-12 md:py-24 px-4 max-w-7xl mx-auto">
				<div class="text-center">
					<h1 class="text-black font-special-gothic font-medium text-md sm:text-2xl md:text-2xl">
						<span class="block">Exit Report Generator</span>
					</h1>
					<p class="mt-4 max-w-7xl mx-auto font-special-gothic font-extrabold text-4xl md:text-6xl text-black leading-tight">
						🚀 Get Your Startup's Exit Snapshot — In 60 Seconds
					</p>
					<p class="mt-6 max-w-2xl mx-auto text-xl md:text-2xl text-black">
						Get an instant, AI-powered acquisition snapshot: your valuation, exit pitch, and who's likely to acquire you.<br>Full report for just $5.
					</p>
					<div class="mt-12">
						<button 
							@click="scrollToElement('generate-report')"
							class="inline-flex items-center px-4 py-4 md:px-8 md:py-4 border border-[2px] border-black text-lg md:text-xl font-special-gothic text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
						>
							Generate Your Exit Report <span class="ml-2 text-2xl">👉</span>
						</button>
					</div>
				</div>
			</div>
    </section>
    <section class="py-12 pb-8 md:py-16 bg-tertiary border-b-4 border-t-4 border-black">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col flex-col-reverse md:flex-row justify-center items-center gap-12">
          <div class="md:w-auto">
						<img :src="require('~/assets/images/main-img.svg')" alt="ExitSnapAI Exit Report Generator" class="w-80 h-auto" />
          </div>
          <div class="md:w-2/3">
            <h3 class="text-3xl text-center md:text-left md:text-4xl font-special-gothic font-bold mb-4">Unlock a Report Worth Sharing</h3>
            <p class="text-2xl md:text-2xl text-center md:text-left font-medium mb-8">Get a one-time download of your custom acquisition report – beautifully formatted, investor–ready, and packed with insight.</p>
            <ul class="space-y-3">
              <li class="flex items-start">
                <span class="text-xl mr-2">📊</span>
                <span class="text-xl">Backed by real market comps</span>
              </li>
              <li class="flex items-start">
                <span class="text-xl mr-2">🏢</span>
                <span class="text-xl">Suggested acquirers and buy signals</span>
              </li>
              <li class="flex items-start">
                <span class="text-xl mr-2">📈</span>
                <span class="text-xl">Strategic growth levers</span>
              </li>
              <li class="flex items-start">
                <span class="text-xl mr-2">📄</span>
                <span class="text-xl">Shareable PDF you can pitch with</span>
              </li>
              <li class="flex items-start">
                <span class="text-xl mr-2">💸</span>
                <span class="text-xl">No subscriptions. Just $5 to unlock it forever</span>
              </li>
            </ul>
            <div class="mt-8 md:mt-12 text-center md:text-left">
              <button 
                @click="scrollToElement('generate-report')"
                class="inline-flex items-center px-4 py-4 md:px-8 md:py-4 border border-[2px] border-black text-lg md:text-xl font-special-gothic text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
              >
                Generate Your Report <span class="ml-2 text-2xl">👇</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="py-12 md:py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8 md:mb-12">
          <h2 class="text-3xl md:text-4xl font-special-gothic font-bold mb-4">
            Why Use Our Exit Report?
          </h2>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="bg-white p-6 border-2 border-black border-shadow-primary">
            <div class="flex items-center justify-center mb-4">
              <span class="text-4xl">📈</span>
            </div>
            <h3 class="text-center text-2xl font-extrabold mb-4">Accurate Valuation</h3>
            <p class="text-center text-xl">Get a detailed valuation based on your industry standards and revenue metrics</p>
          </div>
          <div class="bg-white p-6 border-2 border-black border-shadow-primary">
            <div class="flex items-center justify-center mb-4">
              <span class="text-4xl">🦄</span>
            </div>
            <h3 class="text-center text-2xl font-extrabold mb-4">Potential Acquirers</h3>
            <p class="text-center text-xl">Identify strategic buyers who might be interested in your business</p>
          </div>
          <div class="bg-white p-6 border-2 border-black border-shadow-primary">
            <div class="flex items-center justify-center mb-4">
              <span class="text-4xl">🎯</span>
            </div>
            <h3 class="text-center text-2xl font-extrabold mb-4">Growth Strategies</h3>
            <p class="text-center text-xl">Get actionable advice on how to increase your company's value before exit</p>
          </div>
        </div>
      </div>
    </section>
    <section id="generate-report" class="bg-primary border-t-4 border-black py-12 md:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="text-center mb-0 md:mb-20">
          <h2 class="text-3xl md:text-4xl font-special-gothic font-bold mb-4">Generate Your Exit Report</h2>
          <p class="mt-4 text-2xl font-medium">Fill in your company details to get an instant valuation and acquisition insights</p>
        </div>
				<div class="flex flex-col flex-col-reverse md:flex-row justify-center items-start gap-12">
					<div class="md:w-1/2 text-center md:text-left">
						<p class="text-2xl font-extrabold pt-0 mb-4 text-left md:mb-8 md:pt-8">Trained on 500+ exits and VC playbooks, ExitSnap's AI generates a custom acquisition profile: valuation, acquirers, growth strategy & investor-ready pitch.</p>
						<ul class="space-y-3 mb-8 text-left">
              <li class="flex items-start">
                <span class="text-xl mr-4">🚀</span>
                <span class="text-xl">Instant valuation based on MRR, industry & signal</span>
              </li>
              <li class="flex items-start">
                <span class="text-xl mr-4">💰</span>
                <span class="text-xl">See who might acquire your startup — and why</span>
              </li>
              <li class="flex items-start">
                <span class="text-xl mr-4">📈</span>
                <span class="text-xl">Get tailored growth opportunities to increase your worth</span>
              </li>
              <li class="flex items-start">
                <span class="text-xl mr-4">📄</span>
                <span class="text-xl">Download a shareable PDF pitch — perfect for investors or acquirers</span>
              </li>
            </ul>
						<span class="bg-black text-white font-mono px-3 py-2">🤖 Created by ExitSnapAI</span>
					</div>
					<div class="w-full md:w-1/2 mt-8 md:mt-0">
						<div v-if="error" class="border-2 border-black border-shadow-primary bg-red-500 p-4 mb-6">
            <div class="flex">
              <div class="ml-3">
                <h3 class="text-lg font-bold text-white">{{ error }}</h3>
              </div>
            </div>
          </div>
          <div v-if="formSubmitted">
            <div class="text-center py-12">
              <div class="mx-auto flex items-center justify-center text-4xl">✅</div>
              <h2 class="mt-6 text-3xl md:text-4xl font-special-gothic font-bold mb-4">
                Information Collected
              </h2>
              <p class="mt-3 text-xl text-black">
                Your company information has been collected and is ready for processing.
              </p>
              <div class="mt-8">
                <button
                  @click="showPaymentModal = true"
                  class="inline-flex items-center px-4 py-4 md:px-8 md:py-4 border border-[2px] border-black text-lg md:text-xl font-special-gothic text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
                >
                  Continue to Payment <span class="ml-2 text-2xl">💳</span>
                </button>
              </div>
            </div>
						</div>
						<div v-else>
							<ReportForm @form-submitted="handleFormSubmitted" @form-error="handleError" />
						</div>
					</div>
				</div>
      </div>
    </section>
    <section class="py-12 md:py-16 bg-white border-t-4 border-black">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8 md:mb-12">
          <h2 class="text-3xl md:text-4xl font-special-gothic font-bold mb-4">What Founders Say</h2>
          <p class="mt-4 text-2xl font-medium">Real feedback from business owners who used our service</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="bg-white p-6 border-2 border-black border-shadow-primary">
            <div class="flex items-center mb-4">
              <!-- <img class="h-12 w-12 rounded-full" src="" alt="John Doe"> -->
              <div>
                <h4 class="text-lg font-bold text-black">John Doe</h4>
                <p class="text-sm text-gray-500">@johndoe</p>
              </div>
            </div>
            <p class="text-xl text-black">
              "The exit report was incredibly detailed and helped me understand my company's true value. The recommendations were spot on!"
            </p>
          </div>
          <div class="bg-white p-6 border-2 border-black border-shadow-primary">
            <div class="flex items-center mb-4">
              <!-- <img class="h-12 w-12 rounded-full" src="" alt="Sarah Smith"> -->
              <div>
                <h4 class="text-lg font-bold text-black">Sarah Smith</h4>
                <p class="text-sm text-gray-500">@sarahsmith</p>
              </div>
            </div>
            <p class="text-xl text-black">
              "As a first-time business seller, this report gave me the confidence I needed. The market analysis was particularly valuable."
            </p>
          </div>
          <div class="bg-white p-6 border-2 border-black border-shadow-primary">
            <div class="flex items-center mb-4">
              <!-- <img class="h-12 w-12 rounded-full" src="" alt="Mike Johnson"> -->
              <div>
                <h4 class="text-lg font-bold text-black">Mike Johnson</h4>
                <p class="text-sm text-gray-500">@mikejohnson</p>
              </div>
            </div>
            <p class="text-xl text-black">
              "The acquisition recommendations were exactly what I needed. Already in talks with one of the suggested companies!"
            </p>
          </div>
        </div>
      </div>
    </section>
    <section id="faq" class="py-12 md:py-16 bg-tertiary border-t-4 border-black">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8 md:mb-12">
          <h2 class="text-3xl md:text-4xl font-special-gothic font-bold mb-4">Frequently Asked Questions</h2>
          <p class="mt-4 text-2xl font-medium">Everything you need to know about Exit Reports</p>
        </div>
        <div class="max-w-3xl mx-auto">
          <div class="space-y-4">
            <div 
              v-for="(item, index) in faqItems" 
              :key="index" 
              class="border-2 border-black border-shadow-primary overflow-hidden"
            >
              <button 
                @click="toggleFaq(index)" 
                class="flex justify-between items-center w-full p-4 md:p-5 text-left bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 class="text-xl md:text-2xl font-extrabold">{{ item.question }}</h3>
                <svg 
                  class="w-8 h-8 transition-transform duration-200" 
                  :class="{'rotate-180': item.isOpen}"
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  stroke-width="2" 
                  stroke-linecap="round" 
                  stroke-linejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div 
                class="overflow-hidden transition-all duration-300 max-h-0"
                :class="{'max-h-96': item.isOpen}"
              >
                <div class="p-4 md:p-5 border-t-2 border-black bg-white">
                  <p class="text-xl">{{ item.answer }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-12 text-center">
          <button 
            @click="scrollToElement('generate-report')"
            class="inline-flex items-center px-4 py-4 md:px-8 md:py-4 border border-[2px] border-black text-lg md:text-xl font-special-gothic text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
          >
            Generate Your Exit Report <span class="ml-2 text-2xl">🚀</span>
          </button>
        </div>
      </div>
    </section>
    <PaymentModal 
      :show="showPaymentModal" 
      :company-data="companyData" 
      @error="handleError"
      @close="handleModalClose"
    />
  </div>
</template>

<script>
import ReportForm from '~/components/ReportForm.vue'
import PaymentModal from '~/components/PaymentModal.vue'

export default {
  name: 'HomePage',
  components: {
    ReportForm,
    PaymentModal
  },
  data() {
    return {
      companyData: {},
      error: null,
      showPaymentModal: false,
      formSubmitted: false,
      faqItems: [
        {
          question: 'How accurate is the valuation?',
          answer: 'Our valuations are based on industry-standard multiples, recent comparable transactions, and market data. While no valuation is perfect, ours provides a solid starting point for understanding your company\'s worth.',
          isOpen: false
        },
        {
          question: 'Can I share my report with investors?',
          answer: 'Absolutely! The full report comes as a downloadable PDF that\'s professionally formatted and designed to be shared with potential acquirers, investors, or your team.',
          isOpen: false
        },
        {
          question: 'How is my data handled?',
          answer: 'We take data privacy seriously. Your information is used solely to generate your report and is never sold to third parties. You can request data deletion at any time.',
          isOpen: false
        },
        {
          question: 'Are there any recurring fees?',
          answer: 'No! Pay just $5 once and get your full report forever. There are no subscriptions, hidden fees, or upsells. We believe in transparent, fair pricing.',
          isOpen: false
        },
        {
          question: 'How is the report generated?',
          answer: 'We combine AI technology with market data and industry expertise to create custom reports tailored to your specific business details, industry, and growth stage.',
          isOpen: false
        },
        {
          question: 'Can I get a refund?',
          answer: 'Unfortunately, refunds are not available as we spend resources on generating the report. However, if you have any issues, please contact us and we will do our best to help.',
          isOpen: false
        }
      ]
    }
  },
  mounted() {
    // Add smooth scrolling functionality to all anchor links
    this.setupSmoothScrolling();
  },
  methods: {
    setupSmoothScrolling() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = anchor.getAttribute('href').substring(1);
          this.scrollToElement(targetId);
        });
      });
    },
    handleFormSubmitted(data) {
      this.error = null
      this.companyData = data
      this.formSubmitted = true
      
      // Show payment modal immediately
      this.showPaymentModal = true
      
      // Scroll to the confirmation section
      this.$nextTick(() => {
        document.getElementById('generate-report').scrollIntoView({ behavior: 'smooth' })
      })
    },
    handleError(errorMessage) {
      this.error = errorMessage
      // Auto-clear error after 5 seconds
      setTimeout(() => {
        this.error = null
      }, 5000)
    },
    handleModalClose() {
      this.showPaymentModal = false
      
      // Reset form state if user decides not to proceed
      if (this.formSubmitted) {
        this.formSubmitted = false
        this.companyData = {}
        
        // Give focus back to the form section
        this.$nextTick(() => {
          const formElement = document.getElementById('generate-report')
          if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth' })
          }
        })
      }
    },
    scrollToElement(elementId) {
      const element = document.getElementById(elementId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    },
    toggleFaq(index) {
      this.faqItems[index].isOpen = !this.faqItems[index].isOpen
    }
  },
	head() {
    return {
      meta: [
				{
					hid: 'og:url',
					name: 'og:url',
					content: 'https://exitsnapai.com'
				},
				{
					hid: 'twitter:url',
					name: 'twitter:url',
					content: 'https://exitsnapai.com'
				}
      ]
    };
  }
}
</script>