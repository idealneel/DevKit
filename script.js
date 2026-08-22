/* ===== DevKit — Developer Toolbox ===== */
(() => {
  'use strict';

  // ===== TAB NAVIGATION =====
  document.querySelectorAll('.tool-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tool-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('tool-' + tab.dataset.tool).classList.add('active');
    });
  });

  // ===== JSON FORMATTER =====
  window.formatJSON = function() {
    try {
      const input = document.getElementById('json-input').value;
      const parsed = JSON.parse(input);
      document.getElementById('json-output').value = JSON.stringify(parsed, null, 2);
    } catch (e) {
      document.getElementById('json-output').value = 'Error: ' + e.message;
    }
  };

  window.minifyJSON = function() {
    try {
      const input = document.getElementById('json-input').value;
      const parsed = JSON.parse(input);
      document.getElementById('json-output').value = JSON.stringify(parsed);
    } catch (e) {
      document.getElementById('json-output').value = 'Error: ' + e.message;
    }
  };

  // ===== BASE64 =====
  window.encodeB64 = function() {
    try {
      const input = document.getElementById('b64-input').value;
      document.getElementById('b64-output').value = btoa(unescape(encodeURIComponent(input)));
    } catch (e) {
      document.getElementById('b64-output').value = 'Error: ' + e.message;
    }
  };

  window.decodeB64 = function() {
    try {
      const input = document.getElementById('b64-input').value;
      document.getElementById('b64-output').value = decodeURIComponent(escape(atob(input)));
    } catch (e) {
      document.getElementById('b64-output').value = 'Error: Invalid Base64';
    }
  };

  // ===== URL ENCODER =====
  window.encodeURL = function() {
    const input = document.getElementById('url-input').value;
    document.getElementById('url-output').value = encodeURIComponent(input);
  };

  window.decodeURL = function() {
    try {
      const input = document.getElementById('url-input').value;
      document.getElementById('url-output').value = decodeURIComponent(input);
    } catch (e) {
      document.getElementById('url-output').value = 'Error: Invalid URL encoding';
    }
  };

  // ===== HASH GENERATOR =====
  async function hashMessage(message, algorithm) {
    const encoder = new TextEncoder();
    const data = encoder.encode(message);
    const hashBuffer = await crypto.subtle.digest(algorithm, data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  window.generateHashes = async function() {
    const input = document.getElementById('hash-input').value;
    if (!input) {
      ['md5', 'sha1', 'sha256', 'sha512'].forEach(id => {
        document.getElementById('hash-' + id).textContent = '—';
      });
      return;
    }

    // SHA-1, SHA-256, SHA-512 via SubtleCrypto
    try {
      document.getElementById('hash-sha1').textContent = await hashMessage(input, 'SHA-1');
      document.getElementById('hash-sha256').textContent = await hashMessage(input, 'SHA-256');
      document.getElementById('hash-sha512').textContent = await hashMessage(input, 'SHA-512');
    } catch (e) {
      console.error(e);
    }

    // MD5 (simple implementation)
    document.getElementById('hash-md5').textContent = md5(input);
  };

  // Simple MD5 implementation
  function md5(string) {
    function md5cycle(x, k) {
      var a = x[0], b = x[1], c = x[2], d = x[3];
      a = ff(a, b, c, d, k[0], 7, -680876936); d = ff(d, a, b, c, k[1], 12, -389564586);
      c = ff(c, d, a, b, k[2], 17, 606105819); b = ff(b, c, d, a, k[3], 22, -1044525330);
      a = ff(a, b, c, d, k[4], 7, -176418897); d = ff(d, a, b, c, k[5], 12, 1200080426);
      c = ff(c, d, a, b, k[6], 17, -1473231341); b = ff(b, c, d, a, k[7], 22, -45705983);
      a = ff(a, b, c, d, k[8], 7, 1770035416); d = ff(d, a, b, c, k[9], 12, -1958414417);
      c = ff(c, d, a, b, k[10], 17, -42063); b = ff(b, c, d, a, k[11], 22, -1990404162);
      a = ff(a, b, c, d, k[12], 7, 1804603682); d = ff(d, a, b, c, k[13], 12, -40341101);
      c = ff(c, d, a, b, k[14], 17, -1502002290); b = ff(b, c, d, a, k[15], 22, 1236535329);
      a = gg(a, b, c, d, k[1], 5, -165796510); d = gg(d, a, b, c, k[6], 9, -1069501632);
      c = gg(c, d, a, b, k[11], 14, 643717713); b = gg(b, c, d, a, k[0], 20, -373897302);
      a = gg(a, b, c, d, k[5], 5, -701558691); d = gg(d, a, b, c, k[10], 9, 38016083);
      c = gg(c, d, a, b, k[15], 14, -660478335); b = gg(b, c, d, a, k[4], 20, -405537848);
      a = gg(a, b, c, d, k[9], 5, 568446438); d = gg(d, a, b, c, k[14], 9, -1019803690);
      c = gg(c, d, a, b, k[3], 14, -187363961); b = gg(b, c, d, a, k[8], 20, 1163531501);
      a = gg(a, b, c, d, k[13], 5, -1444681467); d = gg(d, a, b, c, k[2], 9, -51403784);
      c = gg(c, d, a, b, k[7], 14, 1735328473); b = gg(b, c, d, a, k[12], 20, -1926607734);
      a = hh(a, b, c, d, k[5], 4, -378558); d = hh(d, a, b, c, k[8], 11, -2022574463);
      c = hh(c, d, a, b, k[11], 16, 1839030562); b = hh(b, c, d, a, k[14], 23, -35309556);
      a = hh(a, b, c, d, k[1], 4, -1530992060); d = hh(d, a, b, c, k[4], 11, 1272893353);
      c = hh(c, d, a, b, k[7], 16, -155497632); b = hh(b, c, d, a, k[10], 23, -1094730640);
      a = hh(a, b, c, d, k[13], 4, 681279174); d = hh(d, a, b, c, k[0], 11, -358537222);
      c = hh(c, d, a, b, k[3], 16, -722521979); b = hh(b, c, d, a, k[6], 23, 76029189);
      a = hh(a, b, c, d, k[9], 4, -640364487); d = hh(d, a, b, c, k[12], 11, -421815835);
      c = hh(c, d, a, b, k[15], 16, 530742520); b = hh(b, c, d, a, k[2], 23, -995338651);
      a = ii(a, b, c, d, k[0], 6, -198630844); d = ii(d, a, b, c, k[7], 10, 1126891415);
      c = ii(c, d, a, b, k[14], 15, -1416354905); b = ii(b, c, d, a, k[5], 21, -57434055);
      a = ii(a, b, c, d, k[12], 6, 1700485571); d = ii(d, a, b, c, k[3], 10, -1894986606);
      c = ii(c, d, a, b, k[10], 15, -1051523); b = ii(b, c, d, a, k[1], 21, -2054922799);
      a = ii(a, b, c, d, k[8], 6, 1873313359); d = ii(d, a, b, c, k[15], 10, -30611744);
      c = ii(c, d, a, b, k[6], 15, -1560198380); b = ii(b, c, d, a, k[13], 21, 1309151649);
      a = ii(a, b, c, d, k[4], 6, -145523070); d = ii(d, a, b, c, k[11], 10, -1120210379);
      c = ii(c, d, a, b, k[2], 15, 718787259); b = ii(b, c, d, a, k[9], 21, -343485551);
      x[0] = add32(a, x[0]); x[1] = add32(b, x[1]); x[2] = add32(c, x[2]); x[3] = add32(d, x[3]);
    }
    function cmn(q, a, b, x, s, t) { a = add32(add32(a, q), add32(x, t)); return add32((a << s) | (a >>> (32 - s)), b); }
    function ff(a, b, c, d, x, s, t) { return cmn((b & c) | ((~b) & d), a, b, x, s, t); }
    function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & (~d)), a, b, x, s, t); }
    function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
    function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | (~d)), a, b, x, s, t); }
    function md5blk(s) {
      var md5blks = [], i;
      for (i = 0; i < 64; i += 4) {
        md5blks[i >> 2] = s.charCodeAt(i) + (s.charCodeAt(i + 1) << 8) + (s.charCodeAt(i + 2) << 16) + (s.charCodeAt(i + 3) << 24);
      }
      return md5blks;
    }
    function add32(a, b) { return (a + b) & 0xFFFFFFFF; }
    function rhex(n) {
      var s = '', j = 0;
      for (; j < 4; j++) s += '0123456789abcdef'.charAt((n >> (j * 8 + 4)) & 0x0F) + '0123456789abcdef'.charAt((n >> (j * 8)) & 0x0F);
      return s;
    }
    function hex(x) { for (var i = 0; i < x.length; i++) x[i] = rhex(x[i]); return x.join(''); }
    var n = string.length, state = [1732584193, -271733879, -1732584194, 271733878], i;
    for (i = 64; i <= n; i += 64) md5cycle(state, md5blk(string.substring(i - 64, i)));
    string = string.substring(i - 64);
    var tail = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    for (i = 0; i < string.length; i++) tail[i >> 2] |= string.charCodeAt(i) << ((i % 4) << 3);
    tail[i >> 2] |= 0x80 << ((i % 4) << 3);
    if (i > 55) { md5cycle(state, tail); for (i = 0; i < 16; i++) tail[i] = 0; }
    tail[14] = n * 8;
    md5cycle(state, tail);
    return hex(state);
  }

  // ===== COLOR PICKER =====
  window.updateColorFromHex = function() {
    const hex = document.getElementById('color-hex').value;
    document.getElementById('color-preview').style.background = hex;
    document.getElementById('color-picker').value = hex;
    updateColorValues(hex);
  };

  window.updateColorFromPicker = function() {
    const hex = document.getElementById('color-picker').value;
    document.getElementById('color-hex').value = hex;
    document.getElementById('color-preview').style.background = hex;
    updateColorValues(hex);
  };

  function updateColorValues(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    document.getElementById('color-rgb').value = `rgb(${r}, ${g}, ${b})`;

    const r1 = r / 255, g1 = g / 255, b1 = b / 255;
    const max = Math.max(r1, g1, b1), min = Math.min(r1, g1, b1);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r1: h = ((g1 - b1) / d + (g1 < b1 ? 6 : 0)) / 6; break;
        case g1: h = ((b1 - r1) / d + 2) / 6; break;
        case b1: h = ((r1 - g1) / d + 4) / 6; break;
      }
    }
    document.getElementById('color-hsl').value = `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  }

  // ===== REGEX TESTER =====
  window.testRegex = function() {
    const pattern = document.getElementById('regex-pattern').value;
    const flags = document.getElementById('regex-flags').value;
    const input = document.getElementById('regex-input').value;
    const output = document.getElementById('regex-output');

    if (!pattern || !input) { output.innerHTML = '—'; return; }

    try {
      const regex = new RegExp(pattern, flags);
      const matches = [...input.matchAll(new RegExp(pattern, flags.includes('g') ? flags : flags + 'g'))];

      if (matches.length === 0) {
        output.innerHTML = '<span style="color:var(--text-muted)">No matches found</span>';
        return;
      }

      let html = `<div style="margin-bottom:8px;color:var(--text-secondary);font-size:12px">${matches.length} match(es) found</div>`;
      let lastIndex = 0;
      let result = '';

      const globalRegex = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g');
      let match;
      while ((match = globalRegex.exec(input)) !== null) {
        result += escapeHTML(input.slice(lastIndex, match.index));
        result += `<span class="regex-match">${escapeHTML(match[0])}</span>`;
        lastIndex = match.index + match[0].length;
        if (!flags.includes('g')) break;
      }
      result += escapeHTML(input.slice(lastIndex));
      output.innerHTML = html + result;
    } catch (e) {
      output.innerHTML = `<span style="color:var(--red)">Error: ${e.message}</span>`;
    }
  };

  function escapeHTML(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ===== LOREM GENERATOR =====
  const LOREM_WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ');

  window.generateLorem = function() {
    const count = parseInt(document.getElementById('lorem-count').value) || 3;
    const paragraphs = [];
    for (let p = 0; p < count; p++) {
      const sentences = 3 + Math.floor(Math.random() * 4);
      const sentenceArr = [];
      for (let s = 0; s < sentences; s++) {
        const words = 8 + Math.floor(Math.random() * 12);
        const wordArr = [];
        for (let w = 0; w < words; w++) {
          wordArr.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
        }
        wordArr[0] = wordArr[0][0].toUpperCase() + wordArr[0].slice(1);
        sentenceArr.push(wordArr.join(' ') + '.');
      }
      paragraphs.push(sentenceArr.join(' '));
    }
    document.getElementById('lorem-output').value = paragraphs.join('\n\n');
  };

  // ===== COUNTER =====
  window.countText = function() {
    const text = document.getElementById('counter-input').value;
    document.getElementById('char-count').textContent = text.length;
    document.getElementById('word-count').textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
    document.getElementById('line-count').textContent = text ? text.split('\n').length : 0;
    document.getElementById('sentence-count').textContent = text ? (text.match(/[.!?]+/g) || []).length : 0;
  };

  // ===== INIT =====
  updateColorFromHex();
  generateLorem();
})();
