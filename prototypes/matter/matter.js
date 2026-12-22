(() => {
  const N = 16, F = 18, G = 9;
  const NV = 'attribute vec2 a;varying vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
  const NF = `precision highp float;varying vec2 u;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float v(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec2 a=mod(i,n)+s,b=mod(i+1.,n)+s;return mix(mix(h(a),h(vec2(b.x,a.y)),f.x),mix(h(vec2(a.x,b.y)),h(b),f.x),f.y);}
float fb(vec2 p,float n,float s){float r=0.,a=.5;for(int i=0;i<4;i++){r+=a*v(p,n,s);p*=2.;n*=2.;a*=.5;s+=9.;}return r;}
void main(){vec2 c=floor(u*40.),j=vec2(h(c+.5),h(c+7.7));
  float s=smoothstep(1.25,.2,length(u*256.-(c+.2+.6*j)*6.4))*step(.9,h(c+3.3));
  gl_FragColor=vec4(fb(u*8.,8.,1.),fb(u*8.,8.,61.),s,h(c+1.9));}`;
  const VS = `attribute vec2 a;attribute vec4 B,P,E,Q;uniform vec2 R;varying vec2 p;varying vec4 b,m,e,q;
void main(){p=a;b=B;m=P;e=E;q=Q;gl_Position=vec4(a.x/R.x*2.-1.,1.-a.y/R.y*2.,0.,1.);}`;
  const FS = `precision highp float;
uniform float D,T,Un;uniform vec4 L,Lp,O;uniform vec4 U[3];uniform sampler2D X;
varying vec2 p;varying vec4 b,m,e,q;
float sb(vec2 p,vec4 b,float r){
  vec2 h=b.zw*.5;float s=min(h.x,h.y);r=min(r,s);vec2 q=abs(p-b.xy-h)-h+r;
  if(q.x<=0.||q.y<=0.)return max(q.x,q.y)-r;
  float n=mix(2.7,2.,smoothstep(.82,1.,r/max(s,1.)));
  return pow(pow(q.x,n)+pow(q.y,n),1./n)-r;}
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
void main(){
  float d=sb(p,b,m.x);
  if(e.z>1.)d=smax(d,9.-sb(p,e,q.x),26.);
  if(q.y>.5){
    vec2 q0=L.xy+L.zw*vec2(.5,.62),w=O.xy+O.zw*vec2(.5,.45)-q0,z=p-q0;
    float h=clamp(dot(z,w)/max(dot(w,w),1.),0.,1.);float k=abs(h*2.-1.);
    float st=length(z-w*h)-Lp.w*(1.+.55*k*k*k);
    float dl=-smax(-sb(p,L,Lp.x),-st,46.);
    d=q.y>1.5?-smax(-d,-dl,52.*Lp.z+1.):smax(d,(9.-dl)-(1.-Lp.z)*40.,20.);
  }
  float a=clamp(.5-d*D,0.,1.)*m.w,g=m.z;
  vec3 tint=m.y<1.?mix(vec3(.431,.906,.847),vec3(.498,.722,.910),m.y):mix(vec3(.498,.722,.910),vec3(.929,.902,.855),m.y-1.);
  vec3 halo=tint*(g*.13*exp(-max(d,0.)*.055)*m.w*(1.-a));
  float dz=(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/170.;
  if(a<.004){gl_FragColor=vec4(max(halo+dz*step(.0008,halo.y),0.),0.);return;}
  float di=min(d,0.),y=clamp((p.y-b.y)/b.w,0.,1.);
  float f1=texture2D(X,p/941.+vec2(T,-T*.67)*.0056).r;
  float f2=texture2D(X,p/381.-vec2(T*.6,T)*.006+f1*.27).g;
  vec3 s=mix(vec3(.047,.196,.255),vec3(.030,.140,.188),y);
  if(g>.95)s=tint*(.90+.16*f2);
  else{
    float band=exp(di/34.)*(.25+1.25*f2)+exp(di/110.)*.34*f1,air=smoothstep(.34,.86,f1+(.30-y)*.22);
    s+=tint*(g*(band*.52+air*.17)+exp(di*.42)*(.10+.55*min(g,.8)));
    if(g>.75)s=mix(s,tint*(.90+.16*f2),(g-.75)*5.);
  }
  float wave=0.;
  if(Un>.5){for(int j=0;j<3;j++){vec4 r=U[j];float l=length(p-r.xy),k=l-r.z*330.;wave+=r.w*(exp(-k*k/(900.+r.z*3800.))*(.35+f2*1.5)+.5*exp(-l/60.-r.z*3.));}s+=tint*wave*.62;}
  if(g>.3||wave>.02){vec2 t=texture2D(X,p/256.).ba;s+=mix(tint,vec3(1.),.45)*(t.x*(exp(di/46.)*.55*g*(.4+.6*sin(T*1.7+t.y*40.))+wave*1.5));}
  s+=dz;
  gl_FragColor=vec4(s*a+halo,a);
}`;

  class Matter {
    constructor(cv) {
      this.cv = cv; this.t = 20; this.ok = false; this.rip = []; this.cap = 2; this.w = this.h = 1;
      this.cur = Array.from({ length: N }, () => ({ v: new Float32Array(13), s: new Float32Array(13), to: new Float32Array(13), on: false }));
      this.tongue = { x: 0, y: 0, w: 0, h: 0, r: 36, own: -1, k: 0, neck: 24 };
      this.buf = new Float32Array(N * 6 * F); this.fu = new Float32Array(12);
      const o = { alpha: false, antialias: false, depth: false, stencil: false };
      this.gl = cv.getContext('webgl', o);
      if (!this.gl) return;
      this.init();
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.ok = false; });
      cv.addEventListener('webglcontextrestored', () => { this.init(); this.size(this.w, this.h); this.draw(); });
    }
    prog(vs, fs) {
      const gl = this.gl, p = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); }
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p) || 'link');
      return p;
    }
    init() {
      const gl = this.gl;
      try {
        const S = 256, n = this.prog(NV, NF), tri = gl.createBuffer(), tex = gl.createTexture(), fb = gl.createFramebuffer();
        gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        gl.viewport(0, 0, S, S); gl.useProgram(n); gl.disable(gl.BLEND); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const na = gl.getAttribLocation(n, 'a'); gl.enableVertexAttribArray(na); gl.vertexAttribPointer(na, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disableVertexAttribArray(na);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.deleteBuffer(tri); gl.deleteProgram(n);
        const p = this.prog(VS, FS); gl.useProgram(p);
        this.vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.vb); gl.bufferData(gl.ARRAY_BUFFER, this.buf.byteLength, gl.DYNAMIC_DRAW);
        let off = 0; for (const [k, z] of [['a', 2], ['B', 4], ['P', 4], ['E', 4], ['Q', 4]]) { const l = gl.getAttribLocation(p, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, z, gl.FLOAT, false, F * 4, off * 4); off += z; }
        this.u = {}; for (const k of ['R', 'D', 'T', 'Un', 'L', 'Lp', 'O', 'U', 'X']) this.u[k] = gl.getUniformLocation(p, k);
        gl.uniform1i(this.u.X, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(.0118, .0745, .1078, 1);
        this.ok = true;
      } catch (e) { console.error(e); this.ok = false; }
    }
    size(w, h) {
      this.w = w; this.h = h; this.d = Math.min(this.cap, Math.max(1, window.devicePixelRatio || 1));
      const W = Math.round(w * this.d), H = Math.round(h * this.d); if (this.cv.width !== W) this.cv.width = W; if (this.cv.height !== H) this.cv.height = H;
      if (this.ok) { const gl = this.gl; gl.viewport(0, 0, W, H); gl.uniform2f(this.u.R, w, h); gl.uniform1f(this.u.D, this.d); }
    }
    aim(i, o) {
      const c = this.cur[i], t = c.to, e = o.eat; let k = 0, ch = false;
      const put = v => { if (Math.abs(t[k] - v) > .01) { t[k] = v; ch = true; } k++; };
      put(o.x); put(o.y); put(o.w); put(o.h); put(o.r ?? 28); put(o.tone ?? 0); put(o.glow ?? 0); put(o.o ?? 1);
      if (e) { put(e.x); put(e.y); put(e.w); put(e.h); put(e.r ?? 24); } else { put(o.x + o.w + 30); put(o.y + o.h + 30); put(2); put(2); put(1); }
      if (ch) c.on = true;
    }
    snap() { for (const c of this.cur) { c.v.set(c.to); c.s.fill(0); c.on = false; } }
    ripple(x, y, p = 1) { this.rip.unshift({ x, y, a: 0, p }); this.rip.length = Math.min(3, this.rip.length); }
    step(dt, stiff) {
      let live = false;
      for (let i = 0; i < N; i++) {
        const c = this.cur[i]; if (!c.on) continue;
        const k = (330 - i * 7) * stiff, z = 2 * Math.sqrt(k) * .84, v = c.v, s = c.s, t = c.to; let m = 0;
        for (let j = 0; j < 13; j++) {
          const g = t[j] - v[j]; s[j] += (g * k - s[j] * z) * dt; v[j] += s[j] * dt;
          const q = Math.max(Math.abs(g) * (j > 4 && j < 8 ? 60 : 1), Math.abs(s[j]) * .05); if (q > m) m = q;
        }
        if (m < .06) { v.set(t); s.fill(0); c.on = false; } else live = true;
      }
      if (this.rip.length) { for (const r of this.rip) { r.a += dt; r.p *= Math.exp(-dt * 1.9); } this.rip = this.rip.filter(r => r.p > .02); live = true; }
      this.t += dt; return live;
    }
    draw() {
      if (!this.ok) return;
      const gl = this.gl, u = this.u, f = this.buf, g = this.tongue, own = g.own; let n = 0, tx0 = 0, tx1 = 0, ty0 = 0, ty1 = 0;
      if (own >= 0) { const v = this.cur[own].v; tx0 = Math.min(g.x, v[0]) - 34; tx1 = Math.max(g.x + g.w, v[0] + v[2]) + 34; ty0 = Math.min(g.y, v[1]) - 34; ty1 = v[1] + v[3] + 34; }
      for (let i = 0; i < N; i++) {
        const v = this.cur[i].v; if (v[7] < .01 || v[2] < 1 || v[3] < 1 || v[1] > this.h + 2) continue;
        const mg = v[6] > .12 ? 56 : 2; let x0 = v[0] - mg, y0 = v[1] - mg, x1 = v[0] + v[2] + mg, y1 = v[1] + v[3] + mg, cut = 0;
        if (own === i) { cut = 2; x0 = Math.min(x0, tx0 - 24); x1 = Math.max(x1, tx1 + 24); y0 = Math.min(y0, ty0 - 24); }
        else if (own >= 0 && i < 14 && v[0] < tx1 && v[0] + v[2] > tx0 && v[1] < ty1 && v[1] + v[3] > ty0) cut = 1;
        x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(this.w, x1); y1 = Math.min(this.h, y1); if (x1 <= x0 || y1 <= y0) continue;
        for (let c = 0; c < 6; c++) {
          let o = n * F; f[o] = c === 1 || c === 2 || c === 4 ? x1 : x0; f[o + 1] = c === 2 || c === 4 || c === 5 ? y1 : y0; o += 2;
          for (let j = 0; j < 12; j++) f[o + j] = v[j]; f[o + 12] = v[12]; f[o + 13] = cut; f[o + 14] = 0; f[o + 15] = 0; n++;
        }
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, f.subarray(0, n * F));
      gl.uniform1f(u.T, this.t); gl.uniform1f(u.Un, this.rip.length);
      if (this.rip.length) { this.fu.fill(0); this.rip.forEach((r, i) => this.fu.set([r.x, r.y, r.a, r.p], i * 4)); gl.uniform4fv(u.U, this.fu); }
      if (own >= 0) { const v = this.cur[own].v; gl.uniform4f(u.L, g.x, g.y, g.w, g.h); gl.uniform4f(u.Lp, g.r, own, g.k, g.neck); gl.uniform4f(u.O, v[0], v[1], v[2], v[3]); }
      gl.drawArrays(gl.TRIANGLES, 0, n);
    }
  }
  window.Matter = Matter;
})();
