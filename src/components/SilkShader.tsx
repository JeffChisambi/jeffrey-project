import React, { useEffect, useRef } from 'react';

interface SilkShaderProps {
  intensity?: number;
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Domain-warped monochrome liquid-silk / smoke ribbon shader tuned to Portfolite's hero aesthetic
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform float u_intensity;

  // Smooth value noise
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 1.92 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    float t = u_time * 0.14;

    // Two-stage domain warping for flowing liquid silk folds
    vec2 q = vec2(
      fbm(p * 1.35 + vec2(t * 0.6, -t * 0.35)),
      fbm(p * 1.35 + vec2(5.2 - t * 0.4, 1.3 + t * 0.45))
    );

    vec2 r = vec2(
      fbm(p * 1.55 + 2.4 * q + vec2(1.7 + t * 0.3, 9.2 - t * 0.2)),
      fbm(p * 1.55 + 2.4 * q + vec2(8.3 - t * 0.25, 2.8 + t * 0.35))
    );

    float f = fbm(p * 1.45 + 2.35 * r);

    // Sculptural silk ribbon ridge (bright edge contour + soft velvet volume)
    float ridge1 = 1.0 - abs(f * 2.0 - 1.0);
    ridge1 = pow(clamp(ridge1, 0.0, 1.0), 3.6);

    float f2 = fbm(p * 1.85 + 1.9 * q - vec2(t * 0.28, -t * 0.14));
    float ridge2 = 1.0 - abs(f2 * 2.0 - 1.0);
    ridge2 = pow(clamp(ridge2, 0.0, 1.0), 4.8);

    // Composition mask matching Portfolite's signature billowing silk sweep:
    // Dramatic bright wave on mid-left, sweeping contour across lower-center, misty swell on lower-right
    float leftWave = exp(-pow((uv.x - 0.10) * 2.2, 2.0) - pow((uv.y - 0.44) * 2.3, 2.0));
    float ribbonCurve = 0.27 + 0.11 * sin(uv.x * 4.6 - 0.9 + t * 0.8) + 0.04 * cos(uv.x * 8.0 - t);
    float centerRibbon = exp(-pow((uv.y - ribbonCurve) * 4.2, 2.0));
    float rightMist = exp(-pow((uv.x - 0.89) * 1.95, 2.0) - pow((uv.y - 0.30) * 2.2, 2.0));

    float spatialMask = clamp(leftWave * 1.28 + centerRibbon * 0.82 + rightMist * 1.05, 0.0, 1.45);

    // Keep upper area dark for crisp navbar & hero headline contrast
    float topFade = smoothstep(0.92, 0.46, uv.y);
    float bottomFade = smoothstep(0.0, 0.18, uv.y);

    float silkBody = smoothstep(0.36, 0.88, f) * 0.38;
    float silkCrest = (ridge1 * 0.82 + ridge2 * 0.52) * (0.55 + 0.45 * length(q));

    float lum = (silkBody + silkCrest) * spatialMask * topFade * bottomFade * u_intensity;

    // Luminous white-silver specular edge highlight along the silk fold
    float specular = pow(clamp(ridge1 * spatialMask, 0.0, 1.0), 4.5) * 0.58 * topFade * u_intensity;
    lum = clamp(lum + specular, 0.0, 0.94);

    // Pure monochrome silver-white on #000000
    vec3 color = vec3(lum * 0.98, lum * 0.99, lum * 1.0);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export const SilkShader: React.FC<SilkShaderProps> = ({
  intensity = 1.0,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let rafId = 0;
    let disposed = false;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'default',
    });

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (gl) {
        gl.viewport(0, 0, w, h);
      }
    };

    if (gl) {
      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

      if (vs && fs) {
        const program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);

          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.useProgram(program);

            const buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
              gl.STATIC_DRAW
            );

            const posLoc = gl.getAttribLocation(program, 'a_position');
            gl.enableVertexAttribArray(posLoc);
            gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

            const timeLoc = gl.getUniformLocation(program, 'u_time');
            const resLoc = gl.getUniformLocation(program, 'u_resolution');
            const intLoc = gl.getUniformLocation(program, 'u_intensity');

            resize();
            window.addEventListener('resize', resize);

            const start = performance.now();
            const render = (now: number) => {
              if (disposed) return;
              const elapsed = (now - start) * 0.001;
              gl.uniform1f(timeLoc, elapsed);
              gl.uniform2f(resLoc, canvas.width, canvas.height);
              gl.uniform1f(intLoc, intensity);
              gl.drawArrays(gl.TRIANGLES, 0, 6);
              rafId = requestAnimationFrame(render);
            };
            rafId = requestAnimationFrame(render);

            return () => {
              disposed = true;
              cancelAnimationFrame(rafId);
              window.removeEventListener('resize', resize);
              gl.deleteBuffer(buffer);
              gl.deleteProgram(program);
              gl.deleteShader(vs);
              gl.deleteShader(fs);
            };
          }
        }
      }
    }

    // Graceful Canvas 2D liquid-silk fallback if WebGL is disabled
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    resize();
    window.addEventListener('resize', resize);
    const start = performance.now();

    const render2D = (now: number) => {
      if (disposed) return;
      const t = (now - start) * 0.0005;
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);

      const blobs = [
        { x: w * (0.14 + 0.05 * Math.sin(t)), y: h * (0.56 + 0.04 * Math.cos(t * 1.1)), r: w * 0.36, a: 0.32 * intensity },
        { x: w * (0.48 + 0.07 * Math.cos(t * 0.8)), y: h * (0.72 + 0.05 * Math.sin(t * 0.9)), r: w * 0.32, a: 0.22 * intensity },
        { x: w * (0.86 + 0.04 * Math.sin(t * 1.2)), y: h * (0.64 + 0.05 * Math.cos(t * 0.7)), r: w * 0.38, a: 0.3 * intensity },
      ];

      blobs.forEach((b) => {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, `rgba(225, 225, 228, ${b.a})`);
        g.addColorStop(0.45, `rgba(110, 110, 114, ${b.a * 0.45})`);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });

      rafId = requestAnimationFrame(render2D);
    };
    rafId = requestAnimationFrame(render2D);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
      }}
    />
  );
};
