'use strict'

// Lints the project with ESLint (neostandard rules). The linter needs
// Node 22.13 or later; on older Node versions lint is skipped and only the
// specs run, so the package is still tested on every supported version.
var path = require('path')
var spawnSync = require('child_process').spawnSync

var parts = process.versions.node.split('.').map(Number)
var supported = parts[0] > 22 || (parts[0] === 22 && parts[1] >= 13)

if (!supported) {
  console.log('Skipping lint on Node ' + process.version + ' (needs Node 22.13 or later)')
  process.exit(0)
}

var eslintBin = path.join(path.dirname(require.resolve('eslint/package.json')), 'bin', 'eslint.js')
var result = spawnSync(process.execPath, [eslintBin, '.'], { stdio: 'inherit' })
process.exit(result.status === null ? 1 : result.status)
