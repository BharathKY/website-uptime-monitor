// Website uptime monitor. Run: node monitor.js google.com github.com
const fs = require('fs');

async function check(site) {
  const start = Date.now();
  let result;
  try {
    const res = await fetch(`https://${site}`, { signal: AbortSignal.timeout(5000) });
    result = `${res.ok ? 'UP' : 'PROBLEM'} (status ${res.status}, ${Date.now() - start} ms)`;
  } catch (err) {
    result = 'DOWN (no response)';
  }
  const line = `${new Date().toLocaleString()} | ${site} | ${result}`;
  console.log(line);
  fs.appendFileSync('uptime.log', line + '\n');
}

const sites = process.argv.slice(2);

if (sites.length === 0) {
  console.log('Usage: node monitor.js google.com github.com');
} else {
  const checkAll = () => sites.forEach(check);
  checkAll();
  setInterval(checkAll, 60000); // repeat every minute
}
