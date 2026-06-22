# VKIK 品牌官网故障回滚方案

本方案用于生产发布后出现故障时快速恢复服务。

---

## 1. 触发回滚的情况

出现以下情况时应考虑回滚：

- `npm run build` 失败。
- PM2 启动失败。
- Nginx 反代后页面不可访问。
- 首页白屏或资源大量 404。
- 产品图片、FAQ、证据中心等核心模块无法展示。
- 发布内容误加入未核验功效、证书、专家观点。
- 线上访问出现持续 5xx 错误。

---

## 2. 发布前备份

每次发布前，先备份当前版本：

```bash
cd /var/www
cp -a vkik-site vkik-site.backup.$(date +%Y%m%d%H%M%S)
```

也可保留最近两个稳定版本：

```text
/var/www/vkik-site
/var/www/vkik-site.prev
/var/www/vkik-site.backup.20260622120000
```

---

## 3. 快速回滚步骤

假设当前故障版本位于：

```text
/var/www/vkik-site
```

稳定备份位于：

```text
/var/www/vkik-site.prev
```

执行：

```bash
cd /var/www
mv vkik-site vkik-site.failed.$(date +%Y%m%d%H%M%S)
cp -a vkik-site.prev vkik-site
cd /var/www/vkik-site
npm install
npm run build
pm2 restart vkik-site
sudo nginx -t
sudo systemctl reload nginx
```

如果 PM2 中没有进程：

```bash
pm2 start npm --name vkik-site -- run start
pm2 save
```

---

## 4. Nginx 配置回滚

如果故障来自 Nginx 配置：

```bash
sudo cp /etc/nginx/sites-available/vkik-site.conf.bak /etc/nginx/sites-available/vkik-site.conf
sudo nginx -t
sudo systemctl reload nginx
```

建议每次修改 Nginx 前先备份：

```bash
sudo cp /etc/nginx/sites-available/vkik-site.conf /etc/nginx/sites-available/vkik-site.conf.bak
```

---

## 5. 验证回滚是否成功

```bash
pm2 status
curl -I http://127.0.0.1:3000
curl -I http://your-domain.com
```

浏览器检查：

- 首页可访问。
- 产品图片正常。
- 品牌背书资料正常。
- 证据中心正常。
- FAQ 正常。
- 免责声明正常。

---

## 6. 回滚后处理

回滚成功后，不要立即再次发布。应先完成：

- 查看 PM2 错误日志。
- 查看 Nginx 错误日志。
- 对比故障版本与稳定版本差异。
- 检查是否误改知识源 MD。
- 检查是否误加未核验内容。
- 在测试环境重新完成 `npm install`、`npm run build` 和页面验收。

常用日志命令：

```bash
pm2 logs vkik-site
sudo tail -n 200 /var/log/nginx/vkik-site.error.log
```
