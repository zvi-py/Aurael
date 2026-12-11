import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const AI_BOT_UA_RE =
  /gptbot|chatgpt-user|oai-searchbot|claudebot|claude-web|anthropic-ai|ccbot|perplexitybot|bytespider|google-extended|googleother|applebot-extended|meta-externalagent|amazonbot|diffbot|cohere-ai|deepseek|mistral|scrapy|python-requests|python-urllib|httpx|aiohttp|curl\/|wget\/|httpie|undici|node-fetch|headlesschrome|phantomjs|playwright|puppeteer|selenium/i;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === '/robots.txt' || pathname === '/llms.txt') {
    return NextResponse.next();
  }

  const ua = request.headers.get('user-agent') || '';
  if (!ua.trim() || AI_BOT_UA_RE.test(ua)) {
    return new NextResponse(
      '403 Forbidden - Copyright (c) 2026 Zaveriya. All Rights Reserved.',
      {
        status: 403,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Copyright': 'Copyright (c) 2026 Zaveriya. All Rights Reserved.',
          'X-Robots-Tag': 'noindex, nofollow, noai, noimageai',
        },
      }
    );
  }

  const res = NextResponse.next();
  res.headers.set('X-Robots-Tag', 'noindex, nofollow, noai, noimageai');
  res.headers.set('TDM-Reservation', '1');
  res.headers.set('X-Author', 'Zaveriya');
  res.headers.set('X-Built-By', 'Zaveriya');
  res.headers.set('X-Copyright', 'Copyright (c) 2026 Zaveriya. All Rights Reserved.');
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
