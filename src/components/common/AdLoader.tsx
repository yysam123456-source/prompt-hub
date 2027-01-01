'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { isMonetagEnabled } from '@/lib/config/ads';

/**
 * AdLoader - 按「广告开关中心」决定是否加载 Monetag 插页脚本。
 * SSR 阶段一律不渲染（初始 false），避免静态 HTML 出现 /monetag-vignette.js 的 preload；
 * 中心配置取不到时 fail-closed（全关）。
 */
export function AdLoader() {
  const [adsEnabled, setAdsEnabled] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const enabled = await isMonetagEnabled();
      if (!cancelled) {
        setAdsEnabled(enabled);
      }
    }

    check();
    return () => { cancelled = true; };
  }, []);

  if (!adsEnabled) return null;

  return (
    <Script
      id="monetag-vignette"
      src="/monetag-vignette.js"
      strategy="afterInteractive"
    />
  );
}
