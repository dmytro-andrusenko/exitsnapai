export { default as ChatWidget } from '../../app/components/ChatWidget.vue'
export { default as CookieBanner } from '../../app/components/CookieBanner.vue'
export { default as Footer } from '../../app/components/Footer.vue'
export { default as Navbar } from '../../app/components/Navbar.vue'
export { default as PaymentModal } from '../../app/components/PaymentModal.vue'
export { default as ReportForm } from '../../app/components/ReportForm.vue'
export { default as ReportPDF } from '../../app/components/ReportPDF.vue'

// nuxt/nuxt.js#8607
function wrapFunctional(options) {
  if (!options || !options.functional) {
    return options
  }

  const propKeys = Array.isArray(options.props) ? options.props : Object.keys(options.props || {})

  return {
    render(h) {
      const attrs = {}
      const props = {}

      for (const key in this.$attrs) {
        if (propKeys.includes(key)) {
          props[key] = this.$attrs[key]
        } else {
          attrs[key] = this.$attrs[key]
        }
      }

      return h(options, {
        on: this.$listeners,
        attrs,
        props,
        scopedSlots: this.$scopedSlots,
      }, this.$slots.default)
    }
  }
}
