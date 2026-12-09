(function() {
  const canvas = document.querySelector(".motion-canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let time = 0;
  let animationFrame = 0;
  let seed = 72491;
  let particles = [];
  let sprites = [];
  let grainTexture = null;
  let columns = 0;
  let rows = 0;
  let sculptureCount = 0;
  let pressed = false;
  let charge = 0;
  let shock = 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    velocityX: 0,
    velocityY: 0,
    previousX: 0,
    previousY: 0
  };
  const random = () => {
    seed = seed * 16807 % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const gaussian = () => {
    const a = Math.max(random(), 1e-4);
    const b = random();
    return Math.sqrt(-2 * Math.log(a)) * Math.cos(Math.PI * 2 * b);
  };
  const smooth = (value) => value * value * (3 - 2 * value);
  const makeSprites = () => {
    sprites = Array.from({ length: 9 }, () => {
      const sprite = document.createElement("canvas");
      sprite.width = 72;
      sprite.height = 72;
      const spriteContext = sprite.getContext("2d");
      if (!spriteContext) return sprite;
      for (let i = 0; i < 24; i += 1) {
        const x = 18 + random() * 36;
        const y = 18 + random() * 36;
        const radius = 0.45 + random() * 1.8;
        const sides = 3 + Math.floor(random() * 3);
        spriteContext.fillStyle = `rgba(25,27,25,${0.1 + random() * 0.28})`;
        spriteContext.beginPath();
        for (let side = 0; side < sides; side += 1) {
          const angle = side / sides * Math.PI * 2;
          const rough = radius * (0.65 + random() * 0.55);
          const px = x + Math.cos(angle) * rough;
          const py = y + Math.sin(angle) * rough;
          if (side === 0) spriteContext.moveTo(px, py);
          else spriteContext.lineTo(px, py);
        }
        spriteContext.closePath();
        spriteContext.fill();
      }
      const cloud = spriteContext.createRadialGradient(36, 36, 0, 36, 36, 24);
      cloud.addColorStop(0, "rgba(36,38,34,0.08)");
      cloud.addColorStop(0.48, "rgba(36,38,34,0.028)");
      cloud.addColorStop(1, "rgba(36,38,34,0)");
      spriteContext.fillStyle = cloud;
      spriteContext.fillRect(10, 10, 52, 52);
      return sprite;
    });
  };
  const makeGrain = () => {
    grainTexture = document.createElement("canvas");
    grainTexture.width = 420;
    grainTexture.height = 260;
    const grainContext = grainTexture.getContext("2d");
    if (!grainContext) return;
    const image = grainContext.createImageData(grainTexture.width, grainTexture.height);
    for (let i = 0; i < image.data.length; i += 4) {
      const value = 35 + Math.floor(random() * 170);
      image.data[i] = value;
      image.data[i + 1] = value;
      image.data[i + 2] = value;
      image.data[i + 3] = random() > 0.18 ? 7 + Math.floor(random() * 22) : 0;
    }
    grainContext.putImageData(image, 0, 0);
  };
  const chooseKind = () => {
    const roll = random();
    if (roll < 0.73) return "grain";
    if (roll < 0.975) return "flake";
    return "haze";
  };
  const makeParticle = (index) => {
    const sculpture = index < sculptureCount;
    const column = sculpture ? index % columns : -1;
    const row = sculpture ? Math.floor(index / columns) : -1;
    const kind = chooseKind();
    let ax;
    let ay;
    let az;
    let bx;
    let by;
    let bz;
    if (sculpture) {
      const u = column / Math.max(columns - 1, 1) * 2 - 1;
      const ring = row / rows * Math.PI * 2 + (random() - 0.5) * 0.07;
      const envelope = 0.18 + (1 - u * u) * 0.48;
      const radius = envelope * (0.7 + random() * 0.28);
      const centerY = Math.sin(u * 3.25) * 0.34 + Math.sin(u * 6.5) * 0.07;
      const centerZ = Math.cos(u * 2.2) * 0.38;
      ax = u * 2.34 + Math.cos(ring) * radius * 0.28;
      ay = centerY + Math.sin(ring) * radius;
      az = centerZ + Math.cos(ring) * radius;
      const theta = (u + 1) * Math.PI + row * 0.012;
      const torusRadius = 1.04;
      const tubeRadius = 0.32 + Math.sin(theta * 3 + ring) * 0.06;
      bx = (torusRadius + tubeRadius * Math.cos(ring)) * Math.cos(theta) * 1.22;
      by = tubeRadius * Math.sin(ring) * 1.28;
      bz = (torusRadius + tubeRadius * Math.cos(ring)) * Math.sin(theta) * 0.84;
    } else {
      ax = gaussian() * 1.58;
      ay = gaussian() * 0.72;
      az = gaussian() * 0.62;
      const angle = random() * Math.PI * 2;
      const radius = 1.45 + random() * 0.55;
      bx = Math.cos(angle) * radius + gaussian() * 0.16;
      by = gaussian() * 0.56;
      bz = Math.sin(angle) * radius * 0.72 + gaussian() * 0.16;
    }
    return {
      index,
      column,
      row,
      sculpture,
      ax,
      ay,
      az,
      bx,
      by,
      bz,
      offsetX: 0,
      offsetY: 0,
      offsetZ: 0,
      velocityX: 0,
      velocityY: 0,
      velocityZ: 0,
      size: kind === "haze" ? 10 + random() * 18 : kind === "flake" ? 1.05 + random() * 3.1 : 0.34 + random() * 0.95,
      depth: 0.24 + random() * 0.76,
      phase: random() * Math.PI * 2,
      drift: 0.3 + random() * 1.1,
      angle: random() * Math.PI * 2,
      spin: (random() - 0.5) * 4e-3,
      kind,
      sprite: Math.floor(random() * Math.max(sprites.length, 1))
    };
  };
  const createScene = () => {
    seed = 72491;
    makeSprites();
    makeGrain();
    const compact = width < 720;
    columns = compact ? 52 : 88;
    rows = compact ? 17 : 26;
    sculptureCount = columns * rows;
    const ambientCount = compact ? 250 : 620;
    const total = sculptureCount + ambientCount;
    particles = Array.from({ length: total }, (_, index) => makeParticle(index));
  };
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (pointer.targetX === 0) {
      pointer.targetX = width * 0.74;
      pointer.targetY = height * 0.37;
      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;
      pointer.previousX = pointer.targetX;
      pointer.previousY = pointer.targetY;
    }
    createScene();
  };
  const updatePointer = (event) => {
    const rect = canvas.getBoundingClientRect();
    const nextX = Math.max(0, Math.min(width, event.clientX - rect.left));
    const nextY = Math.max(0, Math.min(height, event.clientY - rect.top));
    pointer.velocityX = nextX - pointer.previousX;
    pointer.velocityY = nextY - pointer.previousY;
    pointer.previousX = nextX;
    pointer.previousY = nextY;
    pointer.targetX = nextX;
    pointer.targetY = nextY;
  };
  const pointerDown = (event) => {
    if (event.button !== 0) return;
    const target = event.target;
    if (target instanceof Element && target.closest("a, button")) return;
    const rect = canvas.getBoundingClientRect();
    if (event.clientY < rect.top || event.clientY > rect.bottom) return;
    pressed = true;
  };
  const pointerUp = () => {
    if (!pressed) return;
    pressed = false;
    shock = Math.max(shock, 1);
    for (const particle of particles) {
      if (!particle.sculpture) continue;
      const length = Math.hypot(particle.bx, particle.by, particle.bz) || 1;
      const impulse = 8e-3 + particle.depth * 0.012;
      particle.velocityX += particle.bx / length * impulse;
      particle.velocityY += particle.by / length * impulse;
      particle.velocityZ += particle.bz / length * impulse;
    }
  };
  const distanceToSegment = (x, y, startX, startY, endX, endY) => {
    const dx = endX - startX;
    const dy = endY - startY;
    const lengthSquared = dx * dx + dy * dy || 1;
    const progress = Math.max(
      0,
      Math.min(1, ((x - startX) * dx + (y - startY) * dy) / lengthSquared)
    );
    return Math.hypot(x - (startX + dx * progress), y - (startY + dy * progress));
  };
  const drawParticle = (item, highlight) => {
    const { particle, x, y, z, scale, lightAmount } = item;
    const depthAlpha = Math.max(0.12, Math.min(0.84, 0.33 + z * 0.16));
    const charged = smooth(charge);
    const alpha = highlight ? (0.28 + lightAmount * 0.68 + charged * 0.12) * depthAlpha : depthAlpha * (particle.sculpture ? 0.62 : 0.24);
    const baseColor = z > 0 ? "214,219,211" : "109,117,111";
    const hotColor = charged > 0.54 ? "255,191,112" : "255,111,30";
    const color = highlight ? hotColor : baseColor;
    context.save();
    context.translate(x, y);
    context.rotate(particle.angle);
    if (highlight) context.globalCompositeOperation = "screen";
    if (particle.kind === "haze") {
      const spriteSize = particle.size * scale;
      context.globalAlpha = alpha * (highlight ? 0.2 : 0.055);
      context.drawImage(
        sprites[particle.sprite],
        -spriteSize,
        -spriteSize,
        spriteSize * 2,
        spriteSize * 2
      );
    } else if (particle.kind === "flake") {
      const spriteSize = particle.size * scale;
      context.globalAlpha = alpha * 0.74;
      context.drawImage(
        sprites[particle.sprite],
        -spriteSize,
        -spriteSize,
        spriteSize * 2,
        spriteSize * 2
      );
    } else {
      const radius = particle.size * scale * (highlight ? 1.08 : 1);
      context.fillStyle = `rgba(${color},${alpha})`;
      context.beginPath();
      context.ellipse(0, 0, radius, radius * 0.76, 0, 0, Math.PI * 2);
      context.fill();
      if (highlight && lightAmount > 0.78 && particle.phase > 5.45) {
        context.fillStyle = `rgba(255,238,213,${alpha * 0.65})`;
        context.beginPath();
        context.arc(0, 0, Math.max(0.35, radius * 0.38), 0, Math.PI * 2);
        context.fill();
      }
    }
    context.restore();
  };
  const draw = () => {
    time += reducedMotion ? 0 : 0.012;
    pointer.x += (pointer.targetX - pointer.x) * 0.072;
    pointer.y += (pointer.targetY - pointer.y) * 0.072;
    pointer.velocityX *= 0.84;
    pointer.velocityY *= 0.84;
    charge += ((pressed ? 1 : 0) - charge) * (pressed ? 0.028 : 0.045);
    shock *= 0.93;
    context.clearRect(0, 0, width, height);
    const compact = width < 720;
    const centerX = compact ? width * 0.61 : width * 0.69;
    const centerY = compact ? height * 0.67 : height * 0.53;
    const sceneScale = Math.min(
      compact ? width * 0.31 : width * 0.19,
      compact ? height * 0.27 : height * 0.355
    );
    const pointerX = pointer.x / Math.max(width, 1) - 0.5;
    const pointerY = pointer.y / Math.max(height, 1) - 0.5;
    const rotationY = -0.24 + Math.sin(time * 0.24) * 0.12 + pointerX * (0.28 + charge * 0.24) + time * charge * 0.1;
    const rotationX = 0.16 + Math.cos(time * 0.19) * 0.055 - pointerY * 0.17;
    const morph = smooth(charge);
    const lightStartX = width * 1.1;
    const lightStartY = -height * 0.22;
    const lightDx = pointer.x - lightStartX;
    const lightDy = pointer.y - lightStartY;
    const lightLength = Math.hypot(lightDx, lightDy) || 1;
    const lightX = lightDx / lightLength;
    const lightY = lightDy / lightLength;
    const lightEndX = pointer.x + lightX * Math.max(width, height) * 0.85;
    const lightEndY = pointer.y + lightY * Math.max(width, height) * 0.85;
    const lightRadius = (compact ? 104 : Math.min(220, width * 0.155)) * (1 + charge * 0.18);
    const backgroundGlow = context.createRadialGradient(
      centerX,
      centerY,
      0,
      centerX,
      centerY,
      sceneScale * 2.75
    );
    backgroundGlow.addColorStop(0, `rgba(255,116,34,${0.045 + charge * 0.05})`);
    backgroundGlow.addColorStop(0.38, "rgba(13,17,15,0.17)");
    backgroundGlow.addColorStop(1, "rgba(13,17,15,0)");
    context.fillStyle = backgroundGlow;
    context.fillRect(0, 0, width, height);
    const projected = [];
    const projectedByIndex = Array(particles.length).fill(null);
    for (const particle of particles) {
      if (!reducedMotion) {
        const recovery = 48e-4 + charge * 15e-4;
        particle.velocityX += -particle.offsetX * recovery;
        particle.velocityY += -particle.offsetY * recovery;
        particle.velocityZ += -particle.offsetZ * recovery;
        particle.velocityX += Math.sin(time * particle.drift + particle.phase) * 55e-5;
        particle.velocityY += Math.cos(time * particle.drift * 0.78 + particle.phase) * 55e-5;
        particle.velocityX *= 0.956;
        particle.velocityY *= 0.956;
        particle.velocityZ *= 0.956;
        particle.offsetX += particle.velocityX;
        particle.offsetY += particle.velocityY;
        particle.offsetZ += particle.velocityZ;
        particle.angle += particle.spin + particle.velocityX * 9e-3;
      }
      const wave = Math.sin(time * (0.82 + charge * 1.4) + particle.phase + particle.ax * 1.7) * (particle.sculpture ? 0.042 + charge * 0.035 : 0.075);
      const shockWave = shock * Math.sin(particle.ax * 4.2 - time * 5.5 + particle.phase) * 0.08;
      const baseX = particle.ax + (particle.bx - particle.ax) * morph;
      const baseY = particle.ay + (particle.by - particle.ay) * morph;
      const baseZ = particle.az + (particle.bz - particle.az) * morph;
      const x = baseX + particle.offsetX + shockWave * baseX;
      const y = baseY + particle.offsetY + wave + shockWave * baseY;
      const z = baseZ + particle.offsetZ + Math.cos(time * 0.63 + particle.phase) * 0.025 + shockWave * baseZ;
      const xY = x * Math.cos(rotationY) + z * Math.sin(rotationY);
      const zY = -x * Math.sin(rotationY) + z * Math.cos(rotationY);
      const yX = y * Math.cos(rotationX) - zY * Math.sin(rotationX);
      const zX = y * Math.sin(rotationX) + zY * Math.cos(rotationX);
      const perspective = 3.85 / (4.7 - zX);
      const screenX = centerX + xY * sceneScale * perspective;
      const screenY = centerY + yX * sceneScale * perspective;
      const projectedScale = perspective * (0.5 + particle.depth * 0.76) * (1 + charge * 0.08);
      const cursorDx = screenX - pointer.targetX;
      const cursorDy = screenY - pointer.targetY;
      const cursorDistance = Math.hypot(cursorDx, cursorDy);
      const disruptionRadius = (compact ? 100 : 150) * (1 + charge * 0.28);
      if (!reducedMotion && cursorDistance < disruptionRadius) {
        const safe = Math.max(cursorDistance, 1);
        const falloff = Math.pow(1 - cursorDistance / disruptionRadius, 2);
        const direction = pressed ? -1 : 1;
        const kick = falloff * (pressed ? 0.012 : 0.027) * (0.65 + particle.depth);
        const normalX = cursorDx / safe;
        const normalY = cursorDy / safe;
        particle.velocityX += normalX * kick * direction - normalY * kick * charge * 0.72 + pointer.velocityX * 3e-4 * falloff;
        particle.velocityY += normalY * kick * direction + normalX * kick * charge * 0.72 + pointer.velocityY * 3e-4 * falloff;
        particle.velocityZ += falloff * (pressed ? 0.018 : 9e-3);
      }
      const lightDistance = distanceToSegment(
        screenX,
        screenY,
        lightStartX,
        lightStartY,
        lightEndX,
        lightEndY
      );
      const lightAmount = Math.max(0, 1 - lightDistance / lightRadius);
      const item = {
        particle,
        x: screenX,
        y: screenY,
        z: zX,
        scale: projectedScale,
        illuminated: lightAmount > 0,
        lightAmount
      };
      projected.push(item);
      projectedByIndex[particle.index] = item;
    }
    context.save();
    context.lineWidth = 0.55;
    context.strokeStyle = `rgba(220,225,217,${0.045 + charge * 0.035})`;
    context.beginPath();
    for (let index = 0; index < sculptureCount; index += 1) {
      const current = projectedByIndex[index];
      if (!current) continue;
      const particle = current.particle;
      if (particle.column < columns - 1 && particle.row % 2 === 0) {
        const next = projectedByIndex[index + 1];
        if (next && Math.hypot(next.x - current.x, next.y - current.y) < 42) {
          context.moveTo(current.x, current.y);
          context.lineTo(next.x, next.y);
        }
      }
      if (particle.row < rows - 1 && particle.column % 5 === 0) {
        const next = projectedByIndex[index + columns];
        if (next && Math.hypot(next.x - current.x, next.y - current.y) < 44) {
          context.moveTo(current.x, current.y);
          context.lineTo(next.x, next.y);
        }
      }
    }
    context.stroke();
    context.restore();
    projected.sort((a, b) => a.z - b.z);
    for (const item of projected) drawParticle(item, false);
    const wideLight = context.createLinearGradient(lightStartX, lightStartY, lightEndX, lightEndY);
    wideLight.addColorStop(0, "rgba(255,111,26,0)");
    wideLight.addColorStop(0.24, `rgba(255,104,18,${0.15 + charge * 0.07})`);
    wideLight.addColorStop(0.58, `rgba(255,144,75,${0.21 + charge * 0.08})`);
    wideLight.addColorStop(0.85, "rgba(255,190,132,0.08)");
    wideLight.addColorStop(1, "rgba(255,111,26,0)");
    context.save();
    context.globalCompositeOperation = "screen";
    context.filter = `blur(${compact ? 46 : 76}px)`;
    context.lineCap = "butt";
    context.lineWidth = lightRadius * 2.15;
    context.strokeStyle = wideLight;
    context.beginPath();
    context.moveTo(lightStartX, lightStartY);
    context.lineTo(lightEndX, lightEndY);
    context.stroke();
    context.restore();
    context.save();
    context.globalCompositeOperation = "screen";
    context.filter = `blur(${compact ? 15 : 25}px)`;
    context.lineCap = "butt";
    context.lineWidth = lightRadius * 0.54;
    context.strokeStyle = `rgba(255,193,137,${0.26 + charge * 0.16})`;
    context.beginPath();
    context.moveTo(lightStartX, lightStartY);
    context.lineTo(lightEndX, lightEndY);
    context.stroke();
    context.restore();
    context.save();
    context.globalCompositeOperation = "screen";
    context.filter = "blur(7px)";
    context.lineCap = "butt";
    context.lineWidth = lightRadius * 0.09;
    context.strokeStyle = `rgba(255,235,211,${0.16 + charge * 0.18})`;
    context.beginPath();
    context.moveTo(lightStartX, lightStartY);
    context.lineTo(lightEndX, lightEndY);
    context.stroke();
    context.restore();
    for (const item of projected) {
      if (item.illuminated) drawParticle(item, true);
    }
    context.save();
    context.globalCompositeOperation = "soft-light";
    context.globalAlpha = 0.32;
    context.imageSmoothingEnabled = false;
    if (grainTexture) context.drawImage(grainTexture, 0, 0, width, height);
    context.restore();
    if (!reducedMotion) animationFrame = requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", updatePointer);
  window.addEventListener("pointerdown", pointerDown);
  window.addEventListener("pointerup", pointerUp);
  window.addEventListener("pointercancel", pointerUp);
  draw();
  return () => {
    cancelAnimationFrame(animationFrame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", updatePointer);
    window.removeEventListener("pointerdown", pointerDown);
    window.removeEventListener("pointerup", pointerUp);
    window.removeEventListener("pointercancel", pointerUp);
  };
})();
