<template>
  <div class="report-status-container">
    <div v-if="status === 'generating'" class="generating-status">
      <div class="flex flex-col items-center bg-white p-5 md:p-20 border-2 border-black border-shadow-primary text-center">
        <div class="mx-auto flex items-center justify-center mb-8">
					<span class="text-7xl">📄</span>
				</div>
        <h2 class="text-3xl md:text-4xl font-special-gothic font-bold mb-4">Your report is being generated</h2>
        <p class="text-xl mb-5 md:mb-8">The page will automatically update when the report is ready.</p>
        <div class="mt-4 flex items-center">
          <div class="w-3 h-3 bg-secondary rounded-full mr-1 animate-bounce" style="animation-delay: 0ms;"></div>
          <div class="w-3 h-3 bg-secondary rounded-full mr-1 animate-bounce" style="animation-delay: 200ms;"></div>
          <div class="w-3 h-3 bg-secondary rounded-full animate-bounce" style="animation-delay: 400ms;"></div>
        </div>
      </div>
    </div>
    <div v-else-if="status === 'unpaid'" class="unpaid-status">
      <div class="bg-white p-5 md:p-20 border-2 border-black border-shadow-primary 
      text-center">
				<h2 class="text-3xl md:text-4xl font-special-gothic font-bold mb-4">Get Your Full Report</h2>
        <p class="text-xl mb-5 md:mb-8">Unlock the complete analysis and recommendations for your business.
        </p>
        <slot name="payment-button"></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ReportStatusIndicator',
  props: {
    status: {
      type: String,
      default: 'unpaid',
      validator: (value) => ['unpaid', 'generating', 'completed'].includes(value)
    },
    reportId: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      checkInterval: null
    }
  },
  mounted() {
    // If report is generating, start checking its status
    if (this.status === 'generating') {
      this.startStatusCheck();
    }
    
    // Check for stuck paid reports without content (fallback mechanism)
    this.checkForStuckReport();
  },
  beforeUnmount() {
    this.stopStatusCheck();
  },
  methods: {
    startStatusCheck() {
      // Check status every 5 seconds
      this.checkInterval = setInterval(this.checkReportStatus, 5000);
    },
    stopStatusCheck() {
      if (this.checkInterval) {
        clearInterval(this.checkInterval);
      }
    },
    async checkReportStatus() {
      try {
        const response = await fetch(`/api/report/${this.reportId}`);
        const data = await response.json();
        
        if (data.success && data.report) {
          // If report is ready (status completed), reload the page
          if (data.report.status === 'completed' && data.report.fullContent) {
            this.stopStatusCheck();
            window.location.reload();
          }
        }
      } catch (error) {
        console.error('Error checking report status:', error);
      }
    },
    async checkForStuckReport() {
      try {
        const response = await fetch(`/api/report/${this.reportId}`);
        const data = await response.json();
        
        if (data.success && data.report) {
          // If report is paid but has no content and is not currently generating, trigger regeneration
          if (data.report.paid && !data.report.fullContent && data.report.status !== 'generating') {
            console.log('Detected stuck paid report, triggering regeneration:', this.reportId);
            await this.triggerReportRegeneration();
          }
        }
      } catch (error) {
        console.error('Error checking for stuck report:', error);
      }
    },
    async triggerReportRegeneration() {
      try {
        const response = await fetch(`/api/report/${this.reportId}/regenerate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          }
        });
        
        const data = await response.json();
        
        if (data.success) {
          console.log('Report regeneration triggered successfully');
          // Start checking status if not already checking
          if (!this.checkInterval) {
            this.startStatusCheck();
          }
          // Reload page to show generating status
          window.location.reload();
        } else {
          console.error('Failed to trigger report regeneration:', data.message);
        }
      } catch (error) {
        console.error('Error triggering report regeneration:', error);
      }
    }
  }
}
</script>