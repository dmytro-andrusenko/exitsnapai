<template>
  <div class="min-h-screen bg-primary py-8 md:py-12 md:pb-24 px-4 sm:px-6 lg:px-8">
    <div v-if="loading" class="max-w-4xl mx-auto">
			<div class="bg-white p-5 md:p-20 border-2 border-black border-shadow-primary text-center">
				<svg class="animate-spin h-16 w-16 text-black mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
					<circle cx="12" cy="12" r="10" stroke="#f6cfff" stroke-width="4"></circle>
					<path fill="#ff26ee" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
				</svg>
				<h2 class="mt-12 text-3xl md:text-4xl font-special-gothic font-bold">Loading Report...</h2>
			</div>
		</div>
    <div v-else-if="error" class="max-w-4xl mx-auto">
			<div class="bg-white p-5 md:p-20 border-2 border-black border-shadow-primary text-center">
				<div class="mx-auto flex items-center justify-center">
					<span class="text-7xl">😔</span>
				</div>
				<h2 class="mt-8 text-4xl font-special-gothic font-bold">Error Loading Report...</h2>
				<p class="mt-3 text-xl text-black">{{ error }}</p>
				<div class="mt-8">
					<nuxt-link to="/" class="button-link inline-flex items-center px-8 py-4 border-2 border-black text-lg font-bold text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1">
						Back to Home <span class="ml-2 text-2xl">👉</span>
					</nuxt-link>
				</div>
			</div>
    </div>
    <div v-else class="max-w-4xl mx-auto">
      <!-- Report Details -->
      <div class="bg-white p-5 md:p-8 border-2 border-black border-shadow-primary mb-8 report-content">
        <h1 class="text-3xl md:text-4xl font-special-gothic font-bold mb-3">{{ report.companyName }} Exit Report</h1>
				<p class="mt-2 text-xl text-black mb-4 md:mb-8">Comprehensive Acquisition Analysis (Generated on {{ new Date(report.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) }})</p>
        <div class="flex justify-between flex-row md:justify-start md:flex-wrap gap-4 mb-8">
          <button 
            @click="copyLink"
            class="inline-flex w-full md:w-auto items-center p-2 md:px-4 md:py-2 border-2 border-black text-lg font-bold text-white bg-secondary transition-all duration-300"
            :class="{ '!bg-primary': linkCopied }"
          >
            <span class="text-xl pr-2">📄</span>
            {{ linkCopied ? 'Link Copied!' : 'Copy Link' }}
          </button>
          <button 
            @click="shareReport"
            class="inline-flex w-full md:w-auto items-center p-2 md:px-4 md:py-2 border-2 border-black text-lg font-bold text-white bg-secondary transition-all duration-300"
          >
						<span class="text-xl pr-2">🔗</span>
            Share Link
          </button>
          <!-- <button 
            @click="openEmailModal"
            class="inline-flex items-center px-4 py-2 border-2 border-black text-lg font-bold bg-white hover:bg-gray-50 transition-all duration-300"
            :disabled="sendingEmail"
          >
            <svg class="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {{ sendingEmail ? 'Sending...' : 'Send to Email' }}
          </button> -->
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div class="bg-white p-4 border-2 border-black border-shadow-primary">
            <h3 class="flex items-center text-xl font-special-gothic font-extrabold mb-2"><span class="text-2xl mr-2">🦄</span>Niche / Industry</h3>
            <p class="text-xl">{{ report.industry }}</p>
          </div>
          <div class="bg-white p-4 border-2 border-black border-shadow-primary">
            <h3 class="flex items-center text-xl font-special-gothic font-extrabold mb-2"><span class="text-2xl mr-2">🌐</span>Website URL</h3>
            <a :href="report.website" target="_blank" class="text-xl text-black hover:underline">{{ report.website }}</a>
          </div>
          <div class="bg-white p-4 border-2 border-black border-shadow-primary">
            <h3 class="flex items-center text-xl font-special-gothic font-extrabold mb-2"><span class="text-2xl mr-2">💸</span>Monthly Revenue</h3>
            <p class="text-xl">${{ report.monthlyRevenue }}</p>
          </div>
          <div v-if="report.userCount" class="bg-white p-4 border-2 border-black border-shadow-primary">
            <h3 class="flex items-center text-xl font-special-gothic font-extrabold mb-2"><span class="text-2xl mr-2">📈</span>User/Customer Count</h3>
            <p class="text-xl">{{ report.userCount }}</p>
          </div>
          <div v-if="report.growthRate" class="bg-white p-4 border-2 border-black border-shadow-primary">
            <h3 class="flex items-center text-xl font-special-gothic font-extrabold mb-2"><span class="text-2xl mr-2">📊</span>Growth Rate</h3>
            <p class="text-xl">{{ report.growthRate }}</p>
          </div>
          <div v-if="report.fundingStatus" class="bg-white p-4 border-2 border-black border-shadow-primary">
            <h3 class="flex items-center text-xl font-special-gothic font-extrabold mb-2"><span class="text-2xl mr-2">💼</span>Funding Status</h3>
            <p class="text-xl">{{ report.fundingStatus }}</p>
          </div>
          <div v-if="report.customerType" class="bg-white p-4 border-2 border-black border-shadow-primary">
            <h3 class="flex items-center text-xl font-special-gothic font-extrabold mb-2"><span class="text-2xl mr-2">👥</span>Customer Type</h3>
            <p class="text-xl">{{ report.customerType }}</p>
          </div>         
        </div>
				<div v-if="report.additionalDetails" class="grid grid-cols-1 md:grid-cols-1 gap-4 md:gap-6 mt-4 md:mt-6">
					<div class="bg-white p-4 border-2 border-black border-shadow-primary">
            <h3 class="flex items-center text-xl font-special-gothic font-extrabold mb-2"><span class="text-2xl mr-2">📝</span>Additional Details</h3>
            <p class="text-xl">{{ report.additionalDetails }}</p>
          </div>
				</div>
      </div>
      <div v-if="!report.paid" class="bg-white p-5 md:p-20 border-2 border-black border-shadow-primary text-center">
        <h2 class="text-3xl md:text-4xl font-special-gothic font-bold mb-4">Get Your Full Report</h2>
        <p class="text-xl mb-5 md:mb-8">Unlock the complete analysis and recommendations for your business.</p>
        <button 
          @click="goToPayment" 
          class="inline-flex items-center px-2 py-4 md:px-8 md:py-4 border-2 border-black text-lg md:text-xl font-special-gothic text-white bg-secondary transition-all duration-300 transform hover:-translate-x-1 hover:-translate-y-1"
        >
				<span class="mr-2 text-2xl hidden md:block">👉</span>Purchase Full Report - $5.00
        </button>
        <div class="mt-6">
          <button
            @click="refreshPaymentStatus"
            class="inline-flex items-center px-2 py-2 md:px-6 md:py-2 border-2 border-black text-base md:text-lg font-special-gothic text-black bg-primary transition-all duration-300"
            :disabled="verifyingPayment"
          >
            <div v-if="verifyingPayment" class="mr-2">
              <svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
            <div v-else class="mr-2">
              <span class="text-xl">🔄</span>
            </div>
            {{ verifyingPayment ? 'Checking Payment Status...' : 'Already Paid? Refresh Status' }}
          </button>
        </div>
      </div>

      <!-- Full Report Section -->
      <div v-else class="bg-white p-5 md:p-8 border-2 border-black border-shadow-primary report-content report-content-full">
        <div class="text-xl prose max-w-none" v-html="formattedFullContent"></div>
        <ReportPDF 
          :report="report"
          :formatted-content="formattedFullContent"
          @error="handlePDFError"
        />
      </div>
			<div class="mt-8 text-center">
				<span class="bg-black text-white font-mono px-3 py-2">🤖 Created by ExitSnapAI</span>
			</div>

      <!-- Email Modal -->
      <!-- <div v-if="emailModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white p-8 rounded-lg max-w-md w-full mx-4">
          <h3 class="text-2xl font-special-gothic font-bold mb-4">Send Report to Email</h3>
          <p class="text-gray-600 mb-4">Enter your email address to receive a link to this report.</p>
          
          <div class="mb-4">
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              id="email"
              v-model="emailAddress"
              class="w-full px-4 py-2 border-2 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="your@email.com"
              :disabled="sendingEmail"
            />
          </div>
          
          <div class="flex justify-end gap-4">
            <button
              @click="emailModal = false"
              class="px-4 py-2 border-2 border-black text-lg font-bold bg-white hover:bg-gray-50"
              :disabled="sendingEmail"
            >
              Cancel
            </button>
            <button
              @click="sendToEmail"
              class="px-4 py-2 border-2 border-black text-lg font-bold bg-primary text-white hover:bg-primary-dark"
              :disabled="sendingEmail || !emailAddress"
            >
              {{ sendingEmail ? 'Sending...' : 'Send' }}
            </button>
          </div>
        </div>
      </div> -->
    </div>
  </div>
