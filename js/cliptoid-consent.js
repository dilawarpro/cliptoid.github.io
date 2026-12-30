/* Cliptoid consent and AdSense loader.
   1. Put your real publisher ID in ADSENSE_ID (format ca-pub-1234567890123456).
   2. Until you do, nothing loads and no ads are shown.
   3. For visitors in the EU, EEA, UK and Switzerland, use a Google-certified consent tool (for example the free Google Funding Choices message in your AdSense account) in addition to this file. */
(function(){
  var ADSENSE_ID = "ca-pub-8469984034627965";
  if(!ADSENSE_ID){return;}
  var KEY="cliptoid_ads_consent";
  function load(){
    if(document.getElementById("adsense-loader")){return;}
    var s=document.createElement("script");
    s.id="adsense-loader";s.async=true;s.crossOrigin="anonymous";
    s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+ADSENSE_ID;
    document.head.appendChild(s);
  }
  var saved=localStorage.getItem(KEY);
  if(saved==="yes"){load();return;}
  if(saved==="no"){return;}
  var bar=document.createElement("div");
  bar.setAttribute("role","dialog");bar.setAttribute("aria-label","Cookie choices");
  bar.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#fff;color:#222;border-top:1px solid #ddd;padding:12px 16px;font:14px/1.4 sans-serif;display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:center";
  bar.innerHTML='<span>We use cookies to run the site and to show ads. You can accept or decline ad cookies. <a href="/privacy.html">Privacy</a></span>';
  function btn(t,v){var b=document.createElement("button");b.textContent=t;b.style.cssText="padding:8px 14px;border:0;border-radius:6px;cursor:pointer;background:"+(v==="yes"?"#635BFF":"#eee")+";color:"+(v==="yes"?"#fff":"#222");b.onclick=function(){localStorage.setItem(KEY,v);bar.remove();if(v==="yes"){load();}};return b;}
  bar.appendChild(btn("Accept","yes"));bar.appendChild(btn("Decline","no"));
  document.addEventListener("DOMContentLoaded",function(){document.body.appendChild(bar);});
})();
