(function(){
var K=window.KIT||{},q=new URLSearchParams(location.search);
function url(){var u=K.checkout&&K.checkout[K.provider];if(!u)return"";try{u=new URL(u)}catch(e){return""}
if(!q.get("sck")&&q.get("utm_content"))u.searchParams.set("sck",q.get("utm_content").slice(0,60));
["sck","utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid"].forEach(function(x){if(q.get(x))u.searchParams.set(x,q.get(x))});return u.href}
window.kitUrl=url;
if(K.pixel_id&&!window.fbq){!function(f,b,e,v,n,t,s){n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
fbq("init",K.pixel_id);fbq("track","PageView")}
var TZ={MX:["America/Mexico_City","America/Monterrey","America/Merida","America/Cancun","America/Tijuana","America/Chihuahua","America/Hermosillo","America/Mazatlan"],CO:["America/Bogota"],PE:["America/Lima"],CL:["America/Santiago"],EC:["America/Guayaquil"],US:["America/New_York","America/Chicago","America/Denver","America/Los_Angeles","America/Phoenix","America/Anchorage","America/Detroit","America/Boise","Pacific/Honolulu"]};
function pais(){var z="";try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
for(var c in TZ){if(TZ[c].indexOf(z)>=0)return c}
if(/^America\/(Indiana|Kentucky)\//.test(z))return"US";
var l=((navigator.languages&&navigator.languages[0])||navigator.language||"").toLowerCase();
var m={"es-mx":"MX","es-co":"CO","es-pe":"PE","es-cl":"CL","es-ec":"EC","es-us":"US","en-us":"US"};return m[l]||""}
window.kitPrecio=function(){var c=pais(),p=(K.precios||{})[c];
if(!p)return"US$ "+K.precio+" + impuestos de tu país";
return p.t+(p.imp?" (impuestos incluidos)":"")};
window.kitPrecioHtml=function(){var c=pais(),p=(K.precios||{})[c];
if(!p)return"US$ "+K.precio+" <small>+ impuestos de tu país</small>";
return p.t+(p.imp?" <small>(impuestos incluidos)</small>":"")};
window.kitTrack=function(ev,d){if(window.fbq)fbq("track",ev,d||{})};
})();