"use strict";

const calm = matchMedia("(prefers-reduced-motion: reduce)");
const once = (element, share, run) => {
  const watch = new IntersectionObserver((seen) => {
    if (seen.some((entry) => entry.isIntersecting)) { watch.disconnect(); run(); }
  }, { threshold: share });
  watch.observe(element);
};

// The table under the sky: one picture of 32 rows, repeated to the horizon by the graphics card.
(() => {
  const TOTAL = 1000000;
  const ground = document.getElementById("ground");
  const canvas = ground.querySelector("canvas");
  const jet = ground.querySelector(".jet img");
  const where = document.getElementById("where");
  const fly = document.getElementById("fly");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });

  const paint = () => {
    const first = ["Northwind", "Harbour", "Bluebird", "Copper", "Saffron", "Juniper", "Meridian", "Foxglove", "Granite", "Lantern", "Orchard"];
    const second = ["Cycles", "Books", "Bakery", "Optics", "Outdoor", "Records", "Ceramics", "Coffee", "Tools"];
    const cities = ["Lisbon", "Pune", "Oslo", "Austin", "Kyoto", "Lyon", "Nairobi", "Bogotá", "Leeds", "Gdańsk"];
    const states = ["paid", "shipped", "open", "shipped", "refunded", "paid", "shipped"];
    const inks = { paid: "#17653e", shipped: "#4a34a0", open: "#8a5300", refunded: "#a02f20" };
    const sheet = document.createElement("canvas");
    sheet.width = 2048;
    sheet.height = 2048;
    const pen = sheet.getContext("2d");
    pen.fillStyle = "#fff";
    pen.fillRect(0, 0, 2048, 2048);
    pen.textBaseline = "middle";
    for (let i = 0; i < 32; i++) {
      const y = i * 64;
      if (i % 2) { pen.fillStyle = "#f4f0fe"; pen.fillRect(0, y, 2048, 64); }
      pen.fillStyle = "#d9d0f0";
      pen.fillRect(0, y + 61, 2048, 3);
      const text = (value, x, color, align = "left") => {
        pen.textAlign = align;
        pen.fillStyle = color;
        pen.fillText(value, x, y + 31);
      };
      const state = states[(i * 5) % states.length];
      pen.font = '600 36px "Google Sans Flex", "Segoe UI", sans-serif';
      text(`${first[(i * 7) % first.length]} ${second[(i * 4) % second.length]}`, 40, "#26243a");
      pen.font = '500 36px "Google Sans Flex", "Segoe UI", sans-serif';
      text(cities[(i * 3) % cities.length], 620, "#26243a");
      text(state, 920, inks[state]);
      text((((i * 7919) % 90000) / 100 + 12).toFixed(2), 1390, "#26243a", "right");
      text(`2026-${String((i % 12) + 1).padStart(2, "0")}-${String(((i * 11) % 28) + 1).padStart(2, "0")}`, 1480, "#5b5770");
      text(i % 4 ? "NULL" : "gift", 1830, i % 4 ? "#a59fb8" : "#26243a");
    }
    pen.fillStyle = "#e0d8f4";
    for (const x of [590, 890, 1170, 1440, 1790, 2045]) pen.fillRect(x, 0, 3, 2048);
    return sheet;
  };

  let draw = () => {};
  const setup = () => {
    const shader = (type, source) => {
      const made = gl.createShader(type);
      gl.shaderSource(made, source);
      gl.compileShader(made);
      return made;
    };
    const program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }"));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform sampler2D sheet;
      uniform vec2 size;
      uniform float at, speed, unit;
      void main() {
        float down = max(size.y - gl_FragCoord.y, .5) / unit;      // below the horizon
        float far = 2600. / down;                                  // how many rows away
        float side = (gl_FragCoord.x - size.x * .36) / unit * far / 760.;
        vec2 uv = vec2(side / 32. + .30, (at - far) / 32.);
        vec3 c = vec3(0.);
        for (int i = 0; i < 8; i++) c += texture2D(sheet, uv + vec2(0., speed * (float(i) / 8. - .5) / 32.)).rgb;
        vec3 haze = vec3(.937, .918, 1.);
        gl_FragColor = vec4(mix(haze, c / 8., smoothstep(0., 70., down)), 1.);
      }`));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, paint());
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
    if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, gl.getParameter(sharp.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
    const place = Object.fromEntries(["size", "at", "speed", "unit"].map((name) => [name, gl.getUniformLocation(program, name)]));
    draw = (at, speed) => {
      const dense = Math.min(devicePixelRatio || 1, 2);
      const width = Math.round(canvas.clientWidth * dense);
      const height = Math.round(canvas.clientHeight * dense);
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(place.size, width, height);
      gl.uniform1f(place.at, at % 32);
      gl.uniform1f(place.speed, speed);
      // Smaller screens see the table from nearer, so that its text stays readable.
      gl.uniform1f(place.unit, dense * Math.max(.72, Math.min(1, canvas.clientWidth / 1300)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  };

  // The flight: speeds up, then lands on the last row. "at" counts the rows that pass below.
  const TIME = 5200;
  let at = 0;
  let flight = 0;
  const show = (row) => (where.textContent = `Row ${row.toLocaleString("en-US")} of 1,000,000`);
  const start = () => {
    cancelAnimationFrame(flight);
    if (calm.matches) { draw(at, 0); return show(TOTAL); }
    const begin = performance.now();
    let before = begin;
    const step = (now) => {
      const t = Math.min(Math.max((now - begin) / TIME, 0), 1);
      const pace = Math.sin(Math.PI * Math.pow(t, .7)) ** 1.5;
      const moved = pace * 62 * Math.min(now - before, 50) / 1000;
      before = now;
      at -= moved;
      draw(at, moved);
      jet.style.transform = `translate(${-pace * 14}px, ${-pace * 18}px) rotate(${-pace * 7}deg)`;
      const eased = t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      show(Math.max(1, Math.round(eased * TOTAL)));
      flight = t < 1 ? requestAnimationFrame(step) : 0;
    };
    flight = requestAnimationFrame(step);
  };

  fly.addEventListener("click", start);
  fly.hidden = calm.matches || !gl;
  if (!gl) return;
  canvas.addEventListener("webglcontextlost", () => { cancelAnimationFrame(flight); canvas.hidden = true; fly.hidden = true; });
  document.fonts.load('600 36px "Google Sans Flex"').catch(() => {}).then(() => {
    setup();
    draw(at, 0);
    new ResizeObserver(() => { if (!flight) draw(at, 0); }).observe(canvas);
    if (!location.hash && scrollY < 300) start();
  });
})();

// The race: every lane grows with the real clock until the time that was measured for it.
(() => {
  const lanes = document.getElementById("lanes");
  const clock = document.getElementById("clock");
  const again = document.getElementById("again");
  const scale = Number(lanes.dataset.scale);
  const runners = [...lanes.children].map((lane) => ({ lane, time: Number(lane.dataset.time) }));
  const longest = Math.max(...runners.map((runner) => runner.time));
  let running = 0;

  const start = () => {
    cancelAnimationFrame(running);
    if (calm.matches) return;
    lanes.classList.add("racing");
    const begin = performance.now();
    const step = (now) => {
      const passed = Math.min(Math.max((now - begin) / 1000, 0), longest);
      lanes.style.setProperty("--now", passed / scale);
      clock.textContent = passed.toFixed(2);
      for (const { lane, time } of runners) lane.classList.toggle("in", passed >= time);
      if (passed < longest) running = requestAnimationFrame(step);
      else { running = 0; lanes.classList.remove("racing"); lanes.style.removeProperty("--now"); }
    };
    running = requestAnimationFrame(step);
  };
  again.addEventListener("click", start);
  again.hidden = calm.matches;
  once(lanes, .6, start);
})();

// The tour: the scroll position chooses the picture in the window that stays in place.
(() => {
  const tour = document.querySelector(".tour");
  const stage = tour.querySelector(".stage");
  const canvas = stage.querySelector("canvas");
  const reel = stage.querySelector(".reel");
  const pen = canvas.getContext("2d");
  const narrow = matchMedia("(max-width: 900px)");
  const WIDTH = 2240;
  const HEIGHT = 1440;
  const chapters = [...tour.querySelectorAll(".chapter")].map((part) => {
    const link = Object.assign(document.createElement("a"), { href: `#${part.id}`, textContent: part.dataset.name });
    link.setAttribute("aria-label", part.dataset.name);
    reel.append(link);
    const [x, y] = part.dataset.focus.split(" ").map(Number);
    return { part, link, x, y, frames: part.dataset.frames.split(" "), alt: part.querySelector("img").alt };
  });
  const pictures = new Map();
  let wanted = "";
  let drawn = "";
  let waiting = 0;

  const draw = (name, { x, y }) => {
    const picture = pictures.get(name);
    if (!picture?.ready) return;
    const dense = Math.min(devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * dense);
    const height = Math.round(canvas.clientHeight * dense);
    const key = [name, width, height].join();
    if (key === drawn || !width || !height) return;
    drawn = key;
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
    // On a narrow screen, only the part around the focus, so that its text can be read.
    const share = narrow.matches ? Math.max(.5, Math.min(1, canvas.clientWidth / 900)) : 1;
    let w = share;
    let h = w * (WIDTH / HEIGHT) * (height / width);
    if (h > 1) { w /= h; h = 1; }
    const left = Math.min(Math.max(x - w / 2, 0), 1 - w);
    const top = Math.min(Math.max(y - h / 2, 0), 1 - h);
    const { naturalWidth: full, naturalHeight: tall } = picture.image;
    pen.imageSmoothingQuality = "high";
    pen.drawImage(picture.image, left * full, top * tall, w * full, h * tall, 0, 0, width, height);
  };
  const load = (chapter) => {
    const small = navigator.connection?.saveData || canvas.clientWidth < 560 && (devicePixelRatio || 1) < 1.5;
    for (const name of chapter.frames) {
      if (pictures.has(name)) continue;
      const picture = { image: new Image(), ready: false };
      pictures.set(name, picture);
      picture.image.src = `assets/tour/${small ? "small/" : ""}${name}.webp`;
      picture.image.decode().then(() => { picture.ready = true; if (name === wanted) update(); }, () => {});
    }
  };

  const update = () => {
    waiting = 0;
    const view = innerHeight;
    const places = chapters.map(({ part }) => part.getBoundingClientRect());
    if (places[0].top > view * 1.5 || places.at(-1).bottom < -view) return;
    // A part begins when its text has come half way up.
    const middle = view / 2;
    let now = places.findLastIndex((place) => place.top <= middle);
    now = Math.max(now, 0);
    const passed = (place) => Math.min(Math.max((middle - place.top) / place.height, 0), 1);
    chapters.forEach(({ link }, index) => {
      link.style.setProperty("--done", passed(places[index]).toFixed(3));
      if (index === now) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    const chapter = chapters[now];
    load(chapter);
    if (chapters[now + 1]) load(chapters[now + 1]);
    // The first and the last picture stay a little, while the text moves.
    const through = Math.min(Math.max((passed(places[now]) - .12) / .7, 0), .9999);
    let index = Math.floor(through * chapter.frames.length);
    wanted = chapter.frames[index];
    while (index > 0 && !pictures.get(chapter.frames[index]).ready) index--;
    canvas.setAttribute("aria-label", chapter.alt);
    draw(chapter.frames[index], chapter);
  };
  const later = () => { waiting ||= requestAnimationFrame(update); };
  const choose = () => {
    const play = !calm.matches;
    tour.classList.toggle("playing", play);
    stage.hidden = !play;
    drawn = "";
    later();
  };
  addEventListener("scroll", later, { passive: true });
  new ResizeObserver(later).observe(canvas);
  calm.addEventListener("change", choose);
  choose();
  // The tour is longer now than when the browser looked for the place in the address.
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
})();

