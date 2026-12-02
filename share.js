(() => {
  "use strict";

  const WIDTH = 1080;
  const HEIGHT = 2160;
  const MARGIN = 84;
  const SERIF = 'Georgia, "Times New Roman", serif';
  const SANS = 'system-ui, -apple-system, Arial, sans-serif';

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
    canvas.setAttribute("aria-label", "Scan to open Stillwater meditation");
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
    for (const word of text.trim().split(/\s+/)) {
      const candidate = line ? line + " " + word : word;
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
    const canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    const ctx = canvas.getContext("2d");
    const bodyWidth = WIDTH - MARGIN * 2;
    const text = "“" + String(quote).trim() + "”";
    let quoteSize = 63;
    let lines;
    do {
      ctx.font = quoteSize + "px " + SERIF;
      lines = wrap(ctx, text, bodyWidth);
      if (lines.length <= 4 || quoteSize <= 41) break;
      quoteSize -= 2;
    } while (true);
    const lineHeight = Math.ceil(quoteSize * 1.13);
    const bodyHeight = Math.max(350, lines.length * lineHeight + 132);
    const footerHeight = 312;
    const mastHeight = 184;
    const artHeight = Math.max(455, HEIGHT - bodyHeight - mastHeight - footerHeight);
    canvas.height = mastHeight + artHeight + bodyHeight + footerHeight;

    ctx.fillStyle = palette.paper;
    ctx.fillRect(0, 0, WIDTH, canvas.height);
    ctx.fillStyle = palette.ink;
    ctx.textBaseline = "middle";
    ctx.font = "italic 62px " + SERIF;
    ctx.fillText("Stillwater", MARGIN, mastHeight / 2);
    ctx.textAlign = "right";
    ctx.font = "500 25px " + SANS;
    ctx.fillText(String(dateLabel || ""), WIDTH - MARGIN, mastHeight / 2);
    ctx.textAlign = "left";

    drawLandscape(ctx, image, mastHeight, artHeight, palette);
    const bodyTop = mastHeight + artHeight;
    ctx.fillStyle = palette.ink;
    ctx.textBaseline = "top";
    ctx.font = quoteSize + "px " + SERIF;
    const blockTop = bodyTop + (bodyHeight - lines.length * lineHeight - 49) / 2;
    lines.forEach((line, i) => ctx.fillText(line, MARGIN, blockTop + i * lineHeight));
    ctx.fillStyle = palette.accent;
    ctx.font = "600 22px " + SANS;
    const source = citation ?? (/^Dhammapada/i.test(String(verse)) ? String(verse) : "Dhammapada " + verse);
    ctx.fillText(source.toUpperCase(), MARGIN + 2, blockTop + lines.length * lineHeight + 22);

    const footerTop = bodyTop + bodyHeight;
    ctx.fillStyle = palette.ink;
    ctx.globalAlpha = .32;
    ctx.fillRect(MARGIN, footerTop, bodyWidth, 2);
    ctx.globalAlpha = 1;
    ctx.font = "500 30px " + SANS;
    ctx.fillText("Texas A&M Zen Buddhist", MARGIN, footerTop + 39);
    ctx.fillText("Student Association", MARGIN, footerTop + 78);
    ctx.font = "25px " + SANS;
    const sitting = Number(minutes);
    const caption = Number.isFinite(sitting) && sitting > 0 ? sitting + "-minute meditation" : "Daily meditation";
    ctx.fillText(caption, MARGIN, footerTop + 139);
    const qr = cardQR(url);
    const tileCount = qr.width / 8;
    const qrSize = Math.max(1, Math.floor(180 / tileCount)) * tileCount;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qr, WIDTH - MARGIN - qrSize, Math.round(footerTop + (footerHeight - qrSize) / 2), qrSize, qrSize);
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
