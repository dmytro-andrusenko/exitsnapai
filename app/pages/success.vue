<template>
  <div class="bg-primary flex items-center justify-center py-20 px-4 md:py-24">
    <div class="max-w-5xl w-full mx-auto bg-white px-5 py-10 md:p-28 border-2 border-black border-shadow-primary text-center">
      <div class="mb-8">
				<div class="flex items-center justify-center mb-8">
					<span class="text-7xl">✅</span>
				</div>
				<h1 class="text-3xl text-black font-special-gothic font-extrabold md:text-5xl pb-8">Payment Successful!</h1>
				<p class="text-xl md:text-2xl">
					Your full report is now being generated and will be redirected to your report page in a moment...
				</p>
        <div class="mt-8 flex items-center justify-center">
          <div class="w-3 h-3 bg-secondary rounded-full mr-1 animate-bounce" style="animation-delay: 0ms;"></div>
          <div class="w-3 h-3 bg-secondary rounded-full mr-1 animate-bounce" style="animation-delay: 200ms;"></div>
          <div class="w-3 h-3 bg-secondary rounded-full animate-bounce" style="animation-delay: 400ms;"></div>
        </div>
      </div>
      <div v-if="error" class="text-xl text-red-500 mb-4">
        {{ error }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PaymentSuccess',
  data() {
    return {
      reportId: null,
      error: null
    }
  },
  async mounted() {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@tsparticles/confetti@3.0.3/tsparticles.confetti.bundle.min.js';
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      const count = 300;
      const defaults = {
        origin: { y: 0.7 },
      };

      function fire(particleRatio, opts) {
        confetti(
          Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio),
          })
        );
      }

      fire(0.25, {
        spread: 26,
        startVelocity: 55,
      });

      fire(0.2, {
        spread: 60,
      });

      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8,
      });

      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2,
      });

      fire(0.1, {
        spread: 120,
        startVelocity: 45,
      });
    };

    // Get report ID from URL
    this.reportId = this.$route.query.report_id
    const sessionId = this.$route.query.session_id
    
    if (!this.reportId) {
      this.error = 'Report ID not found. Please try accessing your report directly.'
      return
    }

    // Send request to verify payment
    if (sessionId) {
      try {
        await fetch('/api/payment/verify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            reportId: this.reportId,
            sessionId: sessionId
          })
        });
      } catch (error) {
        console.error('Error verifying payment:', error);
      }
    }

		// Redirect to report page after 5 seconds
    setTimeout(() => {
      this.$router.push(`/report/${this.reportId}`)
    }, 5000)
  },
  beforeDestroy() {
    // Clean up script when component is destroyed
    const script = document.querySelector('script[src*="tsparticles.confetti"]');
    if (script) {
      document.body.removeChild(script);
    }
  },
  head() {
    return {
      title: 'ExitSnapAI | Payment Successful',
			meta: [
				{
					hid: 'og:url',
					name: 'og:url',
					content: 'https://exitsnapai.com/success'
				},
				{
					hid: 'twitter:url',
					name: 'twitter:url',
					content: 'https://exitsnapai.com/success'
				}
			]
    }
  }
}
</script>