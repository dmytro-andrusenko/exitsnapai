<template>
  <div class="min-h-screen bg-primary py-8 px-4 md:py-12">
    <div class="max-w-5xl mx-auto bg-white p-5 md:p-8 border-2 border-black border-shadow-primary">
			<div class="text-center mb-12">
				<h1 class="text-3xl md:text-4xl font-special-gothic font-bold mb-4">Terms and Conditions</h1>
			</div>
			<div class="space-y-8 text-xl leading-normal prose prose-lg">
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">1. Introduction</h2>
					<p>
						Welcome to ExitSnapAI. These Terms and Conditions govern your use of our website and services. 
						By accessing or using our website, you agree to these Terms. If you do not agree with any part of these terms, 
						you may not use our services.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">2. Definitions</h2>
					<p>"Service" refers to the ExitSnapAI website and all services provided therein.</p>
					<p>"User", "You", and "Your" refers to the individual accessing or using the Service.</p>
					<p>"Company", "We", "Us", and "Our" refers to ExitSnapAI.</p>
					<p>"Report" refers to any generated document or information produced by our Service.</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">3. Use of the Service</h2>
					<p>
						Our Service provides information and reports based on data you provide. These reports are generated using 
						algorithms and AI technology to provide insights about potential acquisition opportunities for your business.
					</p>
					<p class="mt-4">
						You agree to provide accurate information when using our Service. We are not responsible for the accuracy of 
						reports based on inaccurate input data.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">4. Payment Terms</h2>
					<p>
						Access to full reports requires payment as specified on our website. Payment is processed through our secure 
						third-party payment processor, Stripe.
					</p>
					<p class="mt-4">
						All payments are non-refundable unless explicitly stated otherwise. We reserve the right to change our pricing 
						at any time, with notice provided on our website.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">5. Intellectual Property</h2>
					<p>
						All content on our website, including but not limited to text, graphics, logos, images, and software, is the 
						property of ExitSnapAI and is protected by copyright and other intellectual property laws.
					</p>
					<p class="mt-4">
						Reports generated through our Service are provided for your personal use. You may not distribute, modify, 
						transmit, reuse, or sell the reports without our explicit written permission.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">6. Disclaimer of Warranties</h2>
					<p>
						Our Service and reports are provided "as is" without any warranties, expressed or implied. We do not guarantee 
						the accuracy, completeness, or usefulness of any report or information provided through our Service.
					</p>
					<p class="mt-4">
						The reports generated are for informational purposes only and should not be considered as financial, legal, or 
						business advice. We recommend consulting with appropriate professionals before making business decisions.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">7. Limitation of Liability</h2>
					<p>
						In no event shall ExitSnapAI, its directors, employees, partners, agents, suppliers, or affiliates 
						be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, 
						loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or 
						inability to access or use the Service.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">8. Privacy Policy</h2>
					<p>
						Your privacy is important to us. Our Privacy Policy, which is incorporated into these Terms by reference, 
						explains how we collect, use, and disclose information about you.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">9. Changes to Terms</h2>
					<p>
						We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting on 
						our website. Your continued use of the Service after any modifications constitutes your acceptance of the new Terms.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">10. Contact Information</h2>
					<p>
						If you have any questions about these Terms, please contact us at:
						<a href="mailto:support@exitsnapai.com" class="text-secondary underline">support@exitsnapai.com</a>
					</p>
				</section>
			</div>
  	</div>
	</div>
</template>
<script>
export default {
  name: 'TermsPage',
  computed: {
    currentDate() {
      const now = new Date();
      return now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  },
  head() {
    return {
      title: 'ExitSnapAI | Terms and Conditions',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Terms and conditions for using the ExitSnapAI service.'
        },
				{
					hid: 'og:url',
					name: 'og:url',
					content: 'https://exitsnapai.com/terms'
				},
				{
					hid: 'twitter:url',
					name: 'twitter:url',
					content: 'https://exitsnapai.com/terms'
				}
      ]
    };
  }
};
</script> 