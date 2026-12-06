/* Báo lỗi lên màn hình + đăng ký service worker. Tách khỏi index.html để Content Security Policy không phải cho phép script inline. */
window.addEventListener("error",function(e){var o=document.getElementById("oops");if(!o)return;o.style.display="block";o.textContent="Lỗi: "+(e.message||e)+(e.lineno?" (dòng "+e.lineno+")":"")+" — chụp màn hình gửi lại nhé";});
if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
