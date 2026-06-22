# VKIK 品牌官网上线验收清单

上线前逐项检查，全部通过后再切换正式域名流量。

---

## 1. 代码与资料完整性

- [ ] `package.json` 存在。
- [ ] `package-lock.json` 存在。
- [ ] `app/page.tsx` 存在。
- [ ] `lib/site-content.ts` 存在。
- [ ] `assets/products/` 图片存在。
- [ ] `assets/nobel/` 图片存在。
- [ ] `assets/certificates/` PDF 存在。
- [ ] `FACTS.md` 存在。
- [ ] `PRODUCT.md` 存在。
- [ ] `BRAND.md` 存在。
- [ ] `EVIDENCE.md` 存在。
- [ ] `FAQ.md` 存在。
- [ ] 未删除任何既有 MD 知识文件。

---

## 2. 构建验收

```bash
npm install
npm run build
```

- [ ] `npm install` 成功。
- [ ] `npm run build` 无报错。
- [ ] `.next/` 构建产物存在。

---

## 3. PM2 验收

启动命令：

```bash
pm2 start npm --name vkik-site -- run start
```

检查：

```bash
pm2 status
pm2 logs vkik-site
curl -I http://127.0.0.1:3000
```

- [ ] PM2 中存在 `vkik-site`。
- [ ] 服务状态为 `online`。
- [ ] 本机 `127.0.0.1:3000` 可访问。
- [ ] PM2 日志无启动错误。

---

## 4. Nginx 验收

```bash
sudo nginx -t
sudo systemctl reload nginx
curl -I http://your-domain.com
```

- [ ] Nginx 配置检查通过。
- [ ] Nginx reload 成功。
- [ ] 域名可访问。
- [ ] 外部访问由 Nginx 转发到 `127.0.0.1:3000`。
- [ ] 不直接暴露公网 `3000` 端口。

---

## 5. 页面功能验收

- [ ] 首页首屏正常显示。
- [ ] 左上角显示 `VKIK品牌官网`。
- [ ] 右上角显示 `📞400-811-9856`。
- [ ] Hero 右侧 8 张产品图轮播正常。
- [ ] 轮播约每 1.5 秒切换一张。
- [ ] 产品介绍模块正常。
- [ ] 产品信息模块正常。
- [ ] 核心成分模块正常。
- [ ] 品牌背书资料模块图片正常。
- [ ] 证据中心证书条目正常。
- [ ] FAQ 模块正常。
- [ ] 免责声明正常。

---

## 6. 内容合规验收

- [ ] 页面未新增未核验功效。
- [ ] 页面未新增未核验证书。
- [ ] 页面未新增未核验专家观点。
- [ ] 页面未使用用户疗效见证。
- [ ] 页面未宣称治疗疾病。
- [ ] 页面未宣称替代药物。
- [ ] 页面保留必要免责声明。

---

## 7. 资源加载验收

- [ ] 产品图片加载正常。
- [ ] 背书图片加载正常。
- [ ] 证书 PDF 链接可打开。
- [ ] 浏览器控制台无 404 静态资源错误。
- [ ] 移动端首屏布局可读。
- [ ] 桌面端布局无明显重叠。

---

## 8. 上线记录

上线时间：

```text
待填写
```

上线版本：

```text
待填写
```

负责人：

```text
待填写
```

