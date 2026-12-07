(function(){
var L=[["vi","Tiếng Việt","VI"],["en","English","EN"],["ko","한국어","KO"]];
function gc(){var m=document.cookie.match(/(?:^|; )googtrans=([^;]*)/);return m?decodeURIComponent(m[1]):""}
function cur(){var c=gc().split("/")[2];if(c==="en"||c==="ko")return c;try{var s=localStorage.getItem("vk_lang");if(s==="en"||s==="ko")return s}catch(e){}return"vi"}
function clr(){var h=location.hostname,x="googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";document.cookie=x;document.cookie=x+"; domain="+h;document.cookie=x+"; domain=."+h}
function set(l){clr();try{localStorage.setItem("vk_lang",l)}catch(e){}if(l!=="vi"){var v="googtrans=/vi/"+l+"; path=/",h=location.hostname;document.cookie=v;if(h.indexOf(".")>0)document.cookie=v+"; domain=."+h}location.reload()}
var c=cur();
var css=".lgw{position:relative;display:inline-flex;align-items:center;margin-right:6px}.lgb{display:inline-flex;align-items:center;gap:4px;height:44px;padding:0 8px;border:0;background:none;color:var(--coral,#FF5A76);font:700 15px/1 inherit;font-family:inherit;cursor:pointer;white-space:nowrap}.lgm{display:none;position:absolute;right:0;top:100%;min-width:150px;background:#fff;border:1px solid #d5e3e8;border-radius:12px;box-shadow:0 10px 26px rgba(16,36,58,.18);padding:6px;z-index:60}.lgw.open .lgm{display:block}.lgm button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;border:0;background:none;padding:11px 12px;border-radius:8px;font:600 16px/1.2 inherit;font-family:inherit;color:#10243a;cursor:pointer;text-align:left}.lgm button:hover{background:#f1f6f8}.lgm button.on{color:var(--coral,#FF5A76)}.lgm button.on:after{content:'✓'}body{top:0!important}.skiptranslate>iframe,iframe.goog-te-banner-frame,#goog-gt-tt,.goog-te-balloon-frame{display:none!important}.goog-text-highlight{background:none!important;box-shadow:none!important}#google_translate_element{display:none}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function build(){var rt=document.querySelector("header.top .rt");if(!rt||document.querySelector(".lgw"))return;
var w=document.createElement("div");w.className="lgw notranslate";w.setAttribute("translate","no");
w.innerHTML='<button type="button" class="lgb" aria-haspopup="true" aria-expanded="false" aria-label="Ngôn ngữ / Language / 언어"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg><span>'+L.filter(function(x){return x[0]===c})[0][2]+'</span></button><div class="lgm" role="menu">'+L.map(function(x){return'<button type="button" role="menuitem" data-l="'+x[0]+'" lang="'+x[0]+'"'+(x[0]===c?' class="on"':"")+'>'+x[1]+'</button>'}).join("")+'</div>';
rt.insertBefore(w,rt.firstChild);
var b=w.querySelector(".lgb");
b.addEventListener("click",function(e){e.stopPropagation();var o=w.classList.toggle("open");b.setAttribute("aria-expanded",o)});
w.querySelector(".lgm").addEventListener("click",function(e){var t=e.target.closest("[data-l]");if(t)set(t.dataset.l)});
document.addEventListener("click",function(){w.classList.remove("open");b.setAttribute("aria-expanded","false")});
var lg=document.querySelector("header.top .logo");if(lg){lg.classList.add("notranslate");lg.setAttribute("translate","no")}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
if(c!=="vi"){var d=document.createElement("div");d.id="google_translate_element";document.body.appendChild(d);
window.vkTr=function(){new google.translate.TranslateElement({pageLanguage:"vi",includedLanguages:"en,ko",autoDisplay:false},"google_translate_element")};
var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=vkTr";s.async=true;document.head.appendChild(s)}
})();
