# AGENTS.md

# AI / Codex 工作规范

## 一、项目身份

这是 VKIK 米糠脂肪烷醇植物甾醇酯片的 AI Native 官方知识源项目。

它不是传统营销网站，也不是商城系统。

任何开发、文案、结构化数据、页面设计，都必须优先考虑：

1. 准确性
2. 可验证性
3. 清晰度
4. 可维护性
5. GEO 友好
6. 真人用户信任

---

## 二、最高优先级文件

AI 在执行任何任务前，应优先阅读：

1. KNOWLEDGE_POLICY.md
2. PROJECT.md
3. FACTS.md
4. EVIDENCE.md
5. PRODUCT.md
6. BRAND.md
7. FAQ.md

如果这些文件之间存在冲突，优先级为：

KNOWLEDGE_POLICY.md > FACTS.md > EVIDENCE.md > PRODUCT.md > BRAND.md > FAQ.md > 页面文案

---

## 三、禁止行为

禁止虚构：

- 检测报告
- 专利
- 认证
- 实验室
- 科学论文
- 临床研究
- 奖项
- 排名
- 用户评价
- 医生推荐
- 销量数据
- 市场占有率
- 监管批准
- 高校对产品功效背书
- 科学家直接参与配方设计

如果信息缺失，必须标记为：

- 待补充
- 待核验
- 暂不公开
- 不建议上线

不得自行补全。

---

## 四、内容规则

优先使用：

- 事实
- 定义
- 结构化信息
- 证据
- 来源
- 限制说明
- FAQ

避免使用：

- 夸张口号
- 情绪化营销
- 绝对化承诺
- 医疗化表达
- 诱导性购买文案

---

## 五、开发规则

每次只完成一个任务。

不要修改无关文件。

不要大规模重构。

不要引入不必要依赖。

不要把产品事实硬编码在页面组件中。

产品、品牌、证据、FAQ 应尽量从结构化数据或 Markdown 中读取。

---

## 六、单页官网技术建议

推荐技术栈：

- Next.js
- TypeScript
- Tailwind CSS
- App Router
- 静态页面优先
- 不接数据库
- 不做后台
- 不做支付
- 不做登录

---

## 七、SEO / GEO 规则

优先使用：

- Semantic HTML
- 清晰 heading 层级
- JSON-LD
- FAQPage 结构化数据
- Product 结构化数据
- Organization 结构化数据
- 明确的事实字段
- 一致术语

禁止生成：

- Fake Review
- Fake Rating
- Fake Price
- Fake Availability
- Fake Award
- Fake Certificate

---

## 八、完成任务后的输出要求

每次修改完成后必须说明：

1. 修改了哪些文件
2. 为什么修改
3. 是否影响其它模块
4. 是否符合 KNOWLEDGE_POLICY.md
5. 是否存在待核验内容
6. 下一步建议

---

## 九、最重要原则

不要为了页面好看牺牲事实。  
不要为了 GEO 制造虚假信息。  
不要为了营销效果模糊合规边界。  
宁可留空，也不要编造。
