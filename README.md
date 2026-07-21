# 谛听 Web

这是基于 `nextjs/saas-starter` 精简后的谛听 Web 应用骨架。

## 当前状态

- 保留 Next.js App Router、React、Tailwind CSS 和基础 UI 组件。
- 已移除 Stripe 支付、Checkout、Webhook 和订阅管理模块。
- 已移除 Postgres、Drizzle、迁移、种子数据和数据库初始化脚本。
- 登录、账号设置和活动日志页面暂时保留为 UI 占位，不再连接后端。

## 技术栈

- **Framework**: Next.js
- **UI**: React + Tailwind CSS
- **Components**: shadcn/ui 风格组件

## 本地运行

```bash
pnpm install
pnpm dev
```

打开 http://localhost:3000 查看应用。

## 后续建议

需要持久化、认证或计费时，建议按谛听的真实业务模型重新接入，而不是恢复模板默认实现。