</template>

<script>
import ReportPDF from '~/components/ReportPDF.vue';

export default {
  components: {
    ReportPDF
  },
  data() {
    return {
      loading: true,
      error: null,
      report: null,
      downloading: false,
      linkCopied: false,
      sendingEmail: false,
      emailModal: false,
      emailAddress: '',
      verifyingPayment: false
    }
  },
  computed: {
    formattedFullContent() {
      if (!this.report?.fullContent) return '';
      
      // Replace markdown-style headers and lists with HTML
      let content = this.report.fullContent
        // .replace(/\n\n/g, '<br><br>')
        // .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        // .replace(/\*(.*?)\*/g, '<em>$1</em>')
        // .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold mb-4 mt-6 text-blue-800">$1</h1>')
        // .replace(/^## (.*$)/gm, '<h2 class="text-xl font-semibold mb-3 mt-5 text-blue-700">$1</h2>')
        // .replace(/^### (.*$)/gm, '<h3 class="text-lg font-semibold mb-2 mt-4 text-blue-600">$1</h3>')
        // .replace(/^\d+\. (.*$)/gm, '<li class="list-none mb-2">$1</li>')
        // .replace(/^- (.*$)/gm, '<li class="list-none mb-2">$1</li>');
      
      // Wrap lists in <ul> or <ol> tags
      // const listItemRegex = /<li class="list-none mb-2">(.*?)<\/li>/g;
      // const matches = [...content.matchAll(listItemRegex)];
      
      // if (matches.length > 0) {
      //   let lastIndex = 0;
      //   let result = '';
        
      //   for (let i = 0; i < matches.length; i++) {
      //     const match = matches[i];
      //     const nextMatch = matches[i + 1];
          
      //     // Add the text before the current match
      //     result += content.substring(lastIndex, match.index);
          
      //     // If this is the first match or the previous match is not adjacent, start a new list
      //     if (i === 0 || match.index - (matches[i - 1].index + matches[i - 1][0].length) > 10) {
      //       result += '<ul class="list-disc my-3 space-y-2">';
      //     }
          
      //     // Add the current match
      //     result += match[0];
          
      //     // If this is the last match or the next match is not adjacent, end the list
      //     if (i === matches.length - 1 || nextMatch.index - (match.index + match[0].length) > 10) {
      //       result += '</ul>';
      //     }
          
      //     lastIndex = match.index + match[0].length;
      //   }
        
      //   // Add any remaining text
      //   result += content.substring(lastIndex);
      //   content = result;
      // }
      
      return content;
    }
  },
  head() {
    return {
      title: `${this.report?.companyName || 'Report'} Exit Report | ExitSnapAI`,
      meta: [
        {
          hid: 'robots',
          name: 'robots',
          content: 'noindex, nofollow'
        },
        {
          hid: 'description',
          name: 'description',
          content: 'Private Exit Report'
        }
      ]
    }
  },
  async mounted() {
    try {
      const reportId = this.$route.params.id;
      
      // First, get the report
      const reportResponse = await this.$axios.get(`/api/report/${reportId}`);
      
      if (!reportResponse.data.success) {
        this.error = 'Report not found';
        return;
      }
      
      this.report = reportResponse.data.report;
      
      // Check if we're coming from a successful payment
      const sessionId = this.$route.query.session_id;
      
      // If we have a session ID or the report is not paid, verify payment
      if (sessionId || !this.report.paid) {
        try {
          const paymentResponse = await this.$axios.post('/api/payment/verify', {
            reportId: reportId,
            sessionId: sessionId // Include session ID if available
          });
          
          if (paymentResponse.data.success) {
            if (paymentResponse.data.paid) {
              // Update report data with new payment status
              const updatedReportResponse = await this.$axios.get(`/api/report/${reportId}`);
              if (updatedReportResponse.data.success) {
                this.report = updatedReportResponse.data.report;
              }
            } else if (sessionId) {
              // If we have a session ID but payment is not verified, show error
              this.error = 'Payment verification failed. Please try refreshing the page or contact support if the issue persists.';
            }
          } else {
            // Only show error if we came from payment
            if (sessionId) {
              this.error = paymentResponse.data.message || 'Payment verification failed. Please contact support if the issue persists.';
            }
          }
        } catch (paymentError) {
          console.error('Error verifying payment:', paymentError);
          // Only show error if we came from payment
          if (sessionId) {
            this.error = 'An error occurred while verifying your payment. Please try refreshing the page.';
          }
        }
      }
    } catch (error) {
      console.error('Error fetching report:', error);
      this.error = 'Failed to load report. Please try again later.';
    } finally {
      this.loading = false;
    }
  },
  methods: {
    async goToPayment() {
      try {
        const response = await this.$axios.post('/api/payment/create-session', {
          reportId: this.report.id
        });
        
        if (response.data.success) {
          window.location.href = response.data.url;
        } else {
          this.error = 'Failed to create payment session';
        }
      } catch (error) {
        console.error('Error creating payment session:', error);
        this.error = 'Failed to create payment session';
      }
    },
    async downloadPdf() {
      if (!this.report) return;
      
      this.downloading = true;
      
      try {
        // Import the PDF generation libraries dynamically
        const html2canvas = await import('html2canvas');
        const jsPDF = await import('jspdf');
        
        // Get the report content element
        const element = document.querySelector('.report-content');
        if (!element) throw new Error('Report content not found');
        
        // Capture the report as an image
        const canvas = await html2canvas.default(element, {
          scale: 2,
          useCORS: true,
          logging: false
        });
        
        // Calculate dimensions
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF.default('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
        const imgX = (pdfWidth - imgWidth * ratio) / 2;
        
        // Add title
        pdf.setFontSize(18);
        pdf.text(`Exit Report: ${this.report.companyName}`, pdfWidth / 2, 15, { align: 'center' });
        
        // Add date
        pdf.setFontSize(10);
        pdf.text(`Generated on ${new Date(this.report.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, pdfWidth / 2, 22, { align: 'center' });
        
        // Determine how many pages we need
        const totalPages = Math.ceil(imgHeight * ratio / (pdfHeight - 30));
        
        for(let i = 0; i < totalPages; i++) {
          if (i > 0) pdf.addPage();
          
          const srcY = i * (pdfHeight - 30) / ratio;
          const imgHeightToDraw = Math.min(imgHeight - srcY, (pdfHeight - 30) / ratio);
          
          pdf.addImage(
            imgData, 
            'PNG', 
            imgX, 
            30, 
            imgWidth * ratio, 
            imgHeightToDraw * ratio,
            undefined,
            'FAST',
            0,
            srcY,
            imgWidth,
            imgHeightToDraw
          );
          
          pdf.setFontSize(8);
          pdf.text(`Page ${i + 1} of ${totalPages}`, pdfWidth / 2, pdfHeight - 10, { align: 'center' });
        }
        
        pdf.save(`Exit_Report_${this.report.companyName.replace(/\s+/g, '_')}.pdf`);
      } catch (error) {
        console.error('Error generating PDF:', error);
        this.error = 'Failed to generate PDF';
      } finally {
        this.downloading = false;
      }
    },
    copyLink() {
      const reportUrl = window.location.href;
      navigator.clipboard.writeText(reportUrl).then(() => {
        this.linkCopied = true;
        setTimeout(() => {
          this.linkCopied = false;
        }, 2000);
      });
    },
    shareReport() {
      if (navigator.share) {
        navigator.share({
          title: `${this.report.companyName} Exit Report`,
          text: `Check out this comprehensive exit report for ${this.report.companyName}`,
          url: window.location.href
        }).catch(console.error);
      } else {
        this.copyLink();
      }
    },
    // async sendToEmail() {
    //   if (!this.emailAddress) {
    //     this.$toast.error('Please enter a valid email address');
    //     return;
    //   }

    //   this.sendingEmail = true;
    //   try {
    //     // В реальном приложении здесь будет API запрос
    //     // Для демонстрации используем setTimeout
    //     await new Promise(resolve => setTimeout(resolve, 1000));
        
    //     // Отправляем email через API
    //     const response = await this.$axios.post('/api/report/send-email', {
    //       reportId: this.report.id,
    //       email: this.emailAddress,
    //       reportUrl: window.location.href,
    //       companyName: this.report.companyName
    //     });
        
    //     if (response.data.success) {
    //       this.$toast.success('Report link sent to your email!');
    //       this.emailModal = false;
    //       this.emailAddress = '';
    //     } else {
    //       this.$toast.error('Failed to send email');
    //     }
    //   } catch (error) {
    //     console.error('Error sending email:', error);
    //     this.$toast.error('Failed to send email. Please try again later.');
    //   } finally {
    //     this.sendingEmail = false;
    //   }
    // },
    // openEmailModal() {
    //   this.emailModal = true;
    // }
    handlePDFError(error) {
      this.$toast.error(error || 'Failed to generate PDF');
    },
    async refreshPaymentStatus() {
      this.verifyingPayment = true;
      try {
        const response = await this.$axios.post('/api/payment/verify', {
          reportId: this.report.id
        });
        
        if (response.data.success) {
          if (response.data.paid) {
            // Update report data with new payment status
            const updatedReportResponse = await this.$axios.get(`/api/report/${this.report.id}`);
            if (updatedReportResponse.data.success) {
              this.report = updatedReportResponse.data.report;
            }
          } else {
            this.error = 'Payment verification failed. Please try refreshing the page or contact support if the issue persists.';
          }
        } else {
          this.error = response.data.message || 'Payment verification failed. Please contact support if the issue persists.';
        }
      } catch (error) {
        console.error('Error verifying payment:', error);
        this.error = 'An error occurred while verifying your payment. Please try refreshing the page.';
      } finally {
        this.verifyingPayment = false;
      }
    }
  }
}
</script> 
<style>
.button-link {
	box-shadow: 4px 4px 0 black;
}
.button-link:hover {
	box-shadow: 2px 2px 0 black;
}
</style>