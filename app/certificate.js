import { certificateSize, drawCertificateArt } from './certificate-art';

export function makeCertificate(details, portrait, schoolLogo, fiestaBadge) {
  const canvas = document.createElement('canvas');
  canvas.width = certificateSize.width;
  canvas.height = certificateSize.height;
  const ctx = canvas.getContext('2d');
  const green = '#234432';
  const gold = '#9d7331';

  ctx.fillStyle = '#fff9e9';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawCertificateArt(ctx);
  ctx.strokeStyle = green;
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, 1516, 1047);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(61, 61, 1478, 1009);

  function line(value, y, size, family = 'Georgia', color = green, width = 1330) {
    ctx.font = `${size}px ${family}`;
    while (ctx.measureText(value).width > width && size > 22) {
      size -= 1;
      ctx.font = `${size}px ${family}`;
    }
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.fillText(value, 800, y, width);
  }

  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(schoolLogo, 40, 335, 1200, 668, 100, 88, 260, 145);
  ctx.drawImage(fiestaBadge, 1325, 88, 174, 174 * fiestaBadge.naturalHeight / fiestaBadge.naturalWidth);
  ctx.restore();

  line('F A R M E R S ’   D A Y', 175, 27, 'Arial', gold);
  line('Certificate of Appreciation', 310, 83);
  line('P R O U D L Y   P R E S E N T E D   T O', 368, 22, 'Arial', gold);

  const radius = 109;
  const photoY = 510;
  const crop = Math.min(portrait.naturalWidth, portrait.naturalHeight);
  ctx.save();
  ctx.beginPath();
  ctx.arc(800, photoY, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#efe8d4';
  ctx.fillRect(800 - radius, photoY - radius, radius * 2, radius * 2);
  ctx.drawImage(portrait, (portrait.naturalWidth - crop) / 2, (portrait.naturalHeight - crop) / 2, crop, crop, 800 - radius, photoY - radius, radius * 2, radius * 2);
  ctx.restore();
  ctx.strokeStyle = gold;
  ctx.lineWidth = 4;
  ctx.stroke();

  line(details.farmer, 700, 76);
  line(details.village, 765, 37, 'Arial');
  line('In gratitude for your dedication to the land', 853, 38);
  line('and for the care you bring to our community.', 906, 38);
  line(`Parent of ${details.student}  •  Grade ${details.grade}`, 1002, 29, 'Arial', gold);

  return encodePdf(canvas);
}

function encodePdf(canvas) {
  const jpeg = Uint8Array.from(atob(canvas.toDataURL('image/jpeg', 0.92).split(',')[1]), (byte) => byte.charCodeAt(0));
  const pageWidth = 841.89;
  const pageHeight = 595.28;
  const paint = `q\n${pageWidth} 0 0 ${pageHeight} 0 0 cm\n/Certificate Do\nQ\n`;
  // Object offsets count bytes from the start of the PDF. Text segments are ASCII.
  const parts = ['%PDF-1.4\n', Uint8Array.of(37, 226, 227, 207, 211, 10)];
  const offsets = [];
  let length = parts[0].length + parts[1].length;

  function addObject(...contents) {
    offsets.push(length);
    const object = [`${offsets.length} 0 obj\n`, ...contents, '\nendobj\n'];
    parts.push(...object);
    length += object.reduce((sum, part) => sum + part.length, 0);
  }

  addObject('<< /Type /Catalog /Pages 2 0 R >>');
  addObject('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  addObject(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Certificate 4 0 R >> >> /Contents 5 0 R >>`);
  addObject(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, jpeg, '\nendstream');
  addObject(`<< /Length ${paint.length} >>\nstream\n${paint}endstream`);

  const xref = offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('');
  parts.push(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n${xref}trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${length}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}

export function loadPhoto(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}
