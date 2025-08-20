# Explanation of `manifest.json` (Chrome Extension)

This document explains the provided **Chrome Extension Manifest V3** configuration step by step.

---

## 🔹 General Info
```json
"manifest_version": 3,
"name": "Multi URL Opener In Single Tab",
"description": "Open multiple URLs in new tabs with a single click. This extention removes X-Frame-Options and csp headers to allow embedding of any URL in an iframe. (User Responisibly - Iframe Unlocker (Local))",
"version": "1.0",
```
- **manifest_version: 3** → Latest extension format required by Chrome.  
- **name** → Extension name shown in Chrome.  
- **description** → Describes functionality (open multiple URLs in one tab + iframe unlocker).  
- **version** → Current version.  

---

## 🔹 Permissions
```json
"permissions":[
    "tabs",
    "http://*/*",
    "https://*/*",
    "activeTab",
    "scripting",
    "contextMenus",
    "webRequest",
    "webRequestBlocking",
    "declarativeNetRequest",
    "declarativeNetRequestFeedback",
    "storage",
    "*://*/*",
    "*"
],
"host_permissions": [
    "*://*/*",
    "<all_urls>"
],
```
- **tabs** → Lets extension control/open/close tabs.  
- **activeTab** → Run scripts in the currently active tab.  
- **scripting** → Allows injecting scripts/styles dynamically.  
- **contextMenus** → Add right-click options.  
- **webRequest / webRequestBlocking** → Intercept & modify network requests (used here to remove security headers like `X-Frame-Options` or CSP).  
- **declarativeNetRequest / Feedback** → Define static rules to block/modify network requests (needed for Manifest V3).  
- **storage** → Save settings (like saved URLs).  
- `http://*/*`, `https://*/*`, `*://*/*`, `<all_urls>` → Full access to all sites.  

⚠️ This is **very broad access** (basically extension can access every site).  

---

## 🔹 Background Service Worker
```json
"background": {
    "service_worker": "background.js"
},
```
- Runs `background.js` as a **service worker** (replaces persistent background pages in MV3).  
- This is where logic like intercepting headers, managing requests, and opening multiple URLs will live.  

---

## 🔹 Action (Extension Icon Behavior)
```json
"action": {
    "default_popup": "popup.html",
    "default_title": "Multi URL Opener In Single Tab",
    "default_icon": {
        "16": "icons/icon16.png",
        "48": "icons/icon48.png",
        "128": "icons/icon128.png"
    },
    "default_background": {
        "scripts": ["background.js"]
    },
    "default_area": "action"
},
```
- When you click the extension icon:  
  - Shows `popup.html`.  
  - Tooltip → "Multi URL Opener In Single Tab".  
  - Custom icons for different sizes.  

⚠️ `"default_background"` is **not valid in MV3** (it was used in MV2). Since you already defined `"background": { "service_worker": ... }`, this part should be removed.  

---

## 🔹 Declarative Net Request Rules
```json
"declarative_net_request": {
    "rule_resources": [
        {
            "id": "remove_headers",
            "enabled": true,
            "path": ["rules/remove_headers.json"]
        }
    ]
}
```
- Declares rules from `rules/remove_headers.json`.  
- These rules likely strip headers like:  
  - `X-Frame-Options`  
  - `Content-Security-Policy`  

This makes embedding **any site inside an iframe possible** (normally blocked by browsers).  

⚠️ This is powerful but **unsafe** because it bypasses site protections.  

---

## ✅ In Summary
This extension is designed to:  
1. Open multiple URLs in one tab (likely using iframes).  
2. Override security headers (XFO & CSP) so normally blocked websites can be iframed.  
3. Provide a popup UI (`popup.html`) for user input.  
4. Run background logic (`background.js`) for URL opening and request modification.  

---
 
