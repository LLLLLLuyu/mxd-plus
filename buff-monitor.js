/* Buff 监测模块：与原页面共用游戏窗口捕获，右上角指定 Buff 消失超过设定秒数就响铃。画面只在本机浏览器分析。 */
(function () {
'use strict';
const NS = {};
try { Object.defineProperty(window, '__mxdBuff', { value: NS, configurable: true }); } catch (e) {}
const BUILTIN_BUFF = {"sig": "3324d1eeb97a", "name": "Buff 1", "templates": ["data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAADQ0lEQVRIDbVWPWsbQRDdv5Aif8BFCheByIWrIAgqnFbJ9QGDCIgUquzS2IQIlbJJ0F9Qn+rS2EUE56lTOFw4iF3YxIuFQXbQx4TZd5rbO8lnNVmWZT07+968mdmTjfnfYzqd3dzeG2NCissnEdFOQETlbjg1xozux5PJ2MymDHQuHUA3xoCj1FcO230yxtyO/kqCQorLL2TovUA42qKj/IpyPE4g6G3BtTakXmBtuCIHRDxCoOiA1nUVjoxAULzhaxdzGj5RL8C0VvK7mCgPw91zZRAFQJELmL6jQ3eBk7XCYW26UY7MXRFckfIK2jWhciPH5OxsY+oFhTUjENwaFRCIlhAICsdzIoM7MDILByZzjD8dRxaZb5TU5lMkfszWwaUrmNS4uCk44C5YHyQAitKAVaHVzmyZrWCJaAkIm9TYri0n0CQ4b/ZXzds86typf7FcQdai86AEyOnwjmKpk9Jjo8dLCEKKXaeiDOJJ/UBnAR1ABA7PDXZFL34qlAC4Gg71i+EXCHxPOEvLui9V1kX42CmHf4dZvrVq0Q0UQKsa/fCLCuCkHOLaD2AsJwAHKq+x42JRgc+hz3KRg+JYw4e+NPB5ZnBluQIJRxpYqq3FgBSxOGhFhx1uKUf+R6KoYDabHR8fn37KesmXnybBNY++CU0jpJSlKIqio6Ojer3+sVnV8EtaSBPldzP10v5ZUoMkSU5OTs6Tn8y8u7srsYdpg2pOssDxCObFoDBrB58jl6Ioijqdzpduh5mr1aqPDgL0kq6FkoBDjJ6IHEGSJPv7++/fvWHmjedPtf01aiD6BH5VVPGDBET0uVXZ2trSzltsf0jRXtKNH4QvIqcABB+234qCZ08kkJ600yoDzrl18VMxGAwODw+bzSYzVyqVwWAQRVHoOGLacf87USj/06XTGAM7ciKvJz9yD+3r9x97e3utVqvRaDDz5ubmwcFBt9sFAUSk79x7a7CHXlX1DefalHlojPl2euYfTyYTKAh7NdBIGV136gZHDxGgANfDO8Oz0d3NyBjzqr69tr6xtr7x4uXrWtDodrsQXUKgWWn35Sfen8aYSzu8uLo24ymPh7PRcLxKPVf3+X15m1z8Oft1/g9Odw1p8YGdLQAAAABJRU5ErkJggg==", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAEuklEQVRIDbWVbUhbVxjHj+8vm9rYaIy62qrRWq3vtfMlaWsTXUzMNVluCl6vusFcL11Ft9TWgi0NwvLJwsrGBMtgGwwyxMkswznqtIMxvPsks2PDfdgGG7S5s6sIZaV3nPtcT44xjf2wXR4ux+c85/97Xs6NCP3fz72g/EtQRggtiOvRTRRF8SIrimL0MNhFCMmy/FiW0W/b6nLUB9QRQsCIGos3/QERIfRExqnj3KMfCKlPspjhx3VEP0IYewOwuh/rStKCOMlK0sIzMqCIPQBEHaTJ+1kYIQBWoR66duxW0xfFSRZMknB/dzeK0lDOKWPAFYAKPgBGByrqSuKiJGGGJKkLwgiFEwVlSDsr8JsxSnl2kBS/LK2Lk2zYOwTAumYxTEEUQ4DA9NzslY6kVE1gnF1dW05K1YAFLrYT5+racmCcBVtdW4Y/8a4SA/G0MzA9531nTk3ZPzH1rteVri38ZHrWP8SSd7q2kHYSP1mEBcDZdG2hf8Dmn5jqvzylAhjOe/ZVXm8w8cIYL4wxDpZxsLCgneAhb14Y0xtMJBIWqtPaxXBeo8sbDgDpbYBPOaO+9QYTbbywY5c+iKlPA/CCjxiNUeqgtvpHt3PHGMiDHIwAsHGjZ73XGGsXEWJcLDHiJBI4fWBQYbBL1HnBF2oRDQBdosW42OgAOhKCoT/hgBHfdYbz0kXgNF0sL/iiAEjM7vQjAHD0NgNXqqjvCQAGzJ/kDrwdLRrxXQcvMKAUkjtZYLn+URgAyVrtu3JzwPlUQPdrYzbPoL2tM6eo2eF0t1vt7r4L7VY72z+CVRRpog4lwszo2RJGeAXdA1cqak8eryktLS2orD9V32xtaLFYT2jrqzIzsg5lZJfoi42gTj4I0kbo5B4tau3oaTSe+GM+LrgYd/hI+Ss9pj8XUu7OJN+/nXh3VttkOtXpOQfZ0aXQt5lx4A84cgXCW1fLqlo+HE/7/uPYv5bi9flFNceq7OacvAMl+flZm3di3ujJzS44pg4TPoLtYTBn8GVTi6AYoRZ1dF+y2N28p27j61jenrixlKDT67MPNrSYXy6uaCg/kv/o25iXTJmdnnMwbYIhAwcGnkREQKOl53S79ceZpOFeTVtT4sZSfO4LBl1hY1f3+S/eS5MWY94e2peUqjHZ+2gAwYCTOYM/yciAWqNz4pLuh08Tqg4nv+5OeLAcU1mWlpFdYrKwbw5U37isDd6O93TVHT/tpu8SPQkydpoRalGjpeerm3nrn6f8NJP4661YWUQrH8U3N7dk5h1NzzIkpu67dSPlg2tJmpwyWoiscdZhpow6BKgzuoxmW0FxpS73UOfJNGkxbn9WHu/MH+rNSX4+s/Dg/p8/i3v/anat0WHjvGB6g8nN9ZJ88ee50yL/VDi5YaGv7u9vksurWwYF6+/zKQ/vxP7zXczSzeda2yzmzr7dbbFRUyUXFBZqBV+KQYSQjRvlBZ+TG659sc3JDVfUmI7WtxYbDDXl2uoKXVrmgaZWl52/oM5TuaY2RxcYffcJA9Q3nshofuX+/MomQsjowv/kiDGct8Nz3uYZbLfacoqa4VcoDEDaQk6RBULowZa8JWPAPcVwHf/hE3wob27Jjx7L/wJbNubIkSwMlAAAAABJRU5ErkJggg==", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAFQElEQVR4nLVWTWwUZRh+drvT7bbwlW5LF9iWlnSUbmUTaHECGQmEjKIH4sVeJIQQg1w08aAUozGRn0iVxBj0YIgGowGEpF6MHDrhIJmgk93auNYpZahdZNtOW2az0+5ul7Y7Hr7p7HTbbcPB97Lfz/M+z/s+3/dNFvifw1XNXwaQkk70Rh6sDq1BEje70dmVRM2avC/ubqHMoD+9kQfmqhGJRCJdnQAiXZ2RSGR1sGmaF25EbPKnYf+6E0DkwlNouNdsNhqNQuze3X1T13sB6Hrv7tM3IXZHo9E1cwF4ADyMJ+7XlOVyC8u3FUWB/N3RS+KNc53K0FRiErmhqRvnOvkz4vdJDMePhUKhUtRT4+OWwGR8qDcZnzZydKOpqckGxePjSMJbWTPddOjO9R4Aw9d7NnYc8lZGh5NAfHwBXgc4vkRgCgBcAF498u5mrz42Nm3t+AsC0OOyqnGhgK++CUB2Im4PZEXj2EARuDD2N+lZ3Om56FlcmJNVjY44tgAC5gCQetaYUEk9mwUYMHQMRXPwzgGQVX2RIWAL2QIAwIUCJMiKorSIm5NVnQsFwIAEWSOhAjAmVBJkKVhWNIqheEHgjYQqKxrVo7HkFpFgq5FQBWE/FwoIwn6aSRcBDwm20ingMRIqncqqbuPtRWcUX1MSbDUSg3ZDyxcBGIlBm8jGOBedscQiJwvAABAEwUjESDAsK5pluqIBEIJhIxGjuxS5LH0lARIMO8Ri9lgURUEQClvZrCiKjtpjzsTC4QOgFs2DgZ/lWL8oilaOFoMH8MDQYrKiOdkBEJ+P43lZ0ZwwuxSO9cPPEkJW6MCiBkgg7JyuEmsirUMmhNAm5JjmzLHHpdhtXhIIyzGtqPwlHRBCDLAcq1KjuHBgdXanhhzTACxnR/EhL2oAkGMaYpogCIIgOA/ZyGYByJJEV6xqWD+A5ewo9bmWVZ0LB7hwAIChxaiGkc062ak5FGY/5uVhdWCaZiZtzMykkfynP5566dArdD052h/5S4NrDKYpSxLH87IkFQpfPGQhEBZFkWNVAytZlMum+34bNIzpOmZwbi6fMbxK9JdgQ2M+n/9V6t8ZbqyscE8kmed2vQD69LJZq1FJ4pxkTIkO3GXuvc9vOLlPTGcW6sjsQKLx7Uu+zJNMtC/eseuZq+/dLmfyB7v226+E9sHxvDVoDxB/2GoiVNyEG0B+IT/8IHHhWuO+N8muo5V7tz/cVjPQ98ejrQ2B4wejY1MmTHNwoJ+eqiAI1KWCWJ9m6CWfi5t2UO5vvz99cOvWpjHdk825qyrcudlkx7Ppw3sef37Vugi2M7Y/thLxh0tpeAAw5T7GW8HMKvfijw90uD1l+dtyjnGXnXqt//wPwdRMqsyDWn9tbjZDZTieL2Kx3ZMVvcilwi0aHU20bGG+eGf6yq1al6vi9JHU7Ox8rzS1Z8eCC/N168bv3r5VWb3J6Y/lUshfyh9LwDTN4aG/Fzzkkzfu6TPer35uJRvd4e331lXNXzs/t95nkkrz2w+fvP+TUO6tpGl9ssxzzZI8woX8WM+uIZCcfFSeT378+u9banPHzpL5Jyrj23DyszrXgk+bTB3Ymbl6Ln+4q6GZTdQ3t9mZkjwCYB7w0E9ZKYFq/vLd3hNfnmk7zKcB9F3RAfz5b9UHP75sZkZaMuktNfddrkebG1rqm9usN5zNAmhf1ZkRzbjTc7Gav+wBUBU+9dZHn579ZsdsOgXAU15RVb2xrmaocVtbmSt1d2C09Xh7w6aVqls0Z0QzirYoO+x/1wBS0olVKnrasGn/A9GYIwK6CsYmAAAAAElFTkSuQmCC"]};
const DEFAULT_THRESHOLD = 0.78;
const DEFAULT_REGION = {x:0.45,y:0,w:0.55,h:0.107};
const PANEL_CSS = ":host{all:initial;display:block;margin-top:0;font:13px/1.5 \"Microsoft YaHei\",\"PingFang SC\",system-ui,sans-serif;color:var(--text,#edf3fc);\n  --c-panel:var(--panel,#182230);--c-surface:var(--surface,#121c29);--c-control:var(--control,#223044);--c-border:var(--border,#2c3b50);--c-text:var(--text,#edf3fc);--c-muted:var(--muted,#9aadc4);--c-blue:var(--blue,#4086f4);--c-green:var(--green,#46d3a0);--c-red:var(--red,#ff7c85);--c-yellow:var(--yellow,#f0c46c)}\n*{box-sizing:border-box}\n.wrap{background:var(--c-panel);border:1px solid var(--c-border);border-radius:12px;box-shadow:var(--shadow,0 8px 24px #0000001a);padding:14px}\n.head{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.head h2{font-size:15px;margin:0;display:flex;align-items:center;gap:6px}\n.tag{font-size:11px;color:var(--c-muted);border:1px solid var(--c-border);border-radius:99px;padding:1px 8px}\n.pill{padding:2px 10px;border-radius:99px;background:var(--c-control);color:var(--c-muted);font-size:12px}.pill b{color:var(--c-text)}\n.pill.on{color:var(--c-green)}.pill.alarm{background:var(--c-red);color:#fff;animation:blink 1s infinite}\n@keyframes blink{50%{opacity:.55}}\n.grow{flex:1}\n.grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:12px;margin-top:10px}\n@media(max-width:1000px){.grid{grid-template-columns:1fr}}\n.box{background:var(--c-surface);border:1px solid var(--c-border);border-radius:10px;padding:10px;min-width:0}\n.box h3{font-size:13px;margin:0 0 8px;display:flex;align-items:center;gap:8px}\n.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}\nbutton{background:var(--c-control);color:var(--c-text);border:1px solid var(--c-border);border-radius:7px;padding:5px 10px;cursor:pointer;font:inherit;font-size:12px}\nbutton:hover:not(:disabled){border-color:var(--c-blue)}button.pri{background:var(--c-blue);border-color:var(--c-blue);color:#fff}button.danger{background:var(--c-red);border-color:var(--c-red);color:#fff}\nbutton:disabled{opacity:.45;cursor:not-allowed}\ninput[type=number],input[type=text],select{background:var(--c-control);color:var(--c-text);border:1px solid var(--c-border);border-radius:6px;padding:3px 6px;font:inherit;font-size:12px}\ninput[type=number]{width:64px}input[type=text]{width:130px}input[type=range]{width:120px}\ninput[type=checkbox],input[type=range]{accent-color:var(--c-blue)}\n.mut{color:var(--c-muted);font-size:12px}\n.pvwrap{position:relative;background:#000;border-radius:8px;overflow:hidden;min-height:70px;display:flex;align-items:center;justify-content:center}\ncanvas.pv{width:100%;display:block;cursor:crosshair;image-rendering:auto}\n.pvhint{position:absolute;color:#9aadc4;pointer-events:none;text-align:center;padding:12px;font-size:12px}\n.mode{color:var(--c-yellow);font-weight:bold}\n.buff{background:var(--c-panel);border:1px solid var(--c-border);border-radius:9px;padding:8px 10px;margin-bottom:8px}\n.buff.alarm{border-color:var(--c-red);box-shadow:0 0 0 1px var(--c-red) inset}\n.buff .top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.tpls{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0;align-items:center}\n.tpl{position:relative;width:40px;height:40px;background:#000;border:1px solid var(--c-border);border-radius:5px;display:flex;align-items:center;justify-content:center}\n.tpl img{image-rendering:pixelated;max-width:36px;max-height:36px}\n.tpl .x{position:absolute;top:-7px;right:-7px;width:16px;height:16px;padding:0;font-size:10px;line-height:14px;border-radius:50%}\n.st{font-weight:bold;padding:1px 8px;border-radius:6px;background:var(--c-control)}\n.st.seen{color:var(--c-green)}.st.missing{color:var(--c-yellow)}.st.alarm{color:#fff;background:var(--c-red)}.st.off{color:var(--c-muted)}\n.bar{height:6px;background:var(--c-control);border-radius:4px;overflow:hidden;flex:1;min-width:80px;position:relative}\n.bar i{display:block;height:100%;background:var(--c-blue)}.bar s{position:absolute;top:-2px;bottom:-2px;width:2px;background:var(--c-yellow)}\n.log{max-height:150px;overflow:auto;font:12px/1.6 Consolas,monospace;background:var(--c-panel);border:1px solid var(--c-border);border-radius:6px;padding:6px 8px}\n.log div.a{color:var(--c-red)}.log div.r{color:var(--c-green)}\nlabel.sw{display:inline-flex;align-items:center;gap:4px;cursor:pointer}\ndetails summary{cursor:pointer;color:var(--c-muted)}\n";
const PANEL_HTML = "<div class=\"wrap\" id=\"root\">\n  <div class=\"head\">\n    <h2>✨ Buff 监测</h2><span class=\"tag\">与上方共用游戏窗口 · 本机识别</span>\n    <span id=\"runPill\" class=\"pill\">等待选择游戏窗口</span>\n    <span class=\"pill\">告警次数 <b id=\"alarmCount\">0</b></span>\n    <span class=\"pill\">单次分析 <b id=\"perf\">-</b></span>\n    <span class=\"grow\"></span>\n    <label class=\"sw\"><input type=\"checkbox\" id=\"masterOn\"> 启用 Buff 监测</label>\n    <button id=\"btnStopAlarm\" class=\"danger\">🔕 停止 Buff 告警</button>\n  </div>\n  <div class=\"row mut\" id=\"srcLine\">画面来源：在上方点“选择游戏窗口”后自动共用同一画面，无需再选一次。</div>\n  <div class=\"grid\">\n    <div>\n      <div class=\"box\">\n        <h3>🔍 Buff 栏画面 <span class=\"grow\"></span>\n          <label class=\"sw mut\"><input type=\"checkbox\" id=\"showPv\"> 显示</label>\n          <label class=\"sw mut\"><input type=\"checkbox\" id=\"zoomChk\"> 只看搜索区域</label></h3>\n        <div class=\"row\">\n          <button id=\"btnRegion\" disabled>框选 Buff 区域</button>\n          <button id=\"btnRegionReset\">恢复默认区域</button>\n          <button id=\"btnCropNew\" disabled>从画面截取新 Buff 图标</button>\n          <button id=\"btnOwn\" hidden style=\"display:none\">单独选择窗口</button>\n        </div>\n        <div class=\"row mut\" id=\"modeLine\">黄色虚线框是搜索区域（默认右上角一整条 Buff 栏），Buff 排在第几个都能找到。</div>\n        <div class=\"pvwrap\" id=\"pvWrap\"><canvas class=\"pv\" id=\"preview\" width=\"960\" height=\"106\"></canvas><div class=\"pvhint\" id=\"pvHint\">等待上方选择游戏窗口…</div></div>\n        <div class=\"row mut\">画面分辨率：<span id=\"frameRes\">-</span>　搜索区域：<span id=\"regionTxt\">-</span></div>\n      </div>\n      <div class=\"box\" style=\"margin-top:12px\">\n        <h3>📝 Buff 日志 / 告警 <span class=\"mut\">（最近 30 条）</span></h3>\n        <div class=\"log\" id=\"log\"></div>\n      </div>\n    </div>\n    <div>\n      <div class=\"box\">\n        <h3>✨ 要监测的 Buff <span class=\"grow\"></span><button id=\"btnAddBuff\">＋ 上传图标新建 Buff</button><input type=\"file\" id=\"fileTpl\" accept=\"image/*\" multiple hidden></h3>\n        <div class=\"mut\" style=\"margin-bottom:8px\">匹配度达到阈值即视为检测到；连续未检测到超过设定秒数就循环响铃，直到 Buff 重新出现或点“停止 Buff 告警”。一个 Buff 可放多张图标（不同剩余时间、快到期变灰时），任意一张匹配上就算检测到。</div>\n        <div id=\"buffList\"></div>\n        <input type=\"file\" id=\"fileAudio\" accept=\"audio/*,.mp3,.wav,.ogg,.m4a\" hidden>\n      </div>\n      <div class=\"box\" style=\"margin-top:12px\">\n        <h3>⚙️ Buff 监测设置</h3>\n        <div class=\"row\">音量 <input type=\"range\" id=\"vol\" min=\"0\" max=\"100\"> <span id=\"volTxt\"></span> <button id=\"btnTestSound\">🔔 试听</button></div>\n        <div class=\"row\">采样频率 <select id=\"rate\"><option value=\"1\">每秒 1 次</option><option value=\"2\">每秒 2 次</option><option value=\"3\">每秒 3 次</option><option value=\"4\">每秒 4 次</option></select></div>\n        <div class=\"row\"><label class=\"sw\"><input type=\"checkbox\" id=\"scaleTol\"> 缩放容差（游戏界面缩放不是 100% 或换了分辨率时开启，更耗 CPU）</label></div>\n        <div class=\"row\"><label class=\"sw\"><input type=\"checkbox\" id=\"ignoreBR\"> 忽略图标右下角倒计时数字（推荐）</label></div>\n        <div class=\"row\"><label class=\"sw\"><input type=\"checkbox\" id=\"notify\"> 同时发送系统通知</label><span class=\"mut\" id=\"notifyTxt\"></span></div>\n        <div class=\"mut\">Buff 告警的提示音和音量在这里单独设置；右侧“启用声音提醒”关闭时，Buff 告警也会静音。告警会同时记入上方“运行日志”和“最近提醒”。</div>\n      </div>\n    </div>\n  </div>\n</div>\n";
/* ---------- 第 1 步（document-start）：共享原网站的窗口捕获 ----------
 * 只“旁听”：原网站调用 getDisplayMedia 时，原样调用浏览器原函数、原样返回同一个 Promise，
 * 我们只是在 Promise 成功后多拿一份 MediaStream 的引用，不克隆、不改轨道、不改参数。
 * 备用：每秒检查原网站的 <video id="sourceVideo"> 的 srcObject（脚本注入较晚时也能拿到画面）。 */
const HUB = { current: null, via: '', listeners: [], origGDM: null };
function hubOffer(s, via) {
  try {
    if (!s || typeof s.getVideoTracks !== 'function') return;
    const t = s.getVideoTracks()[0]; if (!t || t.readyState !== 'live') return;
    if (HUB.current === s) return;
    HUB.current = s; HUB.via = via;
    HUB.listeners.forEach(f => { try { f(s, via); } catch (e) { console.error('[Buff监测]', e); } });
  } catch (e) {}
}
function streamLive(s) { try { return !!s && s.getVideoTracks().some(t => t.readyState === 'live'); } catch (e) { return false; } }
(function installHook() {
  try {
    const md = navigator.mediaDevices;
    if (!md || typeof md.getDisplayMedia !== 'function' || md.getDisplayMedia.__mxdBuffHooked) return;
    const orig = md.getDisplayMedia; HUB.origGDM = orig.bind(md);
    const wrapped = function getDisplayMedia() {
      const p = orig.apply(this, arguments);
      try { HUB.userGesture && HUB.userGesture(); } catch (e) {}
      p.then(s => hubOffer(s, 'hook'), () => {});
      return p;
    };
    wrapped.__mxdBuffHooked = true;
    md.getDisplayMedia = wrapped;
  } catch (e) { console.warn('[Buff监测] 无法挂接 getDisplayMedia，将改用读取原网站视频元素', e); }
})();
setInterval(() => {
  if (streamLive(HUB.current)) return;
  const v = document.getElementById('sourceVideo');
  if (v && v.srcObject && streamLive(v.srcObject)) hubOffer(v.srcObject, 'video');
}, 1000);

/* ===== MXD Buff Monitor 核心算法（纯函数，无 DOM 依赖，可单独测试） ===== */
(function (g) {
  'use strict';
  // RGBA -> 灰度
  function toGray(rgba, w, h) {
    const n = w * h, out = new Float32Array(n);
    for (let i = 0, j = 0; i < n; i++, j += 4) out[i] = 0.299 * rgba[j] + 0.587 * rgba[j + 1] + 0.114 * rgba[j + 2];
    return out;
  }
  // 2x 下采样（均值）
  function down2(src, w, h) {
    const W = w >> 1, H = h >> 1, o = new Float32Array(W * H);
    for (let y = 0; y < H; y++) {
      const r0 = 2 * y * w, r1 = r0 + w;
      for (let x = 0; x < W; x++) { const a = 2 * x; o[y * W + x] = (src[r0 + a] + src[r0 + a + 1] + src[r1 + a] + src[r1 + a + 1]) * 0.25; }
    }
    return { data: o, w: W, h: H };
  }
  // 积分图（和 / 平方和）
  function integrals(img, w, h) {
    const W = w + 1, S = new Float64Array(W * (h + 1)), S2 = new Float64Array(W * (h + 1));
    for (let y = 0; y < h; y++) {
      let rs = 0, rs2 = 0;
      for (let x = 0; x < w; x++) {
        const v = img[y * w + x]; rs += v; rs2 += v * v;
        const k = (y + 1) * W + x + 1; S[k] = S[k - W] + rs; S2[k] = S2[k - W] + rs2;
      }
    }
    return { S, S2, W };
  }
  function rsum(S, W, x, y, w, h) { return S[(y + h) * W + x + w] - S[y * W + x + w] - S[(y + h) * W + x] + S[y * W + x]; }
  // 双线性缩放 RGBA
  function resizeRGBA(src, w, h, nw, nh) {
    const o = new Uint8ClampedArray(nw * nh * 4), sx = w / nw, sy = h / nh;
    for (let y = 0; y < nh; y++) {
      let fy = (y + 0.5) * sy - 0.5; if (fy < 0) fy = 0; const y0 = Math.min(h - 1, fy | 0), y1 = Math.min(h - 1, y0 + 1), dy = fy - y0;
      for (let x = 0; x < nw; x++) {
        let fx = (x + 0.5) * sx - 0.5; if (fx < 0) fx = 0; const x0 = Math.min(w - 1, fx | 0), x1 = Math.min(w - 1, x0 + 1), dx = fx - x0;
        for (let c = 0; c < 4; c++) {
          const a = src[(y0 * w + x0) * 4 + c], b = src[(y0 * w + x1) * 4 + c], d = src[(y1 * w + x0) * 4 + c], e = src[(y1 * w + x1) * 4 + c];
          o[(y * nw + x) * 4 + c] = (a * (1 - dx) + b * dx) * (1 - dy) + (d * (1 - dx) + e * dx) * dy;
        }
      }
    }
    return o;
  }
  // 掩码：去掉右下角倒计时数字区域（矩形），用积分图快速求和
  function makeMask(w, h, ignoreBR) {
    return ignoreBR ? { ex: Math.round(w * 0.42), ey: Math.round(h * 0.55), on: true } : { ex: w, ey: h, on: false };
  }
  function inMask(m, x, y) { return !(m.on && x >= m.ex && y >= m.ey); }
  // 预处理灰度模板
  function prepGray(gray, w, h, mask) {
    let n = 0, s = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inMask(mask, x, y)) { n++; s += gray[y * w + x]; }
    const mu = s / n, px = [], py = [], tz = [];
    let ss = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inMask(mask, x, y)) { const v = gray[y * w + x] - mu; px.push(x); py.push(y); tz.push(v); ss += v * v; }
    return { w, h, mask, n, px: Int32Array.from(px), py: Int32Array.from(py), tz: Float32Array.from(tz), sigma: Math.sqrt(ss), offCache: {} };
  }
  function offsets(tp, stride) {
    let o = tp.offCache[stride];
    if (!o) { o = new Int32Array(tp.n); for (let k = 0; k < tp.n; k++) o[k] = tp.py[k] * stride + tp.px[k]; tp.offCache[stride] = o; }
    return o;
  }
  // 单点灰度 NCC
  function nccAt(img, intg, stride, tp, x, y, off) {
    const m = tp.mask, W = intg.W;
    let s = rsum(intg.S, W, x, y, tp.w, tp.h), s2 = rsum(intg.S2, W, x, y, tp.w, tp.h);
    if (m.on) { s -= rsum(intg.S, W, x + m.ex, y + m.ey, tp.w - m.ex, tp.h - m.ey); s2 -= rsum(intg.S2, W, x + m.ex, y + m.ey, tp.w - m.ex, tp.h - m.ey); }
    const v = s2 - s * s / tp.n;
    if (v < tp.n * 4 || tp.sigma < 1e-3) return 0; // 区域太平（标准差<2）
    const base = y * stride + x, tz = tp.tz; let num = 0;
    for (let k = 0; k < tz.length; k++) num += tz[k] * img[base + off[k]];
    return num / (tp.sigma * Math.sqrt(v));
  }
  // 全区域扫描，返回 topK 个局部最大（NMS）
  function scan(img, w, h, intg, tp, topK, step) {
    const off = offsets(tp, w), cands = [];
    step = step || 1;
    for (let y = 0; y + tp.h <= h; y += step) for (let x = 0; x + tp.w <= w; x += step) {
      const sc = nccAt(img, intg, w, tp, x, y, off);
      if (cands.length < topK * 8 || sc > cands[cands.length - 1].s) {
        cands.push({ x, y, s: sc }); cands.sort((a, b) => b.s - a.s); if (cands.length > topK * 8) cands.pop();
      }
    }
    const out = [];
    for (const c of cands) { if (out.every(o => Math.abs(o.x - c.x) > tp.w / 2 || Math.abs(o.y - c.y) > tp.h / 2)) out.push(c); if (out.length >= topK) break; }
    return out;
  }
  function refine(img, w, h, intg, tp, cx, cy, r) {
    const off = offsets(tp, w); let best = { x: cx, y: cy, s: -2 };
    for (let y = Math.max(0, cy - r); y <= Math.min(h - tp.h, cy + r); y++) for (let x = Math.max(0, cx - r); x <= Math.min(w - tp.w, cx + r); x++) {
      const s = nccAt(img, intg, w, tp, x, y, off); if (s > best.s) best = { x, y, s };
    }
    return best;
  }
  // 颜色校验：逐通道 NCC（按方差加权）+ 色度差惩罚
  function colorScore(rgba, rw, trgba, tw, th, mask, x0, y0) {
    let n = 0; const sT = [0, 0, 0], sI = [0, 0, 0];
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) if (inMask(mask, x, y)) {
      n++; const t = (y * tw + x) * 4, i = ((y0 + y) * rw + x0 + x) * 4;
      for (let c = 0; c < 3; c++) { sT[c] += trgba[t + c]; sI[c] += rgba[i + c]; }
    }
    const mT = sT.map(v => v / n), mI = sI.map(v => v / n);
    const num = [0, 0, 0], vT = [0, 0, 0], vI = [0, 0, 0];
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) if (inMask(mask, x, y)) {
      const t = (y * tw + x) * 4, i = ((y0 + y) * rw + x0 + x) * 4;
      for (let c = 0; c < 3; c++) { const a = trgba[t + c] - mT[c], b = rgba[i + c] - mI[c]; num[c] += a * b; vT[c] += a * a; vI[c] += b * b; }
    }
    let acc = 0, wsum = 0;
    for (let c = 0; c < 3; c++) { const wt = vT[c] + 1; const r = (vT[c] > 1 && vI[c] > 1) ? num[c] / Math.sqrt(vT[c] * vI[c]) : 0; acc += r * wt; wsum += wt; }
    const tT = mT[0] + mT[1] + mT[2] + 1, tI = mI[0] + mI[1] + mI[2] + 1;
    let chroma = 0; for (let c = 0; c < 3; c++) chroma += Math.abs(mT[c] / tT - mI[c] / tI);
    return { ncc: acc / wsum, chroma };
  }
  /* 准备一个 Buff 的全部模板：templates = [{rgba,w,h}]，scales = [1, 0.9, ...] */
  function prepareBuff(templates, scales, ignoreBR) {
    const list = [];
    for (let ti = 0; ti < templates.length; ti++) {
      const t = templates[ti];
      for (const sc of scales) {
        const w = Math.max(6, Math.round(t.w * sc)), h = Math.max(6, Math.round(t.h * sc));
        const rgba = (w === t.w && h === t.h) ? t.rgba : resizeRGBA(t.rgba, t.w, t.h, w, h);
        const gray = toGray(rgba, w, h), mask = makeMask(w, h, ignoreBR);
        const full = prepGray(gray, w, h, mask);
        let half = null;
        if (w >= 20 && h >= 20) { const d = down2(gray, w, h); half = prepGray(d.data, d.w, d.h, makeMask(d.w, d.h, ignoreBR)); }
        list.push({ ti, scale: sc, w, h, rgba, full, half, mask });
      }
    }
    // 1.0 倍优先，便于提前退出
    list.sort((a, b) => Math.abs(1 - a.scale) - Math.abs(1 - b.scale));
    return list;
  }
  /* 预处理搜索区域 */
  function prepareRegion(rgba, w, h) {
    const gray = toGray(rgba, w, h), intg = integrals(gray, w, h);
    const d = down2(gray, w, h), hintg = integrals(d.data, d.w, d.h);
    return { rgba, w, h, gray, intg, half: d, hintg };
  }
  const CHROMA_K = 2.0;
  /* 在区域中匹配一个 Buff，返回最佳 {score,x,y,w,h,ti,scale,gray,color} */
  function matchBuff(region, prepared, opts) {
    opts = opts || {}; const early = opts.earlyExit == null ? 0.92 : opts.earlyExit;
    let best = { score: -1 };
    for (const p of prepared) {
      if (p.w > region.w || p.h > region.h) continue;
      let cands;
      if (p.half && region.half.w >= p.half.w && region.half.h >= p.half.h) {
        cands = scan(region.half.data, region.half.w, region.half.h, region.hintg, p.half, 10).map(c => refine(region.gray, region.w, region.h, region.intg, p.full, c.x * 2, c.y * 2, 2));
      } else {
        cands = scan(region.gray, region.w, region.h, region.intg, p.full, 4);
      }
      for (const c of cands) {
        if (c.s < 0.3) continue;
        const cs = colorScore(region.rgba, region.w, p.rgba, p.w, p.h, p.mask, c.x, c.y);
        const score = Math.min(c.s, cs.ncc) - CHROMA_K * cs.chroma;
        if (score > best.score) best = { score, x: c.x, y: c.y, w: p.w, h: p.h, ti: p.ti, scale: p.scale, gray: c.s, color: cs.ncc, chroma: cs.chroma };
      }
      if (best.score >= early) break;
    }
    if (best.score < 0) best.score = 0;
    return best;
  }
  /* Buff 缺失计时 / 告警状态机 */
  class BuffTracker {
    constructor(missSec) { this.missSec = missSec; this.reset(0); }
    reset(now) { this.lastSeen = now; this.state = 'waiting'; this.silenced = false; }
    missing(now) { return Math.max(0, (now - this.lastSeen) / 1000); }
    update(now, detected) {
      if (detected) {
        const was = this.state; this.lastSeen = now; this.state = 'seen'; this.silenced = false;
        return was === 'alarm' ? 'recovered' : null;
      }
      if (this.missing(now) >= this.missSec) { if (this.state !== 'alarm') { this.state = 'alarm'; return 'alarm'; } return null; }
      if (this.state !== 'waiting') this.state = 'missing';
      return null;
    }
  }
  /* 黑屏 / 冻结检测：输入小尺寸灰度图 */
  class FrameWatch {
    constructor(opt) { this.opt = Object.assign({ blackLevel: 12, freezeDiff: 0.6, sec: 30 }, opt || {}); this.prev = null; this.since = null; this.kind = null; this.state = 'ok'; }
    reset() { this.prev = null; this.since = null; this.kind = null; this.state = 'ok'; }
    update(now, gray) {
      let mean = 0, diff = 0; for (let i = 0; i < gray.length; i++) mean += gray[i]; mean /= gray.length;
      if (this.prev) { for (let i = 0; i < gray.length; i++) diff += Math.abs(gray[i] - this.prev[i]); diff /= gray.length; } else diff = 999;
      this.prev = gray;
      const kind = mean < this.opt.blackLevel ? 'black' : (diff < this.opt.freezeDiff ? 'frozen' : null);
      this.last = { mean, diff, kind };
      if (!kind) { const was = this.state; this.since = null; this.kind = null; this.state = 'ok'; return was === 'alarm' ? 'recovered' : null; }
      if (this.since == null || this.kind !== kind) { this.since = now; this.kind = kind; }
      if ((now - this.since) / 1000 >= this.opt.sec && this.state !== 'alarm') { this.state = 'alarm'; return 'alarm'; }
      return null;
    }
  }
  g.MXDCore = { toGray, down2, integrals, resizeRGBA, prepareBuff, prepareRegion, matchBuff, BuffTracker, FrameWatch, colorScore };
})(NS);

/* ---------- 第 2 步（DOM 就绪后）：在原页面检测屏底部追加 Buff 面板 ---------- */
function mountWhenReady() {
  const target = document.getElementById('detectionScreen');
  if (!target) { if (document.readyState === 'complete') { mount(document.body); return; } return setTimeout(mountWhenReady, 200); }
  mount(target);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountWhenReady, { once: true }); else mountWhenReady();

function mount(parent) {
'use strict';
if (document.getElementById('mxd-buff-host')) return;
const Core = NS.MXDCore;
const host = document.createElement('section'); host.id = 'mxd-buff-host'; host.setAttribute('aria-label', 'Buff 监测（扩展脚本）');
host.style.cssText = 'flex:0 0 auto;display:block;';
const root = host.attachShadow({ mode: 'open' });
root.innerHTML = `<style>${PANEL_CSS}</style>${PANEL_HTML}`;
parent.appendChild(host);
// 采帧用的隐藏 video 单独放在 body 末尾（不受原网站翻页/隐藏预览影响）
const vhost = document.createElement('div'); vhost.id = 'mxd-buff-video-host';
vhost.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none;overflow:hidden;z-index:-1;';
const vroot = vhost.attachShadow({ mode: 'open' });
const video = document.createElement('video'); video.muted = true; video.playsInline = true; video.autoplay = true; video.style.cssText = 'width:2px;height:2px';
vroot.appendChild(video); document.body.appendChild(vhost);

const $ = id => root.getElementById(id);
const LS_KEY = 'mxdPlusBuff.v1';
const SCALES_TOL = [1, 0.9, 1.1, 0.8, 1.25];
const SOUND_NAMES = { beep: '急促哔哔', siren: '双音警报', low: '低沉提示', custom: '自定义音频…' };

/* ---------- 设置 ---------- */
function uid() { return 'b' + Math.random().toString(36).slice(2, 9); }
function newBuff(name, templates) { return { id: uid(), name, enabled: true, missSec: 10, threshold: DEFAULT_THRESHOLD, sound: 'beep', customName: '', templates: templates || [] }; }
function defaults() { return { on: true, vol: 70, rate: 3, scaleTol: false, ignoreBR: true, notify: false, zoom: true, showPv: true, region: Object.assign({}, DEFAULT_REGION), buffs: [], builtinRemoved: false }; }
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(LS_KEY) || '{}')); } catch (e) { S = defaults(); }
if (BUILTIN_BUFF) {
  const b = S.buffs.find(x => x.builtin);
  if (b) { if (b.builtinSig !== BUILTIN_BUFF.sig) { b.templates = BUILTIN_BUFF.templates.slice(); b.builtinSig = BUILTIN_BUFF.sig; } }
  else if (!S.builtinRemoved) { const nb = newBuff(BUILTIN_BUFF.name, BUILTIN_BUFF.templates.slice()); nb.builtin = true; nb.builtinSig = BUILTIN_BUFF.sig; S.buffs.unshift(nb); }
}
let saveT = null;
function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { log('保存设置失败：' + e.message, 'a'); } }, 200); }

/* ---------- 日志 ---------- */
const logs = [];
function ts() { return new Date().toTimeString().slice(0, 8); }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function log(msg, cls) {
  if (cls === 'a' || cls === 'r' || cls === 'm') { try { typeof window.addLog === 'function' && window.addLog('[Buff] ' + msg); } catch (e) {} }
  logs.unshift({ t: ts(), msg, cls }); if (logs.length > 30) logs.pop();
  $('log').innerHTML = logs.map(l => `<div class="${l.cls || ''}">[${l.t}] ${esc(l.msg)}</div>`).join('');
}

/* ---------- 声音（独立的 AudioContext，与原网站声音互不影响） ---------- */
let actx = null, master = null;
function ensureAudio() {
  try {
    if (!actx) { actx = new (window.AudioContext || window.webkitAudioContext)(); master = actx.createGain(); master.connect(actx.destination); }
    master.gain.value = S.vol / 100;
    if (actx.state === 'suspended') actx.resume().catch(() => {});
  } catch (e) {}
}
HUB.userGesture = ensureAudio; // 用户点原网站“选择游戏窗口”时顺便解锁我们的音频
['pointerdown', 'keydown'].forEach(t => window.addEventListener(t, () => { if (!actx || actx.state !== 'running') ensureAudio(); }, { capture: true, passive: true }));
function startTone(kind) {
  ensureAudio();
  const out = actx.createGain(), nodes = []; out.connect(master);
  const osc = (type, f) => { const o = actx.createOscillator(); o.type = type; o.frequency.value = f; nodes.push(o); return o; };
  if (kind === 'siren') {
    const o = osc('triangle', 850), l = osc('square', 2), lg = actx.createGain(); lg.gain.value = 250;
    l.connect(lg).connect(o.frequency); o.connect(out); out.gain.value = 0.55;
  } else {
    const low = kind === 'low';
    const o = osc(low ? 'sine' : 'square', low ? 440 : 1046), l = osc('square', low ? 1.5 : 4), amp = actx.createGain(), lg = actx.createGain();
    amp.gain.value = 0.5; lg.gain.value = 0.5; l.connect(lg).connect(amp.gain); o.connect(amp).connect(out); out.gain.value = low ? 0.8 : 0.35;
  }
  nodes.forEach(n => n.start());
  return { stop() { nodes.forEach(n => { try { n.stop(); } catch (e) {} }); out.disconnect(); } };
}
const customAudio = {};
function mainSoundOn() { const c = document.getElementById('soundEnabled'); return !c || c.checked; }
function startSound(spec, force) {
  if (!force && !mainSoundOn()) return { muted: true, stop() {} };
  if (spec.sound === 'custom' && customAudio[spec.id]) {
    const a = new Audio(customAudio[spec.id]); a.loop = true; a.volume = S.vol / 100;
    a.play().catch(e => log('自定义音频播放失败：' + e.message, 'a'));
    return { el: a, stop() { a.pause(); a.src = ''; } };
  }
  return startTone(spec.sound === 'custom' ? 'beep' : (spec.sound || 'beep'));
}
const active = new Map();
const ov = () => window.monitorOverview && window.monitorOverview.session;
const ovEvents = new Map();
function ovBegin(key, reason) { try { const S0 = ov(); if (!S0 || ovEvents.has(key)) return; ovEvents.set(key, S0.add(reason)); } catch (e) {} }
function ovEnd(key, status) { try { const ev = ovEvents.get(key), S0 = ov(); if (!ev) return; ovEvents.delete(key); if (ev.ended == null) { ev.ended = S0 ? S0.now() : performance.now(); ev.status = status || '已恢复'; } } catch (e) {} }
function alarmOn(key, spec) { if (!active.has(key)) { const h = startSound(spec); if (!h.muted) active.set(key, h); } updatePill(); }
function alarmOff(key) { ovEnd(key); const h = active.get(key); if (h) { h.stop(); active.delete(key); } updatePill(); }
function stopAllAlarms(silence) {
  active.forEach(h => h.stop()); active.clear(); [...ovEvents.keys()].forEach(k => ovEnd(k, '已停止'));
  if (silence) for (const id in rt) if (rt[id].tracker.state === 'alarm') rt[id].tracker.silenced = true;
  if (previewTest) { previewTest.stop(); previewTest = null; }
  updatePill(); if (silence) log('已手动停止 Buff 告警（Buff 重新出现后自动恢复监测）');
}
let previewTest = null;
function testSound(spec, btn) {
  if (previewTest) { previewTest.stop(); previewTest = null; if (btn) btn.textContent = btn.dataset.t; return; }
  previewTest = startSound(spec, true); if (btn) { btn.dataset.t = btn.textContent; btn.textContent = '⏹ 停止试听'; }
  setTimeout(() => { if (previewTest) { previewTest.stop(); previewTest = null; if (btn) btn.textContent = btn.dataset.t; } }, 3000);
}
const idb = (() => {
  let dbp = null;
  function db() { if (!dbp) dbp = new Promise((res, rej) => { const r = indexedDB.open('mxdPlusBuffAudio', 1); r.onupgradeneeded = () => r.result.createObjectStore('a'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); return dbp; }
  return {
    async put(k, v) { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('a', 'readwrite'); t.objectStore('a').put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error); }); },
    async get(k) { const d = await db(); return new Promise((res, rej) => { const q = d.transaction('a').objectStore('a').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); },
    async del(k) { const d = await db(); d.transaction('a', 'readwrite').objectStore('a').delete(k); }
  };
})();

/* ---------- Buff 运行时 ---------- */
const rt = {};
function loadImg(url) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('图片加载失败')); im.src = url; }); }
async function dataUrlToTpl(url) {
  const im = await loadImg(url), c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
  const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0);
  return { rgba: x.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height };
}
async function prepare(b) {
  const r = rt[b.id] || (rt[b.id] = { tracker: new Core.BuffTracker(b.missSec), prepared: null, last: null });
  r.tracker.missSec = b.missSec;
  try {
    const tpls = await Promise.all(b.templates.map(dataUrlToTpl));
    r.prepared = tpls.length ? Core.prepareBuff(tpls, S.scaleTol ? SCALES_TOL : [1], S.ignoreBR) : null;
  } catch (e) { r.prepared = null; log(`${b.name}：模板处理失败 ${e.message}`, 'a'); }
  if (b.sound === 'custom' && !customAudio[b.id]) {
    try { const v = await idb.get(b.id); if (v && v.blob) customAudio[b.id] = URL.createObjectURL(v.blob); } catch (e) {}
  }
}
function prepareAll() { return Promise.all(S.buffs.map(prepare)); }

/* ---------- Buff 列表 UI ---------- */
function renderBuffs() {
  const L = $('buffList'); L.innerHTML = '';
  if (!S.buffs.length) L.innerHTML = '<div class="mut">还没有 Buff，点击右上角上传图标，或开始后从画面截取。</div>';
  S.buffs.forEach(b => {
    const d = document.createElement('div'); d.className = 'buff'; d.dataset.id = b.id;
    const soundOpts = Object.keys(SOUND_NAMES).map(k => `<option value="${k}" ${b.sound === k ? 'selected' : ''}>${SOUND_NAMES[k]}</option>`).join('');
    d.innerHTML = `
      <div class="top">
        <label class="sw"><input type="checkbox" data-k="enabled" ${b.enabled ? 'checked' : ''}>启用</label>
        <input type="text" data-k="name" value="${esc(b.name)}">
        <span class="st" data-r="st">-</span>
        <span class="grow"></span>
        <button data-a="del" title="删除这个 Buff">🗑</button>
      </div>
      <div class="tpls">${b.templates.map((t, i) => `<div class="tpl"><img src="${t}"><button class="x" data-a="deltpl" data-i="${i}" title="删除此图标">✕</button></div>`).join('')}
        <button data-a="upl" title="上传图标">＋图标</button><button data-a="crop" title="在 Buff 栏画面中框选图标" ${running ? '' : 'disabled'}>✂ 截取</button>
        ${b.builtin ? '<button data-a="restore" title="恢复内置图标">恢复内置图标</button>' : ''}
      </div>
      <div class="row">未检测到超过 <input type="number" data-k="missSec" min="1" max="3600" step="1" value="${b.missSec}"> 秒响铃
        　提示音 <select data-k="sound">${soundOpts}</select> <button data-a="test">试听</button></div>
      <div class="row mut" data-r="custom" style="${b.sound === 'custom' ? '' : 'display:none'}">自定义音频：<span data-r="cname">${b.customName ? esc(b.customName) : '未选择'}</span>
        <button data-a="pickaudio">选择文件</button> <span>（保存在本浏览器）</span></div>
      <div class="row">匹配阈值 <input type="range" data-k="threshold" min="0.4" max="0.98" step="0.01" value="${b.threshold}"> <b data-r="thv">${(+b.threshold).toFixed(2)}</b>
        　当前匹配度 <b data-r="score">-</b></div>
      <div class="row"><div class="bar"><i data-r="sbar" style="width:0"></i><s style="left:${b.threshold * 100}%" data-r="tmark"></s></div></div>`;
    L.appendChild(d);
    const r = rt[b.id] || (rt[b.id] = { tracker: new Core.BuffTracker(b.missSec), prepared: null });
    r.els = {}; d.querySelectorAll('[data-r]').forEach(e => r.els[e.dataset.r] = e); r.els.card = d;
    d.addEventListener('change', e => onBuffChange(b, e.target));
    d.addEventListener('input', e => { if (e.target.dataset.k === 'threshold') { b.threshold = +e.target.value; r.els.thv.textContent = b.threshold.toFixed(2); r.els.tmark.style.left = b.threshold * 100 + '%'; save(); } });
    d.addEventListener('click', e => onBuffClick(b, e.target.closest('button')));
    setStatus(b, r, null, performance.now());
  });
}
function onBuffChange(b, t) {
  const k = t.dataset.k; if (!k) return;
  if (k === 'enabled') { b.enabled = t.checked; if (!b.enabled) alarmOff(b.id); else rt[b.id] && rt[b.id].tracker.reset(performance.now()); }
  else if (k === 'name') b.name = t.value.trim() || '未命名 Buff';
  else if (k === 'missSec') { b.missSec = Math.max(1, +t.value || 10); rt[b.id].tracker.missSec = b.missSec; }
  else if (k === 'sound') { b.sound = t.value; rt[b.id].els.custom.style.display = b.sound === 'custom' ? '' : 'none'; if (b.sound === 'custom' && !customAudio[b.id]) { pickAudioFor = b; $('fileAudio').click(); } }
  save();
}
let pickAudioFor = null, uploadFor = null;
function onBuffClick(b, btn) {
  if (!btn) return; const a = btn.dataset.a;
  if (a === 'del') { if (!confirm(`删除「${b.name}」？`)) return; alarmOff(b.id); if (b.builtin) S.builtinRemoved = true; S.buffs = S.buffs.filter(x => x !== b); delete rt[b.id]; idb.del(b.id).catch(() => {}); save(); renderBuffs(); }
  else if (a === 'deltpl') { b.templates.splice(+btn.dataset.i, 1); save(); renderBuffs(); prepare(b); }
  else if (a === 'upl') { uploadFor = b; $('fileTpl').click(); }
  else if (a === 'crop') setMode('crop', b);
  else if (a === 'restore') { b.templates = BUILTIN_BUFF.templates.slice(); save(); renderBuffs(); prepare(b); }
  else if (a === 'test') testSound(b, btn);
  else if (a === 'pickaudio') { pickAudioFor = b; $('fileAudio').click(); }
}
function fileToDataUrl(f) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(f); }); }
$('btnAddBuff').onclick = () => { uploadFor = null; $('fileTpl').click(); };
$('fileTpl').onchange = async e => {
  const files = [...e.target.files]; e.target.value = ''; if (!files.length) return;
  const urls = await Promise.all(files.map(fileToDataUrl));
  let b = uploadFor;
  if (b) b.templates.push(...urls); else { b = newBuff('Buff ' + (S.buffs.length + 1), urls); S.buffs.push(b); }
  save(); renderBuffs(); await prepare(b); log(`${b.name}：已添加 ${urls.length} 张图标`);
};
$('fileAudio').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; const b = pickAudioFor; if (!f || !b) return;
  if (customAudio[b.id]) URL.revokeObjectURL(customAudio[b.id]);
  customAudio[b.id] = URL.createObjectURL(f); b.customName = f.name; b.sound = 'custom';
  try { await idb.put(b.id, { name: f.name, blob: f }); } catch (err) { log('音频无法保存到浏览器，刷新后需重新选择', 'a'); }
  save(); renderBuffs(); log(`${b.name}：提示音已换成 ${f.name}`);
};

/* ---------- 采集与分析 ---------- */
const pv = $('preview'), pctx = pv.getContext('2d');
const work = document.createElement('canvas'), wctx = work.getContext('2d', { willReadFrequently: true });
const pbase = document.createElement('canvas'), pbctx = pbase.getContext('2d');
let stream = null, track = null, ic = null, own = false, running = false, busy = false, alarmCount = 0, worker = null, fallbackTimer = null;
let frameW = 0, frameH = 0, lastMatches = {}, tickCount = 0, lastFrameAt = 0;

function startTicker() {
  const ms = Math.round(1000 / S.rate);
  try {
    if (!worker) { worker = new Worker(URL.createObjectURL(new Blob(['let t=null;onmessage=e=>{clearInterval(t);if(e.data>0)t=setInterval(()=>postMessage(0),e.data)}'], { type: 'text/javascript' }))); worker.onmessage = tick; }
    worker.postMessage(ms); NS.ticker = 'worker';
  } catch (e) { clearInterval(fallbackTimer); fallbackTimer = setInterval(tick, ms); NS.ticker = 'interval'; }
}
function stopTicker() { if (worker) worker.postMessage(0); clearInterval(fallbackTimer); }
function withTimeout(p, ms) { return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]); }
async function grabSource() {
  if (document.hidden && ic) {
    try { const bm = await withTimeout(ic.grabFrame(), 500); return { src: bm, w: bm.width, h: bm.height, close: () => bm.close() }; } catch (e) {}
  }
  if (video.videoWidth && video.readyState >= 2) return { src: video, w: video.videoWidth, h: video.videoHeight, close() {} };
  return null;
}
function regionPx(w, h) {
  const R = S.region, x = Math.max(0, Math.round(R.x * w)), y = Math.max(0, Math.round(R.y * h));
  return { x, y, w: Math.max(8, Math.min(w - x, Math.round(R.w * w))), h: Math.max(8, Math.min(h - y, Math.round(R.h * h))) };
}
async function tick() {
  if (!running || busy) return;
  if (!streamLive(stream)) { detach('窗口共享已结束（上方已停止检测或窗口关闭）'); return; }
  if (!S.on) return;
  busy = true; tickCount++;
  let g = null;
  try {
    if (video.paused) video.play().catch(() => {});
    g = await grabSource(); if (!g) return;
    const now = performance.now(), t0 = now; lastFrameAt = now;
    if (g.w !== frameW || g.h !== frameH) { frameW = g.w; frameH = g.h; $('frameRes').textContent = `${frameW}×${frameH}`; sizePreview(); showRegion(); }
    const R = regionPx(g.w, g.h);
    if (work.width !== R.w || work.height !== R.h) { work.width = R.w; work.height = R.h; }
    wctx.drawImage(g.src, R.x, R.y, R.w, R.h, 0, 0, R.w, R.h);
    const region = Core.prepareRegion(wctx.getImageData(0, 0, R.w, R.h).data, R.w, R.h);
    lastMatches = {}; const abn = mainAbnormal();
    for (const b of S.buffs) {
      const r = rt[b.id]; if (!r) continue;
      if (!b.enabled || !r.prepared) { setStatus(b, r, null, now); continue; }
      const m = Core.matchBuff(region, r.prepared, { earlyExit: Math.min(0.97, b.threshold + 0.1) });
      const det = m.score >= b.threshold; r.last = m;
      if (det) lastMatches[b.id] = { x: R.x + m.x, y: R.y + m.y, w: m.w, h: m.h };
      if (!det && r.tracker.state !== 'alarm' && abn) { r.tracker.lastSeen = now; r.paused = abn; setStatus(b, r, m, now); continue; }
      r.paused = null;
      const ev = r.tracker.update(now, det);
      if (ev === 'alarm') { alarmCount++; $('alarmCount').textContent = alarmCount; const msg = `${b.name} 已 ${b.missSec} 秒未检测到`; log(msg, 'a'); ovBegin(b.id, 'Buff 消失 · ' + b.name); notify(msg); alarmOn(b.id, b); }
      else if (ev === 'recovered') { alarmOff(b.id); log(`${b.name} 已重新检测到，告警解除`, 'r'); }
      else if (r.tracker.state === 'alarm' && !r.tracker.silenced && !active.has(b.id)) alarmOn(b.id, b);
      setStatus(b, r, m, now);
    }
    $('perf').textContent = (performance.now() - t0).toFixed(0) + ' ms';
    if (!document.hidden && S.showPv) { pbctx.drawImage(g.src, 0, 0, pbase.width, pbase.height); drawPreview(); }
  } catch (e) { console.error('[Buff监测]', e); log('分析出错：' + e.message, 'a'); }
  finally { if (g) g.close(); busy = false; }
}
// 上方原检测已判定黑屏 / 灰屏 / 掉线 / 登录页时，Buff 计时暂停，避免和原告警重复响铃
function mainAbnormal() {
  const sig = (document.getElementById('signalStatus') || {}).textContent || '', bl = (document.getElementById('blackStatus') || {}).textContent || '';
  if (/黑屏|灰屏|无响应|连接错误|掉线|登录/.test(sig)) return sig.trim();
  if (bl && !/^\s*正常\s*$/.test(bl) && /黑屏|灰屏|无响应|掉线/.test(bl)) return bl.trim();
  return null;
}
function setStatus(b, r, m, now) {
  const E = r.els; if (!E || !E.st) return;
  let cls, txt;
  if (!b.enabled) { cls = 'off'; txt = '未启用'; }
  else if (!r.prepared) { cls = 'off'; txt = '没有图标'; }
  else if (!running) { cls = 'off'; txt = '等待画面'; }
  else if (!S.on) { cls = 'off'; txt = '已暂停'; }
  else if (r.tracker.state === 'alarm') { cls = 'alarm'; txt = `告警中 ${r.tracker.missing(now).toFixed(0)}秒` + (r.tracker.silenced ? '（已静音）' : ''); }
  else if (r.paused) { cls = 'off'; txt = '暂停计时（' + r.paused + '）'; }
  else if (r.tracker.state === 'seen') { cls = 'seen'; txt = '已检测'; }
  else { cls = 'missing'; txt = `未检测 ${r.tracker.missing(now).toFixed(0)}秒`; }
  E.st.className = 'st ' + cls; E.st.textContent = txt; E.card.classList.toggle('alarm', cls === 'alarm');
  if (m) { E.score.textContent = m.score.toFixed(3) + (m.scale && m.scale !== 1 ? ` (×${m.scale})` : ''); E.sbar.style.width = Math.max(0, m.score) * 100 + '%'; E.sbar.style.background = m.score >= b.threshold ? 'var(--c-green)' : 'var(--c-blue)'; }
}
function notify(msg) {
  if (!S.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
  try { new Notification('冒险岛 Buff 监测', { body: msg, requireInteraction: true }); } catch (e) {}
}

/* ---------- 预览与框选 ---------- */
let mode = null, modeBuff = null, drag = null;
function viewRect() { if (S.zoom && frameW && mode !== 'region') return regionPx(frameW, frameH); return { x: 0, y: 0, w: frameW || 1920, h: frameH || 1080 }; }
function sizePreview() {
  const V = viewRect(), W = 960, H = Math.max(40, Math.round(W * V.h / V.w));
  pv.width = W; pv.height = H; pbase.width = 960; pbase.height = Math.round(960 * (frameH || 1080) / (frameW || 1920));
}
function drawPreview() {
  if (!frameW) return;
  pctx.clearRect(0, 0, pv.width, pv.height);
  const V = viewRect(), k = pv.width / V.w;
  if (V.w !== frameW || V.h !== frameH) { pctx.imageSmoothingEnabled = false; if (video.videoWidth) pctx.drawImage(video, V.x, V.y, V.w, V.h, 0, 0, pv.width, pv.height); }
  else pctx.drawImage(pbase, 0, 0, pv.width, pv.height);
  const tr = r => [(r.x - V.x) * k, (r.y - V.y) * k, r.w * k, r.h * k];
  pctx.strokeStyle = '#f0b43c'; pctx.lineWidth = 2; pctx.setLineDash([6, 4]); pctx.strokeRect(...tr(regionPx(frameW, frameH))); pctx.setLineDash([]);
  pctx.strokeStyle = '#46d3a0'; pctx.fillStyle = '#46d3a0'; pctx.font = '13px sans-serif';
  for (const id in lastMatches) { const m = lastMatches[id], b = S.buffs.find(x => x.id === id); if (!b) continue; const t = tr(m); pctx.strokeRect(...t); pctx.fillText(b.name, Math.max(0, t[0] - 10), Math.min(pv.height - 2, t[1] + t[3] + 13)); }
  if (drag && drag.cur) { pctx.strokeStyle = '#4086f4'; pctx.lineWidth = 2; pctx.strokeRect(Math.min(drag.x0, drag.cur.x), Math.min(drag.y0, drag.cur.y), Math.abs(drag.cur.x - drag.x0), Math.abs(drag.cur.y - drag.y0)); }
}
const MODE_IDLE = '黄色虚线框是搜索区域（默认右上角一整条 Buff 栏），Buff 排在第几个都能找到。';
function setMode(m, b) {
  mode = m; modeBuff = b || null;
  const t = { region: '框选模式：在下面画面上拖出一个矩形，把右上角整条 Buff 栏框住（可以大一些）。按 Esc 取消。', crop: `截取模式：在下面画面上紧贴着拖出 Buff 图标${b ? `，加入「${b.name}」` : '，将新建一个 Buff'}。按 Esc 取消。` };
  $('modeLine').innerHTML = m ? `<span class="mode">${t[m]}</span>` : MODE_IDLE;
  if (m && !S.showPv) { S.showPv = true; $('showPv').checked = true; applyPv(); }
  sizePreview(); if (video.videoWidth) { pbctx.drawImage(video, 0, 0, pbase.width, pbase.height); drawPreview(); }
}
root.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mode) { setMode(null); drag = null; drawPreview(); }
  // 在本面板输入框里打字时，不让方向键等触发原网站的整屏翻页（只影响本面板内部的按键）
  if (e.target && e.target.closest && e.target.closest('input,select,textarea')) e.stopPropagation();
});
function evPos(e) { const r = pv.getBoundingClientRect(); return { x: (e.clientX - r.left) * pv.width / r.width, y: (e.clientY - r.top) * pv.height / r.height }; }
pv.addEventListener('mousedown', e => { if (!mode || !frameW) return; e.preventDefault(); const p = evPos(e); drag = { x0: p.x, y0: p.y, cur: p }; });
window.addEventListener('mousemove', e => { if (drag) { drag.cur = evPos(e); drawPreview(); } });
window.addEventListener('mouseup', async e => {
  if (!drag) return; const p = evPos(e), V = viewRect(), k = V.w / pv.width;
  const x = Math.max(0, Math.min(p.x, drag.x0)) * k + V.x, y = Math.max(0, Math.min(p.y, drag.y0)) * k + V.y;
  const w = Math.abs(p.x - drag.x0) * k, h = Math.abs(p.y - drag.y0) * k; drag = null;
  if (w < 6 || h < 6) { drawPreview(); return; }
  if (mode === 'region') {
    S.region = { x: x / frameW, y: y / frameH, w: Math.min(w, frameW - x) / frameW, h: Math.min(h, frameH - y) / frameH };
    save(); showRegion(); log(`搜索区域已更新：${Math.round(w)}×${Math.round(h)} 像素`); setMode(null);
  } else if (mode === 'crop') {
    const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h);
    c.getContext('2d').drawImage(video, Math.round(x), Math.round(y), c.width, c.height, 0, 0, c.width, c.height);
    const url = c.toDataURL('image/png'); let b = modeBuff;
    if (b) b.templates.push(url); else { b = newBuff('Buff ' + (S.buffs.length + 1), [url]); S.buffs.push(b); }
    save(); renderBuffs(); await prepare(b); log(`${b.name}：已截取图标 ${c.width}×${c.height}`); setMode(null);
  }
  drawPreview();
});
function showRegion() { const R = S.region; const px = frameW ? regionPx(frameW, frameH) : null; $('regionTxt').textContent = `左 ${(R.x * 100).toFixed(1)}% 上 ${(R.y * 100).toFixed(1)}% 宽 ${(R.w * 100).toFixed(1)}% 高 ${(R.h * 100).toFixed(1)}%` + (px ? `（${px.w}×${px.h} 像素）` : ''); }
function applyPv() { $('pvWrap').style.display = S.showPv ? '' : 'none'; }

/* ---------- 接入 / 断开画面 ---------- */
const VIA = { hook: '已共用上方选择的游戏窗口', video: '已共用上方的游戏画面', own: '使用单独选择的窗口' };
async function attach(s, via) {
  if (stream === s) return;
  if (running) detach(null, true);
  stream = s; own = via === 'own'; track = s.getVideoTracks()[0];
  video.srcObject = s; try { await video.play(); } catch (e) {}
  try { ic = ('ImageCapture' in window) ? new ImageCapture(track) : null; } catch (e) { ic = null; }
  running = true; busy = false; frameW = frameH = 0;
  const now = performance.now(); for (const id in rt) { rt[id].tracker.reset(now); rt[id].tracker.silenced = false; }
  $('pvHint').style.display = 'none'; 
  ['btnRegion', 'btnCropNew'].forEach(i => $(i).disabled = false);
  const st = track.getSettings ? track.getSettings() : {};
  $('srcLine').textContent = `画面来源：${VIA[via] || VIA.hook}` + (st.width ? `（${st.width}×${st.height}）` : '');
  renderBuffs(); startTicker(); updatePill(); log('开始 Buff 监测：' + (VIA[via] || via));
}
function detach(reason, silent) {
  if (!running && !stream) return;
  running = false; stopTicker(); stopAllAlarms(false);
  if (own && stream) stream.getTracks().forEach(t => t.stop()); // 只停止我们自己开的捕获，绝不动原网站的
  stream = null; track = null; ic = null; own = false; video.srcObject = null;
  ['btnRegion', 'btnCropNew'].forEach(i => $(i).disabled = true);
  $('pvHint').style.display = ''; $('pvHint').textContent = '等待上方选择游戏窗口…'; 
  $('srcLine').textContent = '画面来源：在上方点“选择游戏窗口”后自动共用同一画面，无需再选一次。';
  if (mode) setMode(null);
  renderBuffs(); updatePill(); if (!silent && reason) log(reason, 'a');
}
HUB.listeners.push((s, via) => attach(s, via));
if (streamLive(HUB.current)) attach(HUB.current, HUB.via);
$('btnOwn').onclick = async () => {
  ensureAudio();
  const gdm = HUB.origGDM || (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia && navigator.mediaDevices.getDisplayMedia.bind(navigator.mediaDevices));
  if (!gdm) { alert('当前浏览器不支持窗口捕获，请使用最新版 Chrome。'); return; }
  try { const s = await gdm({ video: { frameRate: { ideal: 10 } }, audio: false }); attach(s, 'own'); }
  catch (e) { log('未能单独选择窗口：' + e.message, 'a'); }
};

function updatePill() {
  const p = $('runPill');
  if (!running) { p.className = 'pill'; p.textContent = '等待选择游戏窗口'; }
  else if (!S.on) { p.className = 'pill'; p.textContent = '已暂停'; }
  else if (active.size) { p.className = 'pill alarm'; p.textContent = '🚨 Buff 告警中'; }
  else { p.className = 'pill on'; p.textContent = '● 监测中'; }
}
setInterval(() => {
  if (running && !streamLive(stream)) { detach('窗口共享已结束（上方已停止检测或窗口关闭）'); return; }
  if (!running || document.hidden) return; const now = performance.now();
  for (const b of S.buffs) if (rt[b.id]) setStatus(b, rt[b.id], null, now);
}, 1000);

/* ---------- 绑定设置 ---------- */
$('btnStopAlarm').onclick = () => stopAllAlarms(true);
$('btnRegion').onclick = () => setMode('region');
$('btnCropNew').onclick = () => setMode('crop', null);
$('btnRegionReset').onclick = () => { S.region = Object.assign({}, DEFAULT_REGION); save(); showRegion(); sizePreview(); drawPreview(); log('搜索区域已恢复默认'); };
$('btnTestSound').onclick = e => testSound({ sound: 'beep' }, e.target);
$('masterOn').checked = S.on; $('masterOn').onchange = e => { S.on = e.target.checked; save(); if (!S.on) stopAllAlarms(false); else { const now = performance.now(); for (const id in rt) rt[id].tracker.reset(now); } renderBuffs(); updatePill(); log(S.on ? '已启用 Buff 监测' : '已暂停 Buff 监测'); };
$('showPv').checked = S.showPv; $('showPv').onchange = e => { S.showPv = e.target.checked; save(); applyPv(); };
$('zoomChk').checked = S.zoom; $('zoomChk').onchange = e => { S.zoom = e.target.checked; save(); sizePreview(); if (video.videoWidth) pbctx.drawImage(video, 0, 0, pbase.width, pbase.height); drawPreview(); };
$('vol').value = S.vol; $('volTxt').textContent = S.vol + '%';
$('vol').oninput = e => { S.vol = +e.target.value; $('volTxt').textContent = S.vol + '%'; if (master) master.gain.value = S.vol / 100; active.forEach(h => h.el && (h.el.volume = S.vol / 100)); save(); };
$('rate').value = S.rate; $('rate').onchange = e => { S.rate = +e.target.value; save(); if (running) startTicker(); };
$('scaleTol').checked = S.scaleTol; $('scaleTol').onchange = e => { S.scaleTol = e.target.checked; save(); prepareAll(); };
$('ignoreBR').checked = S.ignoreBR; $('ignoreBR').onchange = e => { S.ignoreBR = e.target.checked; save(); prepareAll(); };
function notifyTxt() {
  if (!('Notification' in window)) return '（浏览器不支持）';
  return { granted: '（已允许）', denied: '（已被浏览器拒绝，可在地址栏左侧的网站设置中开启）', default: '' }[Notification.permission] || '';
}
$('notify').checked = S.notify; $('notifyTxt').textContent = notifyTxt();
$('notify').onchange = async e => {
  S.notify = e.target.checked; save();
  if (S.notify && 'Notification' in window && Notification.permission === 'default') await Notification.requestPermission().catch(() => {});
  $('notifyTxt').textContent = notifyTxt();
};
showRegion(); applyPv(); sizePreview(); renderBuffs(); prepareAll().then(() => renderBuffs()); updatePill();
pctx.fillStyle = '#000'; pctx.fillRect(0, 0, pv.width, pv.height);
log('Buff 监测已加载' + (HUB.origGDM ? '' : '（未能挂接窗口捕获，将读取原网站画面元素）'));

// 调试接口（仅供排查/测试）
NS.api = { S, rt, HUB, attach, detach, prepareAll, get running() { return running; }, get alarmCount() { return alarmCount; }, get ticks() { return tickCount; }, get active() { return [...active.keys()]; }, logs, root };
}

})();
