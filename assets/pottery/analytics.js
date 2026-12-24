/* Data Pottery Analytics v1.0 (2026-12-24). Basic consent mode; GA4 only. */
(() => {
  'use strict';
  if (!['datapottery.com','www.datapottery.com'].includes(location.hostname)) return;
  const ID = 'G-K6ML5L28E4', KEY = 'dp.analytics.v1';
  const lang = (document.documentElement.lang || 'en').slice(0,2);
  const copy = {"en":["Analytics preferences","Allow optional Google Analytics cookies to help us understand how people use the site? The site works either way.","Allow analytics","No thanks","Privacy policy"],"ko":["분석 설정","사이트 이용 현황을 파악하기 위한 선택적 Google Analytics 쿠키를 허용할까요? 거부해도 모든 기능을 사용할 수 있습니다.","분석 허용","거부","개인정보처리방침"],"ja":["アクセス解析の設定","サイトの利用状況を把握するため、任意の Google Analytics Cookie を許可しますか？拒否しても全機能を利用できます。","許可する","拒否する","プライバシーポリシー"],"zh":["分析设置","是否允许可选的 Google Analytics Cookie，帮助我们了解网站使用情况？拒绝后仍可使用全部功能。","允许分析","拒绝","隐私政策"]};
  const t = copy[lang] || copy.en;
  const privacy = '/' + (copy[lang] ? lang : 'en') + '/privacy.html';
  const denied = {analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  let pref = null, loaded = false;
  try { pref = localStorage.getItem(KEY); } catch (_) {}
  window['ga-disable-'+ID] = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  window.gtag('consent','default',denied);
  function clean(url) { try { const u = new URL(url); return u.origin+u.pathname; } catch (_) { return ''; } }
  function start() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-'+ID] = false;
    window.gtag('consent','update',{...denied,analytics_storage:'granted'});
    window.gtag('js',new Date());
    window.gtag('set','allow_google_signals',false);
    window.gtag('set','allow_ad_personalization_signals',false);
    window.gtag('config',ID,{page_location:clean(location.href),page_referrer:clean(document.referrer)});
    const s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id='+ID; document.head.append(s);
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || pref !== 'yes') return;
      try { const u = new URL(a.href); if (u.origin === location.origin && /\.(csv|json|zip|xlsx|sqlite|parquet)$/i.test(u.pathname)) window.gtag('event','data_download',{file_name:u.pathname.split('/').pop(),link_url:clean(u.href)}); } catch (_) {}
    });
  }
  function erase() {
    for (const item of document.cookie.split(';')) {
      const name = item.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; domain=datapottery.com', '; domain=.datapottery.com']) document.cookie = name+'=; Max-Age=0; path=/'+domain+'; SameSite=Lax';
    }
  }
  const style = document.createElement('style');
  style.textContent = '#dp-analytics-panel{position:fixed;z-index:9999;bottom:16px;right:16px;width:min(380px,calc(100% - 32px));padding:18px;background:var(--bg,#fff);color:var(--ink,#142238);border:1px solid var(--line,#d7dce6);border-radius:12px;box-shadow:0 8px 32px #0003;font:14px/1.5 system-ui,sans-serif}#dp-analytics-panel p{margin:0 0 10px}#dp-analytics-panel button,#dp-analytics-settings{font:inherit;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor;border-radius:6px;padding:6px 10px}#dp-analytics-settings{border:0;text-decoration:underline;padding:0}#dp-analytics-panel .dp-actions{display:flex;gap:8px;flex-wrap:wrap}';
  document.head.append(style);
  const button = (label, fn) => {const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);return b;};
  function set(choice) {
    const was = loaded; pref = choice;
    try { localStorage.setItem(KEY,choice); } catch (_) {}
    document.getElementById('dp-analytics-panel')?.remove();
    if (choice === 'yes') start();
    else {window['ga-disable-'+ID]=true; if(was) window.gtag('consent','update',denied); erase(); if(was) location.reload();}
  }
  function show() {
    if (document.getElementById('dp-analytics-panel')) return;
    const box=document.createElement('section');box.id='dp-analytics-panel';box.setAttribute('aria-label',t[0]);
    const p=document.createElement('p');p.textContent=t[1];box.append(p);
    const a=document.createElement('a');a.href=privacy;a.textContent=t[4];box.append(a);
    const actions=document.createElement('div');actions.className='dp-actions';actions.style.marginTop='10px';
    actions.append(button(t[2],()=>set('yes')),button(t[3],()=>set('no')));box.append(actions);document.body.append(box);
  }
  const footer=document.querySelector('footer .wrap') || document.querySelector('footer');
  if(footer){footer.append(document.createTextNode(' · '));const b=button(t[0],show);b.id='dp-analytics-settings';footer.append(b);}
  if(pref==='yes') start(); else if(pref!=='no') show();
})();
