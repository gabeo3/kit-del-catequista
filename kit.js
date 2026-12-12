(function(){
var K=window.KIT||{},q=new URLSearchParams(location.search);
function url(){var u=K.checkout&&K.checkout[K.provider];if(!u)return"";try{u=new URL(u)}catch(e){return""}
if(!q.get("sck")&&q.get("utm_content"))u.searchParams.set("sck",q.get("utm_content").slice(0,60));
["sck","utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid"].forEach(function(x){if(q.get(x))u.searchParams.set(x,q.get(x))});return u.href}
window.kitUrl=url;
if(K.pixel_id&&!window.fbq){!function(f,b,e,v,n,t,s){n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
fbq("init",K.pixel_id);fbq("track","PageView")}
window.kitTrack=function(ev,d){if(window.fbq)fbq("track",ev,d||{})};
})();