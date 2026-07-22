const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const templates = {
  breath: `# 把呼吸还给自己

有时候，我们不是需要更多答案，只是需要一次完整的呼吸。

![晨光中的冥想练习](https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=82)

> 接下来的三分钟，不用表现得更好，也不用解决任何问题。

## 01 · 找到身体的支点

把双脚轻轻放在地面。感受椅子托住身体，允许肩膀自然下沉。

## 02 · 跟随四拍呼吸

- 吸气四拍：让气息缓慢进入
- 停留两拍：感受胸腔的空间
- 呼气六拍：像潮水退回海面

不必刻意深呼吸，只需要比刚才慢一点。

---

## 03 · 回到此刻

注意一个你能听见的声音，一处身体的触感，以及此刻最真实的情绪。

**你已经回来了。**

> 今日练习：在每次打开手机前，先完成一个缓慢的呼吸。

愿你在每一次呼吸里，都重新遇见自己。`,
  sleep: `# 今晚，把世界调成静音

夜晚不是一天的结尾，而是身体慢慢回到自己的过程。

> 现在没有必须完成的事。你可以安心地休息。

## 放松，从眉心开始

闭上眼睛，让注意力经过额头、眼角、下颌，再缓慢来到肩颈。

- 松开一直紧握的牙关
- 让舌尖自然落下
- 把白天没有说完的话留给明天

## 想象一片安静的湖

月光落在水面。每一次呼气，都让一道细小的波纹慢慢散开。

---

**吸气，我允许自己停下。**

**呼气，我允许今天结束。**

愿你被柔软的夜色接住。晚安。`,
  emotion: `# 情绪不是敌人，是信使

当一种感受反复出现，它也许不是来打扰你，而是有一句话想被听见。

> 不急着让情绪离开，先给它一个可以坐下的位置。

## 看见，而不是评判

试着为此刻的感受命名：委屈、疲惫、焦虑，还是说不清的低落？

你可以问自己三个问题：

- 我的身体哪里最紧？
- 这份情绪在保护什么？
- 此刻我真正需要的是什么？

## 给自己一句回应

不需要漂亮，只需要诚实。比如：**我知道你已经很努力了。**

---

情绪会流动。你不必推开它，也不必成为它。

愿你温柔地看见自己，也被自己看见。`
};

const themes = {
  mist: {
    body: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#333333;font-size:16px;line-height:2;letter-spacing:0;",
    h1: "font-family:'Songti SC','SimSun',serif;color:#27342e;font-size:28px;line-height:1.45;font-weight:700;text-align:left;margin:0 0 26px;padding:0 0 18px;border-bottom:1px solid #cad6cf;letter-spacing:0;",
    h2: "font-family:'Songti SC','SimSun',serif;color:#4e685b;font-size:19px;line-height:1.55;font-weight:700;margin:35px 0 15px;padding-left:13px;border-left:3px solid #8aa293;letter-spacing:0;",
    p: "color:#333333;font-size:16px;line-height:2;margin:0 0 18px;text-align:justify;",
    quote: "color:#4a4a4a;font-size:16px;line-height:1.9;margin:24px 0;padding:10px 18px;border-left:2px solid #8aa293;text-align:left;",
    strong: "color:#315242;font-weight:700;",
    li: "color:#333333;font-size:16px;line-height:1.9;margin:7px 0;",
    ul: "margin:16px 0 22px;padding-left:22px;",
    hr: "border:none;border-top:1px solid #d6dfda;margin:34px auto;width:38%;",
    img: "display:block;width:100%;height:auto;margin:24px 0 28px;border-radius:0;"
  },
  forest: {
    body: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#333333;font-size:16px;line-height:2;letter-spacing:0;",
    h1: "font-family:'Songti SC','SimSun',serif;color:#173a27;font-size:27px;line-height:1.5;font-weight:700;text-align:center;margin:0 0 30px;padding:20px 10px;border-top:5px solid #284e35;border-bottom:1px solid #9eafa2;letter-spacing:0;",
    h2: "font-family:'Songti SC','SimSun',serif;color:#244c32;font-size:18px;line-height:1.55;font-weight:700;margin:34px 0 16px;padding:8px 0;border-top:1px solid #9eafa2;border-bottom:1px solid #9eafa2;letter-spacing:0;",
    p: "color:#333333;font-size:16px;line-height:2;margin:0 0 18px;text-align:justify;",
    quote: "color:#4a4a4a;font-size:16px;line-height:1.9;margin:25px 0;padding:14px 18px;border-top:1px solid #829787;border-bottom:1px solid #829787;text-align:center;",
    strong: "color:#1f5b35;font-weight:700;",
    li: "color:#333333;font-size:16px;line-height:1.9;margin:7px 0;",
    ul: "margin:16px 0 22px;padding-left:22px;",
    hr: "border:none;border-top:1px solid #829787;margin:36px auto;width:72px;",
    img: "display:block;width:100%;height:auto;margin:24px 0 28px;border-radius:0;"
  },
  moon: {
    body: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#333333;font-size:16px;line-height:2;letter-spacing:0;",
    h1: "font-family:'Songti SC','SimSun',serif;color:#283747;font-size:27px;line-height:1.5;font-weight:600;text-align:center;margin:0 0 30px;padding-bottom:20px;border-bottom:1px solid #8a98a6;letter-spacing:0;",
    h2: "font-family:'Songti SC','SimSun',serif;color:#455a70;font-size:18px;line-height:1.55;font-weight:600;margin:35px 0 15px;text-align:center;letter-spacing:0;",
    p: "color:#333333;font-size:16px;line-height:2.05;margin:0 0 18px;text-align:justify;",
    quote: "color:#4a4a4a;font-size:16px;line-height:1.9;margin:25px 0;padding:10px 18px;border-left:2px solid #8698aa;",
    strong: "color:#36566f;font-weight:700;",
    li: "color:#333333;font-size:16px;line-height:1.9;margin:7px 0;",
    ul: "margin:16px 0 22px;padding-left:22px;",
    hr: "border:none;border-top:1px solid #637184;margin:36px auto;width:30%;",
    img: "display:block;width:100%;height:auto;margin:25px 0 30px;border-radius:0;opacity:.92;"
  },
  sunset: {
    body: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#333333;font-size:16px;line-height:2;letter-spacing:0;",
    h1: "font-family:'Songti SC','SimSun',serif;color:#6e3c34;font-size:28px;line-height:1.45;font-weight:700;text-align:left;margin:0 0 28px;padding:0 0 17px;border-bottom:3px double #ddb9a9;letter-spacing:0;",
    h2: "font-family:'Songti SC','SimSun',serif;color:#9d5848;font-size:18px;line-height:1.55;font-weight:700;margin:34px 0 15px;padding:0 0 7px;border-bottom:1px solid #ebd4c9;letter-spacing:0;",
    p: "color:#333333;font-size:16px;line-height:2;margin:0 0 18px;text-align:justify;",
    quote: "color:#4a4a4a;font-size:16px;line-height:1.9;margin:25px 0;padding:10px 20px;border-left:3px solid #c97b68;",
    strong: "color:#a34f3d;font-weight:700;",
    li: "color:#333333;font-size:16px;line-height:1.9;margin:7px 0;",
    ul: "margin:16px 0 22px;padding-left:22px;",
    hr: "border:none;border-top:1px solid #e3c3b6;margin:36px auto;width:46%;",
    img: "display:block;width:100%;height:auto;margin:24px 0 28px;border-radius:0;"
  },
  ink: {
    body: "font-family:'Songti SC','SimSun',serif;color:#333333;font-size:16px;line-height:2.05;letter-spacing:0;",
    h1: "font-family:'Songti SC','SimSun',serif;color:#20211e;font-size:29px;line-height:1.5;font-weight:600;text-align:center;margin:0 0 34px;padding-bottom:16px;border-bottom:1px solid #8d8f88;letter-spacing:0;",
    h2: "font-family:'Songti SC','SimSun',serif;color:#2f312c;font-size:19px;line-height:1.55;font-weight:600;margin:38px 0 16px;text-align:left;letter-spacing:0;",
    p: "color:#333333;font-size:16px;line-height:2.05;margin:0 0 20px;text-align:justify;",
    quote: "color:#4a4a4a;font-size:16px;line-height:2;margin:28px 0;padding:10px 22px;border-left:1px solid #4b4e47;",
    strong: "color:#9b3c32;font-weight:700;",
    li: "color:#333333;font-size:16px;line-height:2;margin:8px 0;",
    ul: "margin:17px 0 24px;padding-left:24px;",
    hr: "border:none;border-top:1px solid #74776f;margin:38px auto;width:42px;",
    img: "display:block;width:100%;height:auto;margin:28px 0 30px;border-radius:0;filter:grayscale(1);"
  },
  orange: {
    body: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#333333;font-size:16px;line-height:2;letter-spacing:0;",
    h1: "font-family:'Songti SC','SimSun',serif;color:#a94f24;font-size:28px;line-height:1.45;font-weight:700;text-align:left;margin:0 0 28px;padding:0 0 16px;border-bottom:4px solid #d86f36;letter-spacing:0;",
    h2: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#b85b2d;font-size:18px;line-height:1.55;font-weight:700;margin:34px 0 15px;padding-left:12px;border-left:4px solid #dc7a45;letter-spacing:0;",
    p: "color:#333333;font-size:16px;line-height:2;margin:0 0 18px;text-align:justify;",
    quote: "color:#4a4a4a;font-size:16px;line-height:1.9;margin:25px 0;padding:12px 18px;border-top:1px solid #dc9a76;border-bottom:1px solid #dc9a76;text-align:center;",
    strong: "color:#c15725;font-weight:700;",
    li: "color:#333333;font-size:16px;line-height:1.9;margin:7px 0;",
    ul: "margin:16px 0 22px;padding-left:22px;",
    hr: "border:none;border-top:2px solid #db7842;margin:36px auto;width:48px;",
    img: "display:block;width:100%;height:auto;margin:24px 0 28px;border-radius:0;"
  },
  blue: {
    body: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#333333;font-size:16px;line-height:2;letter-spacing:0;",
    h1: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#255d7e;font-size:27px;line-height:1.45;font-weight:700;text-align:left;margin:0 0 27px;padding:0 0 16px;border-bottom:1px solid #83a9bd;letter-spacing:0;",
    h2: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#2f6e91;font-size:18px;line-height:1.55;font-weight:700;margin:34px 0 15px;padding:0 0 8px;border-bottom:2px solid #78a4ba;letter-spacing:0;",
    p: "color:#333333;font-size:16px;line-height:2;margin:0 0 18px;text-align:justify;",
    quote: "color:#4a4a4a;font-size:16px;line-height:1.9;margin:25px 0;padding:10px 18px;border-left:3px solid #5b91aa;",
    strong: "color:#236b91;font-weight:700;",
    li: "color:#333333;font-size:16px;line-height:1.9;margin:7px 0;",
    ul: "margin:16px 0 22px;padding-left:22px;",
    hr: "border:none;border-top:1px solid #7da4b7;margin:36px auto;width:64px;",
    img: "display:block;width:100%;height:auto;margin:24px 0 28px;border-radius:0;"
  },
  red: {
    body: "font-family:'Songti SC','SimSun',serif;color:#333333;font-size:16px;line-height:2.05;letter-spacing:0;",
    h1: "font-family:'Songti SC','SimSun',serif;color:#873f3b;font-size:29px;line-height:1.5;font-weight:700;text-align:center;margin:0 0 31px;padding:0 8px 17px;border-bottom:3px double #bb7c77;letter-spacing:0;",
    h2: "font-family:'Songti SC','SimSun',serif;color:#934945;font-size:19px;line-height:1.55;font-weight:700;margin:36px 0 16px;padding-bottom:7px;border-bottom:1px solid #d2aaa6;letter-spacing:0;",
    p: "color:#333333;font-size:16px;line-height:2.05;margin:0 0 20px;text-align:justify;",
    quote: "color:#4a4a4a;font-size:16px;line-height:2;margin:27px 0;padding:10px 20px;border-left:2px solid #a9534d;",
    strong: "color:#9e433d;font-weight:700;",
    li: "color:#333333;font-size:16px;line-height:2;margin:8px 0;",
    ul: "margin:17px 0 24px;padding-left:24px;",
    hr: "border:none;border-top:1px solid #b66c66;margin:38px auto;width:42px;",
    img: "display:block;width:100%;height:auto;margin:26px 0 30px;border-radius:0;"
  },
  mono: {
    body: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#333333;font-size:16px;line-height:1.95;letter-spacing:0;",
    h1: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#20221f;font-size:28px;line-height:1.4;font-weight:800;text-align:left;margin:0 0 28px;padding:0 0 14px;border-bottom:5px solid #292c28;letter-spacing:0;",
    h2: "font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#292c28;font-size:18px;line-height:1.5;font-weight:800;margin:34px 0 15px;padding-left:10px;border-left:2px solid #292c28;letter-spacing:0;",
    p: "color:#333333;font-size:16px;line-height:1.95;margin:0 0 18px;text-align:justify;",
    quote: "color:#4a4a4a;font-size:16px;line-height:1.9;margin:25px 0;padding:12px 0;border-top:1px solid #777a73;border-bottom:1px solid #777a73;",
    strong: "color:#171916;font-weight:800;",
    li: "color:#333333;font-size:16px;line-height:1.9;margin:7px 0;",
    ul: "margin:16px 0 22px;padding-left:22px;",
    hr: "border:none;border-top:2px solid #343733;margin:36px 0;width:100%;",
    img: "display:block;width:100%;height:auto;margin:24px 0 28px;border-radius:0;filter:grayscale(1);"
  }
};

let currentTheme = localStorage.getItem('jingjian-theme') || 'mist';
let currentUiTheme = document.documentElement.dataset.uiTheme || 'light';
let saveTimer;
let toastTimer;
let breathTimer;
let breathRemaining = 60;
let history = JSON.parse(localStorage.getItem('jingjian-history') || '[]');

const input = $('#markdownInput');
const preview = $('#previewContent');
const focusContent = $('#focusContent');

function applyUiTheme(name, persist = true) {
  currentUiTheme = name;
  const isDark = name === 'dark';
  document.documentElement.dataset.uiTheme = name;
  document.querySelector('meta[name="theme-color"]').content = isDark ? '#171916' : '#f4f3ee';
  const button = $('#uiThemeButton');
  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', isDark ? '切换浅色模式' : '切换深色模式');
  button.title = isDark ? '切换浅色模式' : '切换深色模式';
  button.innerHTML = `<i data-lucide="${isDark ? 'sun' : 'moon'}"></i>`;
  if (persist) localStorage.setItem('jingjian-ui-theme', name);
  window.lucide?.createIcons({ attrs: { 'aria-hidden': 'true' } });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
}

function inline(text, theme) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, `<strong style="${theme.strong}">$1</strong>`)
    .replace(/\*([^*]+?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" style="color:inherit;text-decoration:underline;">$1</a>')
    .replace(/`([^`]+)`/g, '<code style="font-family:monospace;font-size:0.9em;padding:1px 2px;border-bottom:1px solid #a8aaa4;">$1</code>');
}

function renderMarkdown(markdown, themeName = currentTheme) {
  const theme = themes[themeName];
  const lines = markdown.replace(/\r/g, '').split('\n');
  const blocks = [];
  let paragraph = [];
  let list = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(`<p style="${theme.p}">${inline(paragraph.join('<br>'), theme).replace(/&lt;br&gt;/g, '<br>')}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (!list.length) return;
    blocks.push(`<ul style="${theme.ul}">${list.map(item => `<li style="${theme.li}">${inline(item, theme)}</li>`).join('')}</ul>`);
    list = [];
  };

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) { flushParagraph(); flushList(); return; }
    if (/^#\s+/.test(trimmed)) { flushParagraph(); flushList(); blocks.push(`<h1 style="${theme.h1}">${inline(trimmed.replace(/^#\s+/, ''), theme)}</h1>`); return; }
    if (/^##\s+/.test(trimmed)) { flushParagraph(); flushList(); blocks.push(`<h2 style="${theme.h2}">${inline(trimmed.replace(/^##\s+/, ''), theme)}</h2>`); return; }
    if (/^>\s?/.test(trimmed)) { flushParagraph(); flushList(); blocks.push(`<blockquote style="${theme.quote}">${inline(trimmed.replace(/^>\s?/, ''), theme)}</blockquote>`); return; }
    const image = trimmed.match(/^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)$/);
    if (image) { flushParagraph(); flushList(); blocks.push(`<img src="${escapeHtml(image[2])}" alt="${escapeHtml(image[1])}" style="${theme.img}">`); return; }
    if (/^[-*]\s+/.test(trimmed)) { flushParagraph(); list.push(trimmed.replace(/^[-*]\s+/, '')); return; }
    if (/^---+$/.test(trimmed)) { flushParagraph(); flushList(); blocks.push(`<hr style="${theme.hr}">`); return; }
    flushList(); paragraph.push(trimmed);
  });
  flushParagraph(); flushList();
  return `<section style="${theme.body}">${blocks.join('')}</section>`;
}

function updatePreview() {
  const html = renderMarkdown(input.value);
  preview.innerHTML = html;
  focusContent.innerHTML = html;
  const count = input.value.replace(/\s/g, '').length;
  $('#wordCount').textContent = `${count} 字`;
  $('#readTime').textContent = `约 ${Math.max(1, Math.ceil(count / 350))} 分钟`;
  clearTimeout(saveTimer);
  $('#saveText').textContent = '正在保存…';
  saveTimer = setTimeout(() => {
    localStorage.setItem('jingjian-content', input.value);
    $('#saveText').textContent = '已自动保存';
  }, 450);
}

function applyTheme(name) {
  currentTheme = name;
  localStorage.setItem('jingjian-theme', name);
  $$('.theme-card').forEach(card => card.classList.toggle('active', card.dataset.theme === name));
  updatePreview();
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function getTitle(content) {
  return content.match(/^#\s+(.+)$/m)?.[1] || '未命名文章';
}

function archiveCurrent() {
  const item = { id: Date.now(), title: getTitle(input.value), content: input.value, theme: currentTheme, time: new Date().toISOString() };
  history = [item, ...history.filter(old => old.content !== item.content || old.theme !== item.theme)].slice(0, 8);
  localStorage.setItem('jingjian-history', JSON.stringify(history));
}

async function copyToWechat() {
  const html = renderMarkdown(input.value);
  try {
    if (window.ClipboardItem && navigator.clipboard?.write) {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([input.value], { type: 'text/plain' })
      })]);
    } else {
      const holder = document.createElement('div');
      holder.innerHTML = html;
      holder.style.position = 'fixed';
      holder.style.left = '-9999px';
      document.body.appendChild(holder);
      const range = document.createRange();
      range.selectNodeContents(holder);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand('copy');
      selection.removeAllRanges();
      holder.remove();
    }
    archiveCurrent();
    const button = $('#copyButton');
    button.classList.add('success');
    button.querySelector('span').textContent = '已复制，可粘贴';
    showToast('排版已复制，打开公众号编辑器粘贴即可');
    setTimeout(() => { button.classList.remove('success'); button.querySelector('span').textContent = '复制到公众号'; }, 2200);
  } catch (error) {
    showToast('浏览器未授权剪贴板，请使用 Chrome 重试');
  }
}

function insertFormat(type) {
  const start = input.selectionStart;
  const end = input.selectionEnd;
  const selected = input.value.slice(start, end);
  const formats = {
    heading: [`# `, '标题'], subheading: [`## `, '小标题'], bold: ['**', selected ? '' : '重点文字', '**'],
    quote: [`> `, '一句值得停留的话'], list: [`- `, '列表内容'], divider: [`\n---\n`, ''],
    link: ['[', selected || '链接文字', '](https://)'], image: ['![', selected || '图片描述', '](https://)']
  };
  const [before, fallback, after = ''] = formats[type];
  const content = selected || fallback;
  input.setRangeText(before + content + after, start, end, 'end');
  input.focus();
  updatePreview();
}

function renderHistory() {
  const host = $('#historyList');
  if (!history.length) { host.innerHTML = '<div class="history-empty">复制文章后，版本会自动保存在这里。</div>'; return; }
  host.innerHTML = history.map(item => `<div class="history-item"><div><b>${escapeHtml(item.title)}</b><small>${new Date(item.time).toLocaleString('zh-CN')} · ${escapeHtml(item.theme)}</small></div><button type="button" data-history="${item.id}">恢复</button></div>`).join('');
}

function setMobileView(view) {
  document.body.dataset.mobileView = view;
  $$('.view-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.view === view));
}

function startBreathing() {
  const tool = $('.breath-tool');
  const button = $('#breathButton');
  if (breathTimer) {
    clearInterval(breathTimer); breathTimer = null; breathRemaining = 60;
    tool.classList.remove('running');
    button.innerHTML = '<i data-lucide="play"></i><span>开始一分钟呼吸</span>';
    $('#breathTime').textContent = '1:00';
    $('#breathProgress').style.width = '0';
    window.lucide?.createIcons();
    return;
  }
  tool.classList.add('running');
  button.innerHTML = '<i data-lucide="pause"></i><span>吸气 · 停留 · 呼气</span>';
  breathTimer = setInterval(() => {
    breathRemaining -= 1;
    $('#breathTime').textContent = `0:${String(breathRemaining).padStart(2, '0')}`;
    $('#breathProgress').style.width = `${((60 - breathRemaining) / 60) * 100}%`;
    if (breathRemaining <= 0) {
      clearInterval(breathTimer); breathTimer = null; breathRemaining = 60;
      tool.classList.remove('running');
      button.innerHTML = '<i data-lucide="rotate-ccw"></i><span>完成，再呼吸一次</span>';
      $('#breathTime').textContent = '完成';
      showToast('一分钟结束，带着这份平静继续写作');
      window.lucide?.createIcons();
    }
  }, 1000);
  window.lucide?.createIcons();
}

input.value = localStorage.getItem('jingjian-content') || templates.breath;
document.body.dataset.mobileView = 'edit';
applyUiTheme(currentUiTheme, false);
updatePreview();
applyTheme(currentTheme);

input.addEventListener('input', updatePreview);
$('#uiThemeButton').addEventListener('click', () => applyUiTheme(currentUiTheme === 'dark' ? 'light' : 'dark'));
$('#copyButton').addEventListener('click', copyToWechat);
$$('.theme-card').forEach(card => card.addEventListener('click', () => applyTheme(card.dataset.theme)));
$$('[data-format]').forEach(button => button.addEventListener('click', () => insertFormat(button.dataset.format)));
$$('.view-tab').forEach(tab => tab.addEventListener('click', () => setMobileView(tab.dataset.view)));

$('#templateButton').addEventListener('click', event => {
  event.stopPropagation();
  const open = $('#templateMenu').classList.toggle('open');
  $('#templateButton').setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', () => { $('#templateMenu').classList.remove('open'); $('#templateButton').setAttribute('aria-expanded', 'false'); });
$$('[data-template]').forEach(button => button.addEventListener('click', () => {
  if (input.value !== templates.breath && !confirm('载入模板会替换当前内容，继续吗？')) return;
  input.value = templates[button.dataset.template];
  updatePreview();
  showToast('内容模板已载入');
}));

$('#historyButton').addEventListener('click', () => { renderHistory(); $('#historyDialog').showModal(); });
$('#closeHistory').addEventListener('click', () => $('#historyDialog').close());
$('#historyList').addEventListener('click', event => {
  const button = event.target.closest('[data-history]');
  if (!button) return;
  const item = history.find(entry => entry.id === Number(button.dataset.history));
  if (!item) return;
  input.value = item.content;
  applyTheme(item.theme);
  updatePreview();
  $('#historyDialog').close();
  showToast('历史版本已恢复');
});

$('#focusButton').addEventListener('click', () => { $('#focusOverlay').classList.add('open'); $('#focusOverlay').setAttribute('aria-hidden', 'false'); });
$('#focusClose').addEventListener('click', () => { $('#focusOverlay').classList.remove('open'); $('#focusOverlay').setAttribute('aria-hidden', 'true'); });
$('#breathButton').addEventListener('click', startBreathing);
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'b') { event.preventDefault(); insertFormat('bold'); }
  if (event.key === 'Escape') { $('#focusOverlay').classList.remove('open'); if ($('#historyDialog').open) $('#historyDialog').close(); }
});

window.addEventListener('beforeunload', () => localStorage.setItem('jingjian-content', input.value));
if (window.lucide) window.lucide.createIcons({ attrs: { 'aria-hidden': 'true' } });
