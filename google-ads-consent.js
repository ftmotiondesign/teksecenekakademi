(function(){
'use strict';
const id='AW-18499598938',key='tsa_ads_consent_v1';
let loaded=false,choice=null;
try{choice=localStorage.getItem(key);}catch(e){}
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
function enable(){
 if(loaded)return;loaded=true;
 gtag('consent','update',{ad_storage:'granted',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
 gtag('js',new Date());
 gtag('config',id,{allow_enhanced_conversions:false,allow_ad_personalization_signals:false,allow_google_signals:false});
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);
}
if(choice==='yes')enable();
function init(){
 const style=document.createElement('style');style.textContent='#tsaAdsConsent{position:fixed;z-index:2147483100;bottom:110px;left:12px;right:12px;max-width:520px;margin:auto;background:#fff;color:#292557;border:1px solid #ddd;border-radius:14px;padding:16px;box-shadow:0 6px 28px #0003;font:14px/1.5 Arial,sans-serif}#tsaAdsConsent[hidden]{display:none}#tsaAdsConsent p{margin:6px 0 12px;color:inherit}#tsaAdsConsent .tsaAdsButtons{display:flex;gap:8px}#tsaAdsConsent button{flex:1;padding:10px;border:1px solid #292557;border-radius:8px;background:white;color:#292557;font: bold 14px Arial;cursor:pointer}#tsaAdsConsent a{color:inherit;text-decoration:underline}';document.head.appendChild(style);
 const banner=document.createElement('section');banner.id='tsaAdsConsent';banner.setAttribute('aria-label','Reklam çerezleri tercihi');banner.hidden=choice==='yes'||choice==='no';banner.innerHTML='<strong>Reklam çerezleri</strong><p>Google Ads reklam performansını ölçmek için isteğe bağlı çerezler kullanıyoruz. Reddetseniz de başvuru yapabilirsiniz. <a href="/kvkk.html">Bilgilendirme</a></p><div class="tsaAdsButtons"><button type="button" data-choice="no">Reddet</button><button type="button" data-choice="yes">Kabul et</button></div>';
 document.body.appendChild(banner);
 const settings=document.createElement('button');settings.type='button';settings.textContent='Çerez tercihleri';settings.style.cssText='display:block;margin:8px auto;padding:6px 10px;border:1px solid #888;border-radius:6px;background:white;color:#292557;cursor:pointer;font:12px Arial';(document.querySelector('footer')||document.body).appendChild(settings);settings.onclick=()=>{banner.hidden=false;};
 banner.addEventListener('click',function(e){const b=e.target.closest('[data-choice]');if(!b)return;const next=b.dataset.choice;choice=next;try{localStorage.setItem(key,next);}catch(e){}banner.hidden=true;if(next==='yes'){enable();}else if(loaded){gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});document.cookie.split(';').forEach(c=>{const n=c.split('=')[0].trim();if(/^_gcl_/.test(n)){for(const domain of ['',location.hostname,'.'+location.hostname])document.cookie=n+'=; Max-Age=0; path=/'+(domain?'; domain='+domain:'');}});location.reload();}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();