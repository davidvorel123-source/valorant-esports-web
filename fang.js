/* =========================================================
   VINFO Esports — the fang in 3D
   Every facet of vinfo-mark.svg gets real depth and is lit
   live with WebGL. No libraries. Without WebGL the flat logo
   stays on the page, so nothing breaks.
   ========================================================= */
(() => {
    const hero = document.querySelector('.hero');
    const mark = document.querySelector('.hero-mark');
    const canvas = document.getElementById('hero-canvas');
    if (!hero || !mark || !canvas) return;
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) return;

    /* ---------- geometry: points are [x, y, depth] in the logo's own 512px space ---------- */
    const DEPTH = 62;
    const OUTLINE = [[53, 0], [20.5, 17.6], [20.5, 81], [42, 154], [160, 219.6], [233, 471.6], [256, 512], [279, 471.6], [352, 219.6], [470, 154], [491.5, 81], [491.5, 17.6], [459, 0], [380.6, 0], [256, 69], [131.4, 0]];
    // Left half only, the right half is mirrored. [brightness left, brightness right, points]
    const HALF = [
        [1, 1, [[54, 16.5, 0], [121.7, 16.5, 0], [124, 38, 16], [256, 110.3, 44], [256, 147.7, 70], [36.4, 26.2, 14]]],
        [0.9, 0.9, [[121.7, 16.5, 0], [256, 90.5, 0], [256, 110.3, 44], [124, 38, 16]]],
        [0.92, 0.5, [[36.4, 26.2, 14], [256, 147.7, 70], [228, 151.3, 22], [36.4, 45.5, 0]]],
        [0.88, 0.42, [[256, 147.7, 70], [256, 245, 6], [235, 174, 0], [228, 151.3, 22]]],
        [0.55, 0.22, [[157, 112, 0], [228, 151.3, 22], [235, 174, 0], [163.3, 134.8, 0]]],
        [1, 1, [[36.4, 68.3, 0], [36.4, 79, 0], [55.8, 142.8, 0], [171.8, 207, 0], [211.6, 194, 44], [130.8, 149.6, 36], [142.8, 127, 28]]],
        [1, 1, [[171.8, 207, 0], [244.6, 460, 0], [256, 481.3, 0], [256, 363, 52], [211.6, 194, 44]]],
        [0.6, 0.7, [[142.8, 127, 28], [130.8, 149.6, 36], [148.5, 144.5, 0], [148.5, 130, 0]]],
        [0.9, 0.9, [[130.8, 149.6, 36], [211.6, 194, 44], [224, 186, 0], [148.5, 144.5, 0]]],
        [0.6, 0.9, [[211.6, 194, 44], [256, 363, 52], [256, 308, 0], [224, 186, 0]]]
    ];

    const area = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);
    // Ear clipping, enough for these small outlines
    function triangulate(points) {
        const p = area(points) < 0 ? points.slice().reverse() : points.slice();
        const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        const out = [];
        while (p.length > 3) {
            let cut = -1;
            for (let i = 0; i < p.length && cut < 0; i++) {
                const a = p[(i + p.length - 1) % p.length], b = p[i], c = p[(i + 1) % p.length];
                if (cross(a, b, c) <= 0) continue;
                const blocked = p.some(q => q !== a && q !== b && q !== c && cross(a, b, q) >= 0 && cross(b, c, q) >= 0 && cross(c, a, q) >= 0);
                if (!blocked) { out.push(a, b, c); cut = i; }
            }
            if (cut < 0) break;
            p.splice(cut, 1);
        }
        return out.concat(p.slice(0, 3));
    }

    const data = [];
    const place = ([x, y, z = 0]) => [(x - 256) / 256, (215 - y) / 256, (z + DEPTH / 2) / 256];
    const push = (tris, n, shade, body) => tris.forEach(([x, y, z = 0]) => data.push(...place([x, y, z + body * 5]), ...n, shade, body));
    // One normal per facet (Newell), so every facet stays perfectly flat
    function faceNormal(pts) {
        const n = [0, 0, 0], q = pts.map(place);
        q.forEach((a, i) => {
            const b = q[(i + 1) % q.length];
            n[0] += (a[1] - b[1]) * (a[2] + b[2]);
            n[1] += (a[2] - b[2]) * (a[0] + b[0]);
            n[2] += (a[0] - b[0]) * (a[1] + b[1]);
        });
        const l = Math.hypot(...n) * (n[2] < 0 ? -1 : 1);
        return n.map(v => v / l);
    }

    push(triangulate(OUTLINE), [0, 0, 1], 0.03, 0);
    const plateCount = data.length / 8;
    push(triangulate(OUTLINE).map(([x, y]) => [x, y, -DEPTH]), [0, 0, -1], 0.03, 0);
    OUTLINE.forEach((a, i) => {
        const b = OUTLINE[(i + 1) % OUTLINE.length];
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const n = [-(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0];
        const [a0, b0, a1, b1] = [[...a, 0], [...b, 0], [...a, -DEPTH], [...b, -DEPTH]];
        push([a0, b0, b1, a0, b1, a1], n, 0.1, 0);
    });
    HALF.forEach(([left, right, pts]) => {
        const mirrored = pts.map(([x, y, z]) => [512 - x, y, z]);
        push(triangulate(pts), faceNormal(pts), left, 1);
        push(triangulate(mirrored), faceNormal(mirrored), right, 1);
    });
    const vertexCount = data.length / 8;

    /* ---------- shaders ---------- */
    const VS = `
        attribute vec3 p; attribute vec3 n; attribute vec2 m;
        uniform mat3 rot; uniform vec4 fit; uniform vec2 shift;
        varying vec3 vN; varying vec3 vP; varying vec2 vM;
        void main() {
            vec3 w = rot * p;
            vN = rot * n; vP = w; vM = m;
            float k = 4.2 / (4.2 - w.z);
            gl_Position = vec4((w.xy + shift) * k * fit.xy + fit.zw, -w.z * 0.4, 1.0);
        }`;
    const FS = `
        precision mediump float;
        varying vec3 vN; varying vec3 vP; varying vec2 vM;
        uniform vec3 key; uniform float shadow; uniform float fade;
        const vec3 RED = vec3(1.0, 0.275, 0.333);
        void main() {
            if (shadow > 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, shadow * fade); return; }
            vec3 N = normalize(vN);
            vec3 V = normalize(vec3(0.0, 0.0, 4.2) - vP);
            vec3 R = reflect(-V, N);
            float diff = max(dot(N, normalize(key)), 0.0);
            // Studio around the logo: a tall softbox top left, a red wall on the right
            float box = smoothstep(0.62, 0.98, dot(R, normalize(key + vec3(0.0, 0.25, 0.4))));
            float strip = smoothstep(0.16, 0.0, abs(R.y - R.x * 0.5 - 0.42));
            float wall = smoothstep(0.1, 0.95, R.x * 0.9 - R.y * 0.35);
            float body = vM.y;
            vec3 c = vec3(vM.x) * (0.5 + 0.62 * diff);
            c += vec3(1.0) * (box * 0.22 + strip * 0.1) * mix(0.35, vM.x, body);
            c = mix(c, c * mix(0.55, 0.86, body) + RED * mix(0.42, 0.2, body), wall * 0.8);
            gl_FragColor = vec4(min(c, 1.0) * fade, fade);
        }`;
    const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    [['p', 3, 0], ['n', 3, 12], ['m', 2, 24]].forEach(([name, size, offset]) => {
        const loc = gl.getAttribLocation(prog, name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 32, offset);
    });
    const U = Object.fromEntries(['rot', 'fit', 'shift', 'key', 'shadow', 'fade'].map(n => [n, gl.getUniformLocation(prog, n)]));
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    /* ---------- placement: the hidden flat logo decides where the 3D one sits ---------- */
    let fit = [1, 1, 0, 0];
    function resize() {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
        const unit = mark.offsetHeight / 2;
        const cx = mark.offsetLeft;                                  // the CSS centres the mark on its left edge
        const cy = mark.offsetTop + mark.offsetHeight * (215 / 512); // pivot of the 3D model
        fit = [unit / (w / 2), unit / (h / 2), cx / (w / 2) - 1, 1 - cy / (h / 2)];
    }

    /* ---------- motion ---------- */
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0, y: 0 }, eased = { x: 0, y: 0 };
    let frame = 0, visible = true, started = 0;

    function draw(now) {
        started = started || now;
        const t = calm.matches ? 0 : (now - started) / 1000;
        const intro = calm.matches ? 1 : Math.min(1, t / 1.5);
        const settle = Math.pow(1 - intro, 4);
        const scroll = calm.matches ? 0 : Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight));
        eased.x += (pointer.x - eased.x) * 0.06;
        eased.y += (pointer.y - eased.y) * 0.06;

        const yaw = -0.2 + Math.sin(t * 0.55) * 0.13 + eased.x * 0.55 - settle * 3.4 + scroll * 1.3;
        const pitch = 0.05 + Math.sin(t * 0.4) * 0.04 + eased.y * 0.3 + scroll * 0.35;
        const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniformMatrix3fv(U.rot, false, [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy]);
        gl.uniform4fv(U.fit, fit);
        gl.uniform3f(U.key, -0.55 + eased.x * 1.3, 0.6 - eased.y * 0.8, 0.75);
        gl.uniform1f(U.fade, Math.min(1, intro * 3));

        gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.uniform1f(U.shadow, 0.24);
        gl.uniform2f(U.shift, 0.1, -0.09);
        gl.drawArrays(gl.TRIANGLES, 0, plateCount);

        gl.enable(gl.DEPTH_TEST);
        gl.uniform1f(U.shadow, 0);
        gl.uniform2f(U.shift, 0, 0);
        gl.drawArrays(gl.TRIANGLES, 0, vertexCount);
    }
    function loop(now) {
        draw(now);
        frame = visible && !document.hidden && !calm.matches ? requestAnimationFrame(loop) : 0;
    }
    const wake = () => { if (!frame && visible) frame = requestAnimationFrame(loop); };

    new ResizeObserver(() => { resize(); wake(); }).observe(canvas);
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake(); }).observe(hero);
    document.addEventListener('visibilitychange', wake);
    calm.addEventListener('change', wake);
    canvas.addEventListener('webglcontextlost', () => hero.classList.remove('has-3d'));
    if (window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('pointermove', e => {
            pointer.x = e.clientX / window.innerWidth * 2 - 1;
            pointer.y = e.clientY / window.innerHeight * 2 - 1;
        }, { passive: true });
    }
    hero.classList.add('has-3d');
    resize();
})();
