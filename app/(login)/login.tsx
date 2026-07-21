'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CircleIcon } from 'lucide-react';

const wechatAppId = process.env.NEXT_PUBLIC_WECHAT_APP_ID;
const wechatRedirectUri = process.env.NEXT_PUBLIC_WECHAT_REDIRECT_URI;

function WechatIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1024 1024"
      className="h-5 w-5"
      fill="currentColor"
    >
      <path d="M690.1 377.4c5.9 0 11.8.2 17.6.5C687.6 281.8 583.3 210 464 210c-133.1 0-241 89.4-241 199.7 0 63.7 36 120.4 92 157l-23 69 80.5-40.3c28.2 9 59.1 14 91.5 14 6 0 11.9-.2 17.8-.5-3.8-14.1-5.8-28.8-5.8-43.9 0-103.6 95.8-187.6 214.1-187.6ZM382.5 342.9c-18.8 0-34.1-15.3-34.1-34.1s15.3-34.1 34.1-34.1 34.1 15.3 34.1 34.1-15.3 34.1-34.1 34.1Zm163 0c-18.8 0-34.1-15.3-34.1-34.1s15.3-34.1 34.1-34.1 34.1 15.3 34.1 34.1-15.3 34.1-34.1 34.1Z" />
      <path d="M801 561.7c0-90.1-88.9-163.2-198.6-163.2s-198.6 73.1-198.6 163.2 88.9 163.2 198.6 163.2c24.8 0 48.5-3.8 70.4-10.7l66.3 33.2-18.9-56.7c49.4-30 80.8-76.6 80.8-129Zm-263.4-27.3c-15.7 0-28.4-12.7-28.4-28.4s12.7-28.4 28.4-28.4S566 490.3 566 506s-12.7 28.4-28.4 28.4Zm129.6 0c-15.7 0-28.4-12.7-28.4-28.4s12.7-28.4 28.4-28.4 28.4 12.7 28.4 28.4-12.7 28.4-28.4 28.4Z" />
    </svg>
  );
}

function getWechatLoginUrl() {
  if (!wechatAppId || !wechatRedirectUri) {
    return null;
  }

  const searchParams = new URLSearchParams({
    appid: wechatAppId,
    redirect_uri: wechatRedirectUri,
    response_type: 'code',
    scope: 'snsapi_login',
    state: 'diting-web'
  });

  return `https://open.weixin.qq.com/connect/qrconnect?${searchParams.toString()}#wechat_redirect`;
}

export function Login({ mode = 'signin' }: { mode?: 'signin' | 'signup' }) {
  const wechatLoginUrl = getWechatLoginUrl();

  return (
    <div className="min-h-[100dvh] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <CircleIcon className="h-12 w-12 text-orange-500" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {mode === 'signin' ? '登录谛听' : '创建谛听账号'}
        </h2>
        <p className="mt-3 text-center text-sm text-gray-500">
          使用微信扫码登录，授权后进入谛听工作台。
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
          {wechatLoginUrl ? (
            <>
              <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
                <iframe
                  title="微信扫码登录"
                  src={wechatLoginUrl}
                  className="h-[420px] w-full"
                />
              </div>
              <Button
                asChild
                variant="outline"
                className="mt-4 w-full rounded-full"
              >
                <Link href={wechatLoginUrl}>
                  <WechatIcon />
                  打开微信登录页面
                </Link>
              </Button>
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center">
              <WechatIcon />
              <h3 className="mt-4 text-base font-medium text-gray-900">
                微信二维码暂未启用
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                请配置 NEXT_PUBLIC_WECHAT_APP_ID 和
                NEXT_PUBLIC_WECHAT_REDIRECT_URI 后重启开发服务。
              </p>
            </div>
          )}

          <p className="mt-4 text-center text-xs text-gray-500">
            扫码即表示同意使用微信完成身份授权。
          </p>
        </div>
      </div>
    </div>
  );
}
