<template>
  <div class="min-h-screen bg-primary py-8 px-4 md:py-12">
    <div class="max-w-5xl mx-auto bg-white p-5 md:p-8 border-2 border-black border-shadow-primary">
      <div class="text-center mb-12">
        <h1 class="text-3xl md:text-4xl font-special-gothic font-bold mb-4">Privacy Policy</h1>
        <p class="text-xl font-medium mb-8">Last Updated: {{ new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) }}</p>
      </div>
      <div class="space-y-8 text-xl leading-normal prose prose-lg mx-auto">
				<section>
        	<h2 class="text-2xl font-special-gothic font-bold mb-1">1. Introduction</h2>
					<p>
						Welcome to ExitSnapAI ("we," "our," or "us"). We are committed to protecting your privacy and the information you share with us. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website and services.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">2. Information We Collect</h2>
					<p class="mb-4">
						We collect the following types of information:
					</p>
					<ul class="list-disc pl-4">
						<li><strong>Company Information:</strong> When you generate a report, we collect information about your company, including name, website, revenue, industry, and other details you provide.</li>
						<li><strong>Payment Information:</strong> When you purchase a report, we process payment information through our secure payment processor, Stripe. We do not store complete payment details on our servers.</li>
						<li><strong>Usage Information:</strong> We collect information about how you interact with our website, including pages visited and features used.</li>
					</ul>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">3. How We Use Your Information</h2>
					<p class="mb-4">
						We use your information for the following purposes:
					</p>
					<ul class="list-disc pl-4">
						<li>To generate and deliver exit reports based on the information you provide</li>
						<li>To process payments for purchased reports</li>
						<li>To improve our website and services</li>
						<li>To communicate with you about your reports or account</li>
						<li>To comply with legal obligations</li>
					</ul>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">4. Data Security</h2>
					<p>
						We implement appropriate security measures to protect your information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">5. Data Retention</h2>
					<p>
						We retain your information for as long as necessary to provide our services and fulfill the purposes outlined in this Privacy Policy. If you request deletion of your data, we will delete or anonymize it unless we are legally required to retain certain information.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">6. Third-Party Services</h2>
					<p class="mb-4">
						We use third-party services for specific functions:
					</p>
					<ul class="list-disc pl-4 mb-4">
						<li><strong>Stripe:</strong> For processing payments</li>
						<!-- <li><strong>OpenAI:</strong> For generating report content</li> -->
					</ul>
					<p>
						These third parties have their own privacy policies, and we recommend reviewing them.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">7. Your Rights</h2>
					<p class="mb-4">
						Depending on your location, you may have rights regarding your personal information, including:
					</p>
					<ul class="list-disc pl-4 mb-4">
						<li>Accessing your personal information</li>
						<li>Correcting inaccurate information</li>
						<li>Deleting your information</li>
						<li>Restricting or objecting to processing</li>
					</ul>
					<p>
						To exercise these rights, please contact us at <a href="mailto:support@exitsnapai.com" class="text-secondary hover:underline">support@exitsnapai.com</a>.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">8. Changes to This Privacy Policy</h2>
					<p>
						We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
					</p>
				</section>
				<section>
					<h2 class="text-2xl font-special-gothic font-bold mb-1">9. Contact Us</h2>
					<p class="mb-4">
						If you have any questions about this Privacy Policy, please contact us at:
					</p>
					<p>
						Email: <a href="mailto:support@exitsnapai.com" class="text-secondary hover:underline">support@exitsnapai.com</a>
					</p>
				</section>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PrivacyPolicy',
  head() {
    return {
      title: 'ExitSnapAI | Privacy Policy',
      meta: [
        { hid: 'description', name: 'description', content: 'ExitSnapAI Privacy Policy - How we collect, use, and protect your information' },
				{
					hid: 'og:url',
					name: 'og:url',
					content: 'https://exitsnapai.com/privacy'
				},
				{
					hid: 'twitter:url',
					name: 'twitter:url',
					content: 'https://exitsnapai.com/privacy'
				}
      ]
    }
  }
}
</script> 