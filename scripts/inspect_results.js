const { searchOne } = require('./test_single_ddg');

async function test() {
  const code = require('fs').readFileSync('scripts/test_single_ddg.js', 'utf8');
  eval(code);
}
