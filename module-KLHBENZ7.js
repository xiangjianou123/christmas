import{b as k}from"./module-3O7ROZOL.js";import{C as K,H as N,N as Q,b as O,c as L,d as j,h as H,k as X,p as F,q as Y,r as Z,s as B,t as E,v as J}from"./module-PN3YNYZP.js";import"./module-R45ALDD6.js";function se(R){let z=19283,e=()=>(z=z*16807%2147483647)/2147483647,w=new Y,l=[],r=[],C=[],T=Math.PI*2;for(let P=0;P<R;P++){let v=e(),p=e(),m=e(),M=e(),c=P%20,d=Math.floor(Math.sqrt(v)*32),x=(d+.3)/32,_=Math.floor(p*(9+d*.52)),u=d*2.39996+_*T/Math.floor(9+d*.52),g=Math.pow(m,.62),n=(.08+3.04*x**.86)*g*(.93+.08*Math.sin(_*23+d)),f=4.18-8.35*x-g*x*.54+g**5*.31+(M-.5)*.25;if(u+=(M-.5)*.41+(e()-.5)*.13,c<5){let S=Math.sqrt(v);u=S*T*5.35+1.37+(p-.5)*.13,n=.03+3.18*S**.91+(e()-.5)*.13,f=4.35-8.83*S+.16*Math.sin(u*2.4)+(m-.5)*.09}l.push(n*Math.sin(u),f,n*Math.cos(u));let s=e()*T,y=e(),i=e(),t=.86+(e()-.5)*.04,a=-1.95+y*2.32,o=t*Math.sin(s),h=t*Math.cos(s);c<4?(t=.86*Math.sqrt(i),o=t*Math.sin(s),h=t*Math.cos(s),a=.37-.135*(1-t)+e()*.048):c<7?(a=.51+y*1.47,t=Math.sin(Math.PI*y**.57)*.187*Math.sqrt(i),o=t*Math.sin(s),h=t*Math.cos(s)):c===7?(o=.028*Math.sin(s),a=.18+y*.54,h=.03*Math.cos(s)):c<12&&(t=.9+i**2*3.1,o=t*Math.sin(s),h=t*Math.cos(s),a=-1.96+.04*y),C.push(o,a,h),r.push(e(),e(),e(),c)}return w.setAttribute("position",new F(l,3)),w.setAttribute("source",new F(C,3)),w.setAttribute("seed",new F(r,4)),w}var ae=`
attribute vec3 source;
attribute vec4 seed;
uniform float unfold, aspectScale, heading, exposure, clock, density, focusDist;
varying vec3 ink;
varying float softness;
const float turn=6.2831853;
mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void main(){
 float t=clock;
 // Release each whorl along a spherical wave, preserving spatial continuity on reversal.
 if(unfold>=0.){
  float u=unfold, phi=seed.x*turn, b=seed.y, c=seed.z;
  float delay=.119+.065*c+.055*abs(position.y)/4.6;
  float r=clamp((u-delay)*1.61,0.,1.);
  float sail=.73*(1.-pow(1.-r,3.))+.27*smoothstep(.38,.78,u);
  float rush=smoothstep(.38,.92,u);
  float coil=smoothstep(.0,.16,u)*(1.-sail);
  vec3 origin=position*(1.-.14*coil);
  origin.xz=spin(-heading-.34*coil)*origin.xz;
  float lat=2.*b-1., lon=phi+1.12*sail*(1.-c)+.25*rush;
  float equator=sqrt(1.-lat*lat);
  vec3 ray=vec3(cos(lon)*equator,lat,sin(lon)*equator);
  vec3 pos=origin*(1.-.76*sail)+ray*(2.4+5.8*pow(c,.58))*sail;
  pos.z+=rush*(1.4+4.8*c);
  pos.x*=1.+aspectScale*.38*sail;
  pos.y-=1.42*r*r;
  vec4 eye=modelViewMatrix*vec4(pos,1.);
  float z=max(.1,-eye.z);
  softness=smoothstep(2.6,9.,abs(z-focusDist));
  vec3 color=mix(vec3(.025,.78,.32),vec3(.43,1.,.76),b*b);
  if(seed.w<6.||seed.w>14.)color=mix(vec3(1.,.36,.045),vec3(1.,.81,.35),c);
  if(seed.w==12.)color=vec3(1.,.032,.018);
  float pulse=1.-smoothstep(.18,.58,u);
  color=mix(color,vec3(1.,.64,.22),.38*pulse);
  float light=smoothstep(.0,.14,u)*(1.-smoothstep(.5,.97,u));
  float twinkle=.6+.4*sin(phi*11.+u*(14.+31.*b));
  ink=exposure*color*light*twinkle*(.75+.16*pulse)/(1.+softness*2.);
  gl_Position=projectionMatrix*eye;
  float width=1.18+2.2*pow(c,6.)+step(18.5,seed.w)*2.1;
  gl_PointSize=clamp(density*width*(1.+softness*1.72)*focusDist/z,1.,34.);
  return;
 }
 float a=seed.x*turn,b=seed.y,c=seed.z,kind=seed.w;
 float flame=step(3.5,kind)*(1.-step(6.5,kind));
 float y=clamp((4.4-position.y)/9.,0.,1.);
 float release=smoothstep(.77,1.58,t-c*.29);
 float gather=smoothstep(1.09,2.59,t-b*.23);
 float settle=smoothstep(1.82,2.6,t-y*1.69-c*.19);
 float wake=smoothstep(.0,.68,t-.17*b);
 vec3 P=source;
 P.x+=flame*(.14*sin(t*5.+source.y*2.1)+.12*cos(t*3.))*pow(max(0.,source.y*.53),2.);
 P.y+=flame*.12*sin(4.*t+source.y*3.);
 float radius=(1.2+pow(c,.68)*8.2);
 float strand=mod(kind,3.)*turn/3.+c*4.8+(b-.5)*.26;
 float helix=mix(a,strand,smoothstep(1.28,2.21,t)*step(kind,15.5))+1.4*t+gather*3.6;
 vec3 outer=vec3(cos(helix)*radius,(b-.5)*9.+sin(a*3.+t)*.9,sin(helix)*radius);
 vec3 vortex=vec3(cos(helix)*(.16+2.7*c),2.53+(b-.5)*.75+1.15*sin(helix+t*2.1)+1.9*(c-.55),sin(helix)*(.16+2.7*c));
 float stray=step(15.5,kind);
 vec3 moving=mix(P,outer,release);
 moving=mix(moving,outer,stray*(1.-release));
 moving=mix(moving,vortex,gather);
 vec3 target=position;
 target.xz=spin((1.-settle)*(3.6+y*4.))*target.xz;
 target.y+=(1.-settle)*(.74+.72*c);
 P=mix(moving,target,settle);
 P.xz=spin(.72*sin(settle*3.14159))*P.xz;
 float burst=max(0.,t-4.32-b*.095);
 float flash=step(16.5,kind)*smoothstep(0.,.16,burst);
 vec3 axis=normalize(vec3(cos(a),b*2.-1.,sin(a)));
 float speed=(1.-exp(-burst*2.45))*(1.+5.9*c);
 vec3 rocket=vec3(0.,4.46,0.)+axis*speed-vec3(0.,burst*burst*2.6,0.);
 P=mix(P,rocket,flash);
 float glint=.69+.31*sin(a*36.+clock*(1.9+3.*b));
 vec3 pale=vec3(1.,.78,.43),gold=vec3(1.,.47,.105),ice=vec3(.39,.83,1.);
 vec3 dust=mix(gold,vec3(1.,.96,.79),b);
 vec3 needle=mix(vec3(.045,.44,.31),ice,b*b);
 if(kind<4.5)needle=mix(pale,gold,c);
 if(kind==12.)needle=vec3(1.,.08,.025);
 if(kind==13.)needle=pale;
 vec3 tone=mix(dust,needle,settle);
 tone=mix(tone,pale,flash);
 float alpha=mix(.15+.27*b,1.,flame);
 if(kind>7.5&&kind<11.5)alpha*=.33;
 if(stray>.5)alpha=.13;
 alpha=mix(alpha,.26+.44*c,release);
 alpha=mix(alpha,.48+.41*c,settle);
 alpha*=1.-smoothstep(4.42+y*.29,5.38+y*.58,t);
 alpha=mix(alpha,1.-smoothstep(.19,1.43,burst),flash);
 vec4 mv=modelViewMatrix*vec4(P,1.);
 float depth=-mv.z;
 softness=smoothstep(1.5,7.,abs(depth-focusDist));
 float size=mix(.94+1.93*pow(b,4.),1.6+2.7*c,flame*(1.-release));
 size+=settle*(kind==12.||kind==13.?2.:0.);
 float defocus=1.+softness*2.65;
 ink=exposure*tone*alpha*glint*wake/(1.+softness*1.72);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(density*size*defocus*focusDist/max(1.,depth),1.,32.);
}`,oe=`
varying vec3 ink;
varying float softness;
void main(){
 vec2 p=gl_PointCoord*2.-1.;
 float r=dot(p,p);
 if(r>1.)discard;
 float k=mix(exp(-3.25*r),1.-smoothstep(.36,1.,r),softness);
 gl_FragColor=vec4(ink*k,1.);
}`,U="varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",ie=`
varying vec2 uv0;
uniform sampler2D tex;
uniform vec2 d;
void main(){
 vec3 c=texture2D(tex,uv0).rgb*.227;
 c+=(texture2D(tex,uv0+d*1.385).rgb+texture2D(tex,uv0-d*1.385).rgb)*.3162;
 c+=(texture2D(tex,uv0+d*3.231).rgb+texture2D(tex,uv0-d*3.231).rgb)*.0703;
 gl_FragColor=vec4(c,1.);
}`,re=`
varying vec2 uv0;
uniform sampler2D tex,soft,wide;
void main(){
 vec3 c=texture2D(tex,uv0).rgb;
 vec3 bloom=texture2D(soft,uv0).rgb*1.28+texture2D(wide,uv0).rgb*1.19;
 vec3 light=1.-exp(-c*2.25-bloom);
 gl_FragColor=vec4(light,max(light.r,max(light.g,light.b)));
}`;function ue(R,z){let e=new Q({canvas:R,alpha:!0,powerPreference:"low-power"}),w=new J,l=new E(40,1,.1,90),r={unfold:{value:-1},heading:{value:0},aspectScale:{value:1},exposure:{value:1},clock:{value:0},density:{value:1},focusDist:{value:15}},C=new B({vertexShader:ae,fragmentShader:oe,uniforms:r,transparent:!0,blending:O,depthTest:!1,depthWrite:!1}),T=new K(se(z?12e3:24500),C);T.frustumCulled=!1,w.add(T);let P=new N(2,2),v=()=>new X(1,1,{depthBuffer:!1}),p=v(),m=v(),M=v(),c=v(),d=v(),x=new B({vertexShader:U,fragmentShader:ie,depthTest:!1,depthWrite:!1,uniforms:{tex:{value:null},d:{value:new H}}}),_=new B({vertexShader:U,fragmentShader:re,depthTest:!1,depthWrite:!1,transparent:!0,blending:L,blendSrc:j,blendDst:j,uniforms:{tex:{value:p.texture},soft:{value:m.texture},wide:{value:c.texture}}}),u=new Z(P,x);u.frustumCulled=!1;function g(i,t,a,o){x.uniforms.tex.value=i.texture,x.uniforms.d.value.set(a/t.width,o/t.height),e.setRenderTarget(t),e.render(u,l)}let n,f,s;function y(i,t){if(n===i.w&&f===i.h&&s===t)return;n=i.w,f=i.h,s=t;let a=Math.round(n*s),o=Math.round(f*s);e.setSize(a,o,!1),p.setSize(a,o),m.setSize(a>>1,o>>1),M.setSize(a>>1,o>>1),c.setSize(a>>3,o>>3),d.setSize(a>>3,o>>3)}return{draw(i,t,a,o,h,S,q=-1,$=0,ee=1){y(i,S);let D=q<0,W=D?k(t,.32,4.51):1,A=D?10.2+6.9*k(t,.76,2.52)-2.5*k(t,2.71,4.35)+6*k(t,4.32,5.55):21-8*k(q,.14,.77),G=D?-3.38*(1-W):.72*k(q,.1,.87),I=.13+.37*Math.sin(Math.PI*W)-.055*W,V=A*Math.cos(I);l.position.set(V*Math.sin(G),A*Math.sin(I),V*Math.cos(G)),l.lookAt(0,0,0),l.fov=2*Math.atan(5*f/(h*A))*180/Math.PI,l.setViewOffset(n,f,n/2-a,f/2-o,n,f),l.updateProjectionMatrix(),r.focusDist.value=A,r.heading.value=$,r.aspectScale.value=Math.min(2,n/f),r.density.value=s*Math.min(1.48,Math.max(.9,h/540)),e.setRenderTarget(p),e.autoClear=!1,e.clear();let te=D?t>.8&&t<4.96?z?3:5:1:z?3:5;for(let b=te-1;b>=0;b--)r.exposure.value=b===0?1:.33/b,r.unfold.value=D?-1:Math.max(0,q-ee*b*.006),r.clock.value=t-b*.013,r.density.value=s*Math.min(1.55,Math.max(.88,h/530))*(b===0?1:.68-b*.066),e.render(w,l);e.autoClear=!0,u.material=x,g(p,M,.88,0),g(M,m,0,.88),g(m,d,1.13,0),g(d,c,0,1.13),e.setRenderTarget(null),e.clear(),e.autoClear=!1,u.material=_,e.render(u,l),e.autoClear=!0},release(){for(let i of[p,M,m,c,d])i.dispose();e.setSize(1,1,!1),n=0}}}export{ue as cinema};
