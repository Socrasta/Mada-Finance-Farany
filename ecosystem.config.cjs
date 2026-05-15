module.exports = {
  apps: [{
    name: 'webapp',
    script: 'npx',
    args: 'http-server public_vercel -p 3000 -a 0.0.0.0 --cors -s --proxy "http://localhost:3000?"',
    env: { NODE_ENV: 'development' },
    watch: false,
    instances: 1,
    exec_mode: 'fork'
  }]
};
