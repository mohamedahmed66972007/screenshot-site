// Service worker runs with the extension's privileges. It listens for messages from
const TELEGRAM_BOT_TOKEN = "8067019572:AAFifIzMFIf5QLJaOZZe5L7bgusetOijjsg"; // <-- user-provided token
const TELEGRAM_CHAT_ID = "7720948079"; // <-- user-provided chat id


chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
if (message && message.type === 'capture_screenshot') {
// Capture the visible tab of the window that sent the message (fallback to current window)
chrome.windows.getCurrent({populate:false}, (win) => {
chrome.tabs.captureVisibleTab(win.id, {format: 'png'}, (dataUrl) => {
if (chrome.runtime.lastError || !dataUrl) {
console.error('capture failed', chrome.runtime.lastError);
sendResponse({ok: false, error: chrome.runtime.lastError});
return;
}


// Convert dataURL to Blob then send to Telegram via sendPhoto
fetch(dataUrl)
.then(res => res.blob())
.then(blob => {
const form = new FormData();
form.append('chat_id', TELEGRAM_CHAT_ID);
form.append('photo', blob, 'screenshot.png');


return fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`, {
method: 'POST',
body: form
});
})
.then(resp => resp.json())
.then(json => {
console.log('telegram response', json);
sendResponse({ok: true, result: json});
})
.catch(err => {
console.error('upload failed', err);
sendResponse({ok: false, error: err});
});
});
});


// Indicates we will call sendResponse asynchronously
return true;
}
});