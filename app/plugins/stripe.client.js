import { loadStripe } from '@stripe/stripe-js'
 
export default async function ({ $config }) {
  // Load Stripe with public key from configuration
  return await loadStripe($config.stripePublicKey)
} 