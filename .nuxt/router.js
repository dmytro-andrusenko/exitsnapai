import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _6f6f663e = () => interopDefault(import('../app/pages/privacy.vue' /* webpackChunkName: "pages/privacy" */))
const _6b8a658e = () => interopDefault(import('../app/pages/success.vue' /* webpackChunkName: "pages/success" */))
const _1961e43d = () => interopDefault(import('../app/pages/terms.vue' /* webpackChunkName: "pages/terms" */))
const _2f6efc46 = () => interopDefault(import('../app/pages/payment/cancel.vue' /* webpackChunkName: "pages/payment/cancel" */))
const _62ea8e16 = () => interopDefault(import('../app/pages/report/form.vue' /* webpackChunkName: "pages/report/form" */))
const _6f642608 = () => interopDefault(import('../app/pages/index.vue' /* webpackChunkName: "pages/index" */))
const _9aeb36ce = () => interopDefault(import('../app/pages/report/_id.vue' /* webpackChunkName: "pages/report/_id" */))
const _36c6ee15 = () => interopDefault(import('../app/pages/_.vue' /* webpackChunkName: "pages/_" */))

const emptyFn = () => {}

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: '/',
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/privacy",
    component: _6f6f663e,
    name: "privacy"
  }, {
    path: "/success",
    component: _6b8a658e,
    name: "success"
  }, {
    path: "/terms",
    component: _1961e43d,
    name: "terms"
  }, {
    path: "/payment/cancel",
    component: _2f6efc46,
    name: "payment-cancel"
  }, {
    path: "/report/form",
    component: _62ea8e16,
    name: "report-form"
  }, {
    path: "/",
    component: _6f642608,
    name: "index"
  }, {
    path: "/report/:id?",
    component: _9aeb36ce,
    name: "report-id"
  }, {
    path: "/*",
    component: _36c6ee15,
    name: "all"
  }],

  fallback: false
}

export function createRouter (ssrContext, config) {
  const base = (config._app && config._app.basePath) || routerOptions.base
  const router = new Router({ ...routerOptions, base  })

  // TODO: remove in Nuxt 3
  const originalPush = router.push
  router.push = function push (location, onComplete = emptyFn, onAbort) {
    return originalPush.call(this, location, onComplete, onAbort)
  }

  const resolve = router.resolve.bind(router)
  router.resolve = (to, current, append) => {
    if (typeof to === 'string') {
      to = normalizeURL(to)
    }
    return resolve(to, current, append)
  }

  return router
}
