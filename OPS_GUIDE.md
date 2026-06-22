# VKIK 品牌官网运维手册

本手册用于 VKIK 品牌官网上线后的日常运维。

---

## 1. 服务结构

```text
用户浏览器
  ↓
Nginx :80 / :443
  ↓
http://127.0.0.1:3000
  ↓
Next.js 应用
  ↓
app / lib / assets / md 知识文件
```

生产进程名称：

```bash
vkik-site
```

PM2 启动命令：

```bash
pm2 start npm --name vkik-site -- run start
```

---

## 2. 常用命令

进入项目目录：

```bash
cd /var/www/vkik-site
```

查看服务状态：

```bash
pm2 status
```

查看实时日志：

```bash
pm2 logs vkik-site
```

重启服务：

```bash
pm2 restart vkik-site
```

停止服务：

```bash
pm2 stop vkik-site
```

删除 PM2 进程：

```bash
pm2 delete vkik-site
```

重新构建：

```bash
npm run build
pm2 restart vkik-site
```

检查 Nginx 配置：

```bash
sudo nginx -t
```

重载 Nginx：

```bash
sudo systemctl reload nginx
```

---

## 3. 更新发布流程

1. 上传新代码或拉取新版本。
2. 进入项目目录。
3. 安装依赖。
4. 构建项目。
5. 重启 PM2。
6. 检查 Nginx。
7. 浏览器验收。

命令：

```bash
cd /var/www/vkik-site
npm install
npm run build
pm2 restart vkik-site
sudo nginx -t
sudo systemctl reload nginx
```

---

## 4. 日志位置

PM2 日志：

```bash
pm2 logs vkik-site
pm2 info vkik-site
```

Nginx 访问日志：

```bash
sudo tail -f /var/log/nginx/vkik-site.access.log
```

Nginx 错误日志：

```bash
sudo tail -f /var/log/nginx/vkik-site.error.log
```

---

## 5. 内容维护原则

本项目是官方知识源，不是营销落地页。更新内容时必须遵守：

- 先更新事实源 MD 文件。
- 再同步页面展示内容。
- 不新增未核验的功效、认证、奖项、专家观点。
- 不删除既有知识文件。
- 不破坏 `FACTS.md`、`PRODUCT.md`、`BRAND.md`、`EVIDENCE.md`、`FAQ.md` 的资料结构。

页面展示内容当前集中在：

```text
lib/site-content.ts
```

页面结构位于：

```text
app/page.tsx
```

---

## 6. 健康检查

应用本地检查：

```bash
curl -I http://127.0.0.1:3000
```

Nginx 对外检查：

```bash
curl -I http://your-domain.com
```

关键页面检查：

- 首页首屏加载正常。
- 产品图片轮播正常。
- `assets/products/` 图片正常显示。
- `assets/nobel/` 图片正常显示。
- 证书 PDF 链接可打开。
- FAQ、PRODUCT、BRAND 内容正常展示。

---

## 7. 资源与性能建议

- Nginx 负责对外访问与缓存策略。
- PM2 负责 Node.js 进程守护。
- 不建议直接暴露 `3000` 端口到公网。
- 云服务器安全组只开放 `80` 和 `443`。
- 如使用 HTTPS，确保证书自动续期正常。

