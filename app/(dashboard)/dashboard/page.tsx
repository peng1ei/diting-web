import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const modules = [
  {
    title: '产品工作台',
    description: '这里可以继续承载谛听 Web 的核心业务入口。'
  },
  {
    title: '数据层待定',
    description: 'Postgres 和 Drizzle 已移除，后续可按实际需求接入新的存储方案。'
  },
  {
    title: '支付已移除',
    description: 'Stripe Checkout、Webhook 和订阅管理已不再参与当前应用。'
  }
];

export default function DashboardPage() {
  return (
    <section className="flex-1 p-4 lg:p-8">
      <h1 className="text-lg lg:text-2xl font-medium mb-6">谛听工作台</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {modules.map((module) => (
          <Card key={module.title}>
            <CardHeader>
              <CardTitle>{module.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {module.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
