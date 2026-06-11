module.exports = {
  apps: [
    {
      name: 'silveira-dashboard',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3001',
      instances: 2,
      exec_mode: 'cluster',
      watch: false,
      max_memory_restart: '500M',
      autorestart: true,
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
      error_file: '/home/silveira-dashboard/logs/dashboard-error.log',
      out_file: '/home/silveira-dashboard/logs/dashboard-out.log',
      time: true,
    },
  ],
};
