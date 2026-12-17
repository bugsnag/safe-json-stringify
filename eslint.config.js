'use strict'

const neostandard = require('neostandard')

module.exports = [
  ...neostandard({}),
  {
    // The package and its specs are plain ES5 for old browsers and Node
    // versions, and keep the spacing style the previous standard release
    // accepted.
    rules: {
      'no-var': 'off',
      'object-shorthand': 'off',
      '@stylistic/array-bracket-spacing': 'off',
      '@stylistic/object-curly-newline': 'off',
      '@stylistic/object-curly-spacing': 'off'
    }
  }
]
