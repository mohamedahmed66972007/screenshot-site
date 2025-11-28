// Injects a floating button into every page. When clicked, messages the service worker
// to capture the visible tab and send it to Telegram.


(function(){
if (window.__telegram_screenshot_button_added) return;
window.__telegram_screenshot_button_added = true;


const btn = document.createElement('button');
btn.id = 'telegram-screenshot-btn';
btn.title = 'أخذ لقطة شاشة وإرسالها للتليجرام';
btn.innerText = '📸';


btn.addEventListener('click', () => {
// Disable while working
btn.disabled = true;
btn.innerText = '...';
chrome.runtime.sendMessage({type: 'capture_screenshot'}, (resp) => {
// optional: show quick feedback
setTimeout(() => { btn.disabled = false; btn.innerText = '📸'; }, 1200);
});
});


document.body.appendChild(btn);


// Clean up if the page uses single-page-app navigation
window.addEventListener('beforeunload', () => {
try { btn.remove(); } catch(e){}
});
})();