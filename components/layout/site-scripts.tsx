"use client";

import Script from "next/script";

const publisher = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();

export function SiteScripts() {
  return (
    <>
      <Script
        src="https://cloud.umami.is/script.js"
        data-website-id="1932d792-2720-4ed8-bb65-b1c7e98517f3"
        strategy="lazyOnload"
      />
      {publisher && /^ca-pub-\d{16}$/.test(publisher) && (
        <Script
          id="adsense"
          async
          crossOrigin="anonymous"
          strategy="lazyOnload"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`}
        />
      )}
    </>
  );
}
