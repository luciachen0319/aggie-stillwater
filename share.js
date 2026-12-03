(() => {
  "use strict";

  const WIDTH = 1080;
  const HEIGHT = 2160;
  const MARGIN = 84;
  const cjk = locale !== 'en';
  const chinese = locale === 'zh-Hans' ? 'SC' : 'TC';
  const SERIF = cjk ? '"Noto Serif CJK ' + chinese + '", "Songti ' + chinese + '", serif'
    : 'Baskerville, "Iowan Old Style", Georgia, serif';
  const SANS = cjk ? '"PingFang ' + chinese + '", "Noto Sans CJK ' + chinese + '", sans-serif' : 'Arial, sans-serif';

  function cardQR(url) {
    // UTF-8 / URL encoding keeps international domains and paths scannable.
    const address = new URL(url, document.baseURI).href;
    const code = new window.StillwaterQR(0, 0); // Automatic size, medium error correction.
    code.addData(address);
    code.make();

    const count = code.getModuleCount();
    const quiet = 4;
    const size = 8;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = (count + 2 * quiet) * size;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", t("Scan to open Stillwater meditation"));
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#132522";
    for (let y = 0; y < count; y++) {
      for (let x = 0; x < count; x++) {
        if (code.isDark(y, x)) ctx.fillRect((x + quiet) * size, (y + quiet) * size, size, size);
      }
    }
    return canvas;
  }

  function wrap(ctx, text, maxWidth) {
    const lines = [];
    let line = "";
    const tokens = cjk ? text.trim().match(/[「《“（]*[^」》”），。！？；：、][」》”），。！？；：、]*/gu) || [] : text.trim().split(/\s+/);
    for (const word of tokens) {
      const candidate = line && !cjk ? line + " " + word : line + word;
      if (line && ctx.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function artwork(src) {
    return new Promise(resolve => {
      if (!src) return resolve(null);
      const img = new Image();
      if (/^https?:/.test(new URL(src, document.baseURI).protocol)) img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawLandscape(ctx, image, y, height, palette) {
    if (image) {
      const ratio = Math.max(WIDTH / image.naturalWidth, height / image.naturalHeight);
      const sw = WIDTH / ratio;
      const sh = height / ratio;
      ctx.drawImage(image, (image.naturalWidth - sw) / 2, (image.naturalHeight - sh) * .5,
        sw, sh, 0, y, WIDTH, height);
      return;
    }

    // A two-ink mountain study also works when an artwork file is unavailable.
    ctx.save();
    ctx.translate(0, y);
    ctx.beginPath();
    ctx.rect(0, 0, WIDTH, height);
    ctx.clip();
    ctx.fillStyle = palette.paper;
    ctx.fillRect(0, 0, WIDTH, height);
    ctx.fillStyle = palette.accent;
    ctx.beginPath();
    ctx.arc(WIDTH * .72, height * .29, height * .115, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = palette.ink;
    for (let layer = 0; layer < 4; layer++) {
      ctx.globalAlpha = .19 + .22 * layer;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= WIDTH; x += 4) {
        const ridge = Math.sin(x / 180 + layer) * .115 + Math.sin(x / 76 + layer * 2.4) * .035;
        ctx.lineTo(x, height * (.44 + layer * .13 + ridge));
      }
      ctx.lineTo(WIDTH, height);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function renderCard({quote, verse, citation, dateLabel, url, palette, minutes}, image) {
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    const textWidth = WIDTH - MARGIN * 2;
    ctx.font = '66px ' + SERIF;
    const lines = wrap(ctx, quoteMarks(quote.trim()), textWidth);
    ctx.font = '42px ' + SANS;
    const source = wrap(ctx, citation || (t('Dhammapada') + ' ' + verse), textWidth);
    const citationY = 168 + lines.length * 84 + 28;
    const clearTextEnd = Math.max(.25, (citationY + source.length * 60) / HEIGHT);

    drawLandscape(ctx, image, 0, HEIGHT, palette);
    // Resampling a small copy softens the ink even on mobile browsers without canvas filters.
    const soft = document.createElement('canvas');
    soft.width = 24;
    soft.height = 48;
    soft.getContext('2d').drawImage(canvas, 0, 0, soft.width, soft.height);
    const haze = document.createElement('canvas');
    haze.width = WIDTH;
    haze.height = Math.ceil(HEIGHT * Math.min(.79, clearTextEnd + .24));
    const h = haze.getContext('2d');
    h.imageSmoothingQuality = 'high';
    h.drawImage(soft, 0, 0, WIDTH, HEIGHT);
    h.globalCompositeOperation = 'destination-in';
    const mask = h.createLinearGradient(0, HEIGHT * .16, 0, haze.height);
    mask.addColorStop(0, '#fff');
    mask.addColorStop(1, 'transparent');
    h.fillStyle = mask;
    h.fillRect(0, 0, WIDTH, haze.height);
    ctx.drawImage(haze, 0, 0);

    const wash = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    for (const [offset, opacity] of [[0,.94],[.13,.87],[clearTextEnd,.78],
          [haze.height / HEIGHT,0],[.79,0],[.92,.87],[1,.98]]) {
      wash.addColorStop(offset, 'rgba(248,241,226,' + opacity + ')');
    }
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#4f5356';
    const duration = minutes > 0 ? t('{n}-minute meditation',{n:minutes}) : t('Daily meditation');
    ctx.fillText([dateLabel, duration].filter(Boolean).join(' · '), MARGIN, 67);
    ctx.fillStyle = '#232527';
    ctx.font = '66px ' + SERIF;
    lines.forEach((line, i) => ctx.fillText(line, MARGIN, 168 + i * 84));
    ctx.font = '42px ' + SANS;
    ctx.fillStyle = '#45494d';
    source.forEach((line, i) => ctx.fillText(line, MARGIN, citationY + i * 60));
    ctx.fillStyle = '#232527';
    ctx.font = 'italic 66px Georgia, serif';
    ctx.fillText('Stillwater', MARGIN, HEIGHT - 245);
    ctx.font = '42px ' + SANS;
    if (cjk) {
      const [school, club] = t('Texas A&M Zen Buddhist Student Association').split(/(?=禅宗|禪宗)/);
      ctx.fillText(school, MARGIN, HEIGHT - 142);
      ctx.fillText(club, MARGIN, HEIGHT - 82);
    } else {
      ctx.fillText('Texas A&M Zen Buddhist', MARGIN, HEIGHT - 142);
      ctx.fillText('Student Association', MARGIN, HEIGHT - 82);
    }
    const qr = cardQR(url);
    const size = qr.width / 2;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qr, WIDTH - MARGIN - size, HEIGHT - 62 - size, size, size);
    return canvas;
  }

  async function prepareShareCard(input) {
    const options = {...input, palette: {
      paper: "#f6f0e4", ink: "#263b31", accent: "#97523c", ...input.palette
    }};
    const image = await artwork(input.artUrl);
    const toPng = canvas => new Promise((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Could not create a PNG.")), "image/png");
    });
    try {
      return await toPng(renderCard(options, image));
    } catch (error) {
      if (image && error.name === "SecurityError") return toPng(renderCard(options, null));
      throw error;
    }
  }

  function downloadShareCard(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  async function prepareWallpaper(src,width=1440) {
    const image=await artwork(src);
    if(!image)throw new Error("Artwork unavailable");
    const canvas=document.createElement("canvas");
    canvas.width=width; canvas.height=width*2;
    const ctx=canvas.getContext('2d');
    ctx.imageSmoothingQuality='high';
    const scale=Math.max(width/image.naturalWidth,canvas.height/image.naturalHeight);
    const w=image.naturalWidth*scale,h=image.naturalHeight*scale;
    ctx.drawImage(image,(width-w)/2,(canvas.height-h)/2,w,h);
    return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error("PNG unavailable")),"image/png"));
  }
  Object.assign(window, {cardQR, prepareShareCard, prepareWallpaper, downloadShareCard});
})();
