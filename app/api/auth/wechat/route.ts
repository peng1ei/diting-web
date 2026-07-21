import { NextResponse } from 'next/server';

export function GET() {
  const appId = process.env.WECHAT_APP_ID;
  const redirectUri = process.env.WECHAT_REDIRECT_URI;

  if (!appId || !redirectUri) {
    return NextResponse.json(
      {
        error:
          'Missing WECHAT_APP_ID or WECHAT_REDIRECT_URI environment variable.'
      },
      { status: 500 }
    );
  }

  const searchParams = new URLSearchParams({
    appid: appId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'snsapi_login',
    state: crypto.randomUUID()
  });

  return NextResponse.redirect(
    `https://open.weixin.qq.com/connect/qrconnect?${searchParams.toString()}#wechat_redirect`
  );
}
