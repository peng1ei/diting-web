# 谛听 Web

这是基于 `nextjs/saas-starter` 精简后的谛听 Web 应用骨架。

## 当前状态

- 保留 Next.js App Router、React、Tailwind CSS 和基础 UI 组件。
- 已移除 Stripe 支付、Checkout、Webhook 和订阅管理模块。
- 已移除 Postgres、Drizzle、迁移、种子数据和数据库初始化脚本。
- 登录页已改为微信登录入口，账号设置和活动日志页面暂时保留为 UI 占位。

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

## 微信登录配置

登录页会直接展示微信扫码二维码，需要配置以下公开环境变量：

```bash
NEXT_PUBLIC_WECHAT_APP_ID=你的微信开放平台应用 AppID
NEXT_PUBLIC_WECHAT_REDIRECT_URI=https://你的域名/api/auth/wechat/callback
```

备用跳转接口 `/api/auth/wechat` 仍可使用，需要服务端环境变量：

```bash
WECHAT_APP_ID=你的微信开放平台应用 AppID
WECHAT_REDIRECT_URI=https://你的域名/api/auth/wechat/callback
```

当前只实现了微信授权入口；授权回调、用户会话和账号绑定需要在接入认证数据层后继续实现。

## 后续建议

需要持久化、认证或计费时，建议按谛听的真实业务模型重新接入，而不是恢复模板默认实现。
