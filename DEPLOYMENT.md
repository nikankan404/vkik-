# VKIK 品牌官网生产部署说明

适用项目：VKIK 米糠脂肪烷醇植物甾醇酯片 AI Native 单页官网  
运行方式：Next.js + Node.js + PM2 + Nginx  
对外入口：Nginx  
应用监听：`http://127.0.0.1:3000`

---

## 1. 服务器要求

推荐环境：

- Linux 云服务器：Ubuntu 22.04 LTS 或 Debian 12
- Node.js：18 LTS 或更高版本
- npm：随 Node.js 安装
- PM2：进程守护
- Nginx：反向代理与域名入口

建议资源：

- CPU：1 核及以上
- 内存：1 GB 及以上
- 磁盘：10 GB 及以上

---

## 2. 安装基础环境

### 2.1 安装 Node.js 18+

推荐使用 NodeSource：

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
node -v
npm -v
```

确认 Node 版本为 `18.x` 或更高。

### 2.2 安装 PM2

```bash
sudo npm install -g pm2
pm2 -v
```

### 2.3 安装 Nginx

```bash
sudo apt-get update
sudo apt-get install -y nginx
nginx -v
```

---

## 3. 上传项目

将整个项目目录上传到服务器，例如：

```bash
/var/www/vkik-site
```

进入项目目录：

```bash
cd /var/www/vkik-site
```

确认关键文件存在：

```bash
ls package.json package-lock.json app lib assets FACTS.md PRODUCT.md BRAND.md FAQ.md
```

---

## 4. 安装依赖与构建

```bash
npm install
npm run build
```

构建成功后会生成 `.next/` 目录。

---

## 5. 使用 PM2 启动

项目生产运行必须使用：

```bash
pm2 start npm --name vkik-site -- run start
```

查看状态：

```bash
pm2 status
pm2 logs vkik-site
```

设置 PM2 开机自启：

```bash
pm2 save
pm2 startup
```

按 `pm2 startup` 输出的命令执行一次即可。

---

## 6. 配置 Nginx

复制项目中的 `NGINX.conf` 到 Nginx 站点配置目录：

```bash
sudo cp NGINX.conf /etc/nginx/sites-available/vkik-site.conf
sudo ln -s /etc/nginx/sites-available/vkik-site.conf /etc/nginx/sites-enabled/vkik-site.conf
```

编辑域名：

```bash
sudo nano /etc/nginx/sites-available/vkik-site.conf
```

将：

```nginx
server_name example.com www.example.com;
```

替换为实际域名。

检查配置：

```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

## 7. 域名绑定

在域名 DNS 控制台添加记录：

```text
类型：A
主机记录：@
记录值：服务器公网 IP

类型：A
主机记录：www
记录值：服务器公网 IP
```

等待 DNS 生效后访问：

```text
http://example.com
http://www.example.com
```

---

## 8. HTTPS 建议

生产环境建议使用 Certbot 配置 HTTPS：

```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com
```

证书续期测试：

```bash
sudo certbot renew --dry-run
```

---

## 9. 一键启动

项目提供 `start.sh`，用于安装依赖、构建并通过 PM2 启动：

```bash
chmod +x start.sh
./start.sh
```

---

## 10. 部署后验收

```bash
pm2 status
curl -I http://127.0.0.1:3000
curl -I http://example.com
```

浏览器检查：

- 首页是否正常加载
- 产品图片轮播是否显示
- 品牌背书图片是否显示
- FAQ 是否展开
- 产品、品牌、证据内容是否正常展示

