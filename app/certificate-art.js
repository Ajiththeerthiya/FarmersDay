export const certificateSize = { width: 1600, height: 1131 };

export function drawCertificateArt(ctx) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const mirrored of [false, true]) {
    ctx.save();
    if (mirrored) {
      ctx.translate(certificateSize.width, 0);
      ctx.scale(-1, 1);
    }

    // The furrows stay in the margins, below the certificate text.
    ctx.strokeStyle = '#6a7a4859';
    ctx.lineWidth = 2;
    for (const offset of [0, 12, 24, 36]) {
      ctx.beginPath();
      ctx.moveTo(92, 1000 + offset);
      ctx.bezierCurveTo(183, 964 + offset, 312, 986 + offset, 436 - offset, 1037 + offset * 0.2);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawPaddy(ctx, 155, 1022, -0.14, 0.82);
  drawPaddy(ctx, 191, 1024, 0.06, 1);
  drawPaddy(ctx, 232, 1026, 0.22, 0.83);

  drawSugarcane(ctx, 1356, 1028, -0.2, 0.78);
  drawSugarcane(ctx, 1396, 1024, 0.02, 0.96);
  drawSugarcane(ctx, 1430, 1019, 0.17, 0.78);

  ctx.restore();
}

function drawPaddy(ctx, x, y, angle, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#677a4cbb';
  ctx.fillStyle = '#8a9a655e';
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-16, -96, -35, -236, 29, -245);
  ctx.bezierCurveTo(53, -249, 75, -223, 88, -188);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-8, -63);
  ctx.quadraticCurveTo(-30, -136, -86, -163);
  ctx.quadraticCurveTo(-48, -151, -8, -63);
  ctx.moveTo(-12, -104);
  ctx.quadraticCurveTo(23, -172, 69, -167);
  ctx.quadraticCurveTo(26, -157, -12, -104);
  ctx.fill();
  ctx.stroke();

  // Rice panicles arch under the weight of separate, hanging grains.
  ctx.strokeStyle = '#9a773bb8';
  ctx.fillStyle = '#c49b4eb5';
  ctx.lineWidth = 1.7;
  for (const [startX, startY, tipX, tipY] of [
    [16, -240, 12, -218], [27, -244, 27, -221], [38, -244, 46, -227],
    [51, -240, 45, -215], [62, -229, 72, -216], [71, -220, 68, -199],
    [80, -206, 91, -194], [85, -195, 85, -178],
  ]) {
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(tipX, startY + 3, tipX, tipY);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(tipX + 1, tipY + 4, 3.5, 7, -0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawSugarcane(ctx, x, y, angle, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#65744fbf';
  ctx.fillStyle = '#a3a87383';
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  ctx.moveTo(-8, 0);
  ctx.quadraticCurveTo(-6, -104, -5, -218);
  ctx.lineTo(5, -220);
  ctx.quadraticCurveTo(6, -112, 8, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  for (const joint of [-47, -91, -135, -176]) {
    ctx.beginPath();
    ctx.moveTo(-7, joint);
    ctx.quadraticCurveTo(0, joint + 4, 7, joint);
    ctx.stroke();
  }

  ctx.fillStyle = '#7c905d70';
  ctx.beginPath();
  ctx.moveTo(-4, -180);
  ctx.bezierCurveTo(-45, -228, -72, -225, -96, -204);
  ctx.bezierCurveTo(-50, -220, -26, -180, -4, -171);
  ctx.moveTo(2, -200);
  ctx.bezierCurveTo(45, -245, 72, -224, 94, -191);
  ctx.bezierCurveTo(56, -228, 32, -215, 2, -192);
  ctx.moveTo(-2, -210);
  ctx.bezierCurveTo(-12, -230, -22, -250, -43, -264);
  ctx.bezierCurveTo(-14, -256, 3, -232, 4, -213);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
