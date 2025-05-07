const middleware = {}

middleware['redirect'] = require('../app/middleware/redirect.js')
middleware['redirect'] = middleware['redirect'].default || middleware['redirect']

export default middleware
