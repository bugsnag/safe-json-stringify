'use strict'

// Runs the Jasmine specs in Node with jasmine-core only, so the test setup
// needs no browser, bundler or file-globbing dependencies.
var jasmineRequire = require('jasmine-core')
var jasmine = jasmineRequire.boot(jasmineRequire)
var env = jasmine.getEnv()

var passed = 0
var skipped = 0
var failures = []

function addFailures (name, result) {
  result.failedExpectations.forEach(function (failure) {
    failures.push(name + '\n    ' + failure.message + (failure.stack ? '\n' + failure.stack : ''))
  })
}

env.addReporter({
  specDone: function (result) {
    if (result.status === 'passed') {
      passed++
      process.stdout.write('.')
    } else if (result.status === 'failed') {
      process.stdout.write('F')
      addFailures(result.fullName, result)
    } else {
      // pending or disabled (xit, or every spec left out by a focused fit / fdescribe)
      skipped++
    }
  },
  suiteDone: function (result) {
    addFailures(result.fullName, result)
  },
  jasmineDone: function () {
    process.stdout.write('\n\n')
    failures.forEach(function (failure, i) {
      console.log((i + 1) + ') ' + failure + '\n')
    })
    console.log(passed + ' passed, ' + failures.length + ' failed, ' + skipped + ' skipped')
    // fail when no spec ran or any spec was skipped, so a broken spec file or
    // a committed fit / fdescribe / xit can't pass silently
    process.exitCode = failures.length === 0 && skipped === 0 && passed > 0 ? 0 : 1
  }
})

require('./safe-json-stringify.test.js')

env.execute()
