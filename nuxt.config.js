export default {
  // Global page headers
  head: {
    title: 'AI Exit Report & Snapshot Generator | ExitSnapAI',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'description', content: 'Generate your acquisition snapshot with AI — instantly see your valuation, exit pitch, and potential acquirers. Get your exit report now.' },
      { name: 'robots', content: 'index, follow' },
      
      // Open Graph / Facebook
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: 'AI Exit Report & Snapshot Generator | ExitSnapAI' },
      { property: 'og:description', content: 'Generate your acquisition snapshot with AI — instantly see your valuation, exit pitch, and potential acquirers. Get your exit report now.' },
      { property: 'og:image', content: '/social-image.jpg' },
      { property: 'og:site_name', content: 'ExitSnapAI' },
      
      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'AI Exit Report & Snapshot Generator | ExitSnapAI' },
      { name: 'twitter:description', content: 'Generate your acquisition snapshot with AI — instantly see your valuation, exit pitch, and potential acquirers. Get your exit report now.' },
    ],
    link: [
      { rel: 'icon', type: 'image/png', href: '/favicon-exitsnapai.png' },
      { rel: 'apple-touch-icon', href: '/favicon-exitsnapai.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,200..1000;1,200..1000&family=Special+Gothic+Expanded+One&display=swap' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Mulish:ital,wght@0,200..1000;1,200..1000&family=Special+Gothic+Expanded+One&display=swap' },
    ],
    script: [
      {
        src: `https://www.googletagmanager.com/gtag/js?id=G-C1Q4DT8QN9`,
        async: true
      },
      {
        innerHTML: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-C1Q4DT8QN9X', {
            'cookie_flags': 'SameSite=None;Secure',
            'consent_mode': {
              'analytics_storage': 'denied'
            }
          });
        `
      }
    ]
  },

  // Global CSS
  css: [
    '~/assets/css/main.css'
  ],

  // Plugins to run before rendering page
  plugins: [
    { src: '~/plugins/stripe.client.js', mode: 'client' }
  ],

  // Auto import components
  components: true,

  // Modules for dev and build
  buildModules: [
    ['@nuxtjs/tailwindcss', {
      jit: true,
      exposeConfig: true
    }]
  ],

  tailwindcss: {
    jit: true,
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config.js',
    exposeConfig: true
  },

  // Modules
  modules: [
    '@nuxtjs/axios',
    '@nuxtjs/pwa'
  ],

  // Axios module configuration
  axios: {
    baseURL: '/api',
    proxy: true
  },

  // Server configuration
  server: {
    host: '0.0.0.0',
    port: 3000
  },

  // Proxy configuration
  proxy: {
    '/api': {
      target: process.env.API_URL || 'http://localhost:3000',
      changeOrigin: true,
      secure: false,
      headers: {
        'X-Forwarded-Proto': 'https',
        'X-Forwarded-Host': 'exitsnapai.com'
      }
    }
  },

  // PWA module configuration
  pwa: {
    manifest: {
      name: 'ExitSnapAI',
      short_name: 'ExitSnapAI',
      description: 'AI-powered Exit Report Generator',
      lang: 'en',
      icons: [
        {
          src: '/favicon-exitsnapai.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/favicon-exitsnapai.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ]
    },
    icon: {
      fileName: 'favicon-exitsnapai.png',
      sizes: [64, 120, 144, 152, 192, 384, 512]
    }
  },

  // Server Middleware
  serverMiddleware: [
    { 
      path: '/api', 
      handler: '~/server/api/index.js' 
    }
  ],

  // Build Configuration
  build: {
    transpile: ['@stripe/stripe-js'],
    extend(config, { isDev, isClient }) {
      // Добавляем заголовки безопасности
      config.headers = {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'X-XSS-Protection': '1; mode=block',
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
      }
    }
  },

  // Environment variables
  publicRuntimeConfig: {
    apiUrl: process.env.API_URL || 'https://exitsnapai.com',
    frontendUrl: process.env.FRONTEND_URL || 'https://exitsnapai.com',
    stripePublicKey: process.env.STRIPE_PUBLIC_KEY
  },

  privateRuntimeConfig: {
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
    openaiApiKey: process.env.OPENAI_API_KEY
  },
  
  // Nuxt 2 directory structure
  srcDir: 'app/',
  
  // Make environment variables available to server middleware
  env: {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    STRIPE_PUBLIC_KEY: process.env.STRIPE_PUBLIC_KEY
  },

  // Generate configuration
  generate: {
    fallback: true
  }
} 