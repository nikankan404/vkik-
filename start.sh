#!/usr/bin/env bash
set -euo pipefail

APP_NAME="vkik-site"
APP_PORT="3000"

echo "==> VKIK site production start"
echo "==> Node version:"
node -v
echo "==> npm version:"
npm -v

echo "==> Installing dependencies"
npm install

echo "==> Building Next.js application"
npm run build

echo "==> Starting application with PM2"
if pm2 describe "$APP_NAME" >/dev/null 2>&1; then
  pm2 restart "$APP_NAME"
else
  pm2 start npm --name vkik-site -- run start
fi

echo "==> Saving PM2 process list"
pm2 save

echo "==> Current PM2 status"
pm2 status

echo "==> Done. Application should be available at http://127.0.0.1:${APP_PORT}"