// The visitor's own system comes first.
(() => {
  const name = navigator.userAgentData?.platform || navigator.userAgent;
  const own = /mac/i.test(name) && !navigator.maxTouchPoints ? "macos" : /linux/i.test(name) && !/android/i.test(name) ? "linux" : "windows";
  const place = document.querySelector(`[data-system="${own}"]`);
  place.parentElement.prepend(place);
  document.querySelectorAll("[data-system] .button").forEach((button) => button.classList.toggle("light", place.contains(button)));
})();

// Points the buttons at the files of the newest release. Without an answer they open its page.
(async () => {
  const endings = { windows: ".exe", macos: ".dmg", linux: ".deb" };
  try {
    const answer = await fetch("https://api.github.com/repos/mrashutoshnigam/rowjet-releases/releases/latest");
    if (!answer.ok) return;
    const release = await answer.json();
    const version = release.tag_name.replace(/^v/, "");
    document.querySelectorAll("[data-version]").forEach((place) => (place.textContent = `Version ${version}. `));
    for (const [id, ending] of Object.entries(endings)) {
      const place = document.querySelector(`[data-system="${id}"]`);
      const link = place.querySelector("[data-file]");
      const file = release.assets.find((asset) => asset.name.endsWith(ending));
      if (!file) {
        link.removeAttribute("href");
        link.classList.add("none");
        link.textContent = `Not in version ${version} yet`;
        continue;
      }
      link.href = file.browser_download_url;
      link.textContent += `, ${Math.round(file.size / 1e6)} MB`;
      if (id === "linux") place.querySelector("[data-install]").textContent = `sudo apt install ./${file.name}`;
      if (file.digest?.startsWith("sha256:")) {
        const hash = document.createElement("p");
        hash.className = "hash";
        hash.append("SHA-256 ", Object.assign(document.createElement("code"), { textContent: file.digest.slice(7) }));
        place.querySelector(".steps").append(hash);
      }
    }
  } catch {
    // Offline or refused: the links in the page still work.
  }
})();
