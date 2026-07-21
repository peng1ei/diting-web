import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PricingPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-8 max-w-xl mx-auto">
        <PricingCard
          name="基础版"
          description="适合早期验证和内部试用。"
          features={[
            '轻量前端骨架',
            '无支付依赖',
            '无 Postgres 依赖',
          ]}
        />
        <PricingCard
          name="产品版"
          description="后续可按谛听业务模型接入真实计费。"
          features={[
            '自定义业务流程',
            '可替换数据层',
            '按需接入支付服务',
          ]}
        />
      </div>
    </main>
  );
}

function PricingCard({
  name,
  description,
  features,
}: {
  name: string;
  description: string;
  features: string[];
}) {
  return (
    <div className="pt-6">
      <h2 className="text-2xl font-medium text-gray-900 mb-2">{name}</h2>
      <p className="text-sm text-gray-600 mb-4">
        {description}
      </p>
      <p className="text-4xl font-medium text-gray-900 mb-6">
        待定
        <span className="text-xl font-normal text-gray-600"> / 按需设计</span>
      </p>
      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check className="h-5 w-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>
      <Button asChild variant="outline" className="w-full rounded-full">
        <Link href="/dashboard">进入工作台</Link>
      </Button>
    </div>
  );
}
