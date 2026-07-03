"use client";

import Script from "next/script";

/**
 * Official Meta "Customer Chat" plugin. This is the real Messenger widget —
 * it shows your Page's actual availability and opens a genuine Messenger
 * thread, not a fake chat bubble. You must add your site's domain to
 * "Whitelisted Domains" in Meta App settings for it to render.
 */
export default function MessengerChat() {
  const pageId = process.env.NEXT_PUBLIC_FB_PAGE_ID;

  if (!pageId) return null;

  return (
    <>
      <div id="fb-root" />
      <div
        id="fb-customer-chat"
        className="fb-customerchat"
        data-page_id={pageId}
        data-attribution="biz_inbox"
      />
      <Script id="fb-sdk-init" strategy="afterInteractive">
        {`
          window.fbAsyncInit = function() {
            FB.init({
              xfbml: true,
              version: 'v20.0'
            });
          };
          (function(d, s, id) {
            var js, fjs = d.getElementsByTagName(s)[0];
            if (d.getElementById(id)) return;
            js = d.createElement(s); js.id = id;
            js.src = 'https://connect.facebook.net/en_US/sdk/xfbml.customerchat.js';
            fjs.parentNode.insertBefore(js, fjs);
          }(document, 'script', 'facebook-jssdk'));
        `}
      </Script>
    </>
  );
}
