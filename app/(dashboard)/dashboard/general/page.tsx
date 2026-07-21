import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function GeneralPage() {
  return (
    <section className="flex-1 p-4 lg:p-8">
      <h1 className="text-lg lg:text-2xl font-medium text-gray-900 mb-6">
        General Settings
      </h1>

      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            账号资料保存功能依赖原 Postgres 用户表，已随数据库模块移除。
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
