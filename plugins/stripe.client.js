import { loadStripe } from '@stripe/stripe-js'

export default async function ({ $config }, inject) {
  const stripePromise = loadStripe($config.stripePublicKey)
  inject('stripe', await stripePromise)
} 