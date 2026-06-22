# CODEX_START_PROMPT.md

你可以把下面这段复制给 Codex：

---

请先阅读本项目根目录中的以下文件：

1. KNOWLEDGE_POLICY.md
2. PROJECT.md
3. AGENTS.md
4. DESIGN.md
5. BRAND.md
6. PRODUCT.md
7. EVIDENCE.md
8. FAQ.md
9. FACTS.md
10. TODO.md

然后为本项目创建一个 Next.js + TypeScript + Tailwind CSS 的 AI Native 单页品牌官网。

项目要求：

- 一个品牌，一个产品，一个单页
- 不做商城
- 不做后台
- 不做登录
- 不做渠道跳转
- 不做表单
- 不写购买诱导
- 重点展示品牌、产品、事实、证据、FAQ、免责声明
- 所有内容必须遵守 KNOWLEDGE_POLICY.md
- 不得虚构任何证据、认证、检测、专利、用户评价
- 待核验内容必须用“待核验”或谨慎说明方式展示

页面模块：

1. Hero
2. Product Facts
3. Ingredients
4. Usage & Cautions
5. Evidence Center
6. Cooperation Materials
7. FAQ
8. Disclaimer

技术要求：

- Next.js App Router
- TypeScript
- Tailwind CSS
- 组件化
- 移动端优先
- Semantic HTML
- 基础 SEO metadata
- FAQPage JSON-LD
- Product JSON-LD，但不得包含虚假 rating、review、price、availability

完成后请说明：

- 创建了哪些文件
- 如何本地运行
- 哪些内容来自事实源
- 哪些内容仍待核验


---

## v1.1 给 Codex 的新增要求

新增证书和科学家合作资料后，请在开发官网时遵守：

1. 证书模块只能展示 `EVIDENCE.md` 和 `FACTS.md` 中已列出的证书名称、机构、代码、日期。
2. 不要写“美国政府认证”“欧盟认证”“瑞士政府批准”“联合国认证”。
3. 科学家合作模块只能说明“合作素材/授权资料”，不得写“研发本产品”“证明产品有效”“诺奖技术”。
4. Evidence Section 建议加一句说明：证书和合作资料用于说明品牌荣誉及合作素材，不等同于医学疗效证明。
5. FAQ Section 必须保留“本产品不是药品，不能代替药物”的说明。
