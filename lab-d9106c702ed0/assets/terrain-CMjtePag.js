import{t as e}from"./three.module-BDDKuk9k.js";import{Ar as t,Nt as n,Qi as r,Xi as i,Zi as a,ct as o,ei as s,fn as c,i as l,jr as u,n as d,ni as f,r as p,st as m,t as h,wn as g}from"./index-B7g6dBp_.js";var _=l.filter(e=>e>=0),v=`
  varying vec3 world;
  varying float v,relative;
  uniform bool grid,contours,axes,interior,reveal,sideView;
  uniform sampler2D farWall;
  uniform vec2 patchOrigin,gridOffset;
  uniform vec4 planeX,planeY;
  uniform float factor,gridStep,depthRange;
  float band(float t,float width){
    float d=abs(fract(t+.5)-.5)/max(fwidth(t),.000001);
    return 1.-smoothstep(width*.4,width+.5,d);
  }
  void main(){
    vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
    if(normal.z<0.)normal=-normal;
    float light=.68+.32*dot(normal,normalize(vec3(-.5,.4,.85)));
    float h=clamp(abs(relative),0.,1.);
    vec3 base=vec3(.065,.11,.155);
    vec3 accent=relative>0.?vec3(.94,.32,.235):vec3(.1,.43,.98);
    vec3 color=mix(base,accent,pow(h,.68)*.94)*light;
    // Reconstruct xy at the pixel centre. Interpolating both coordinates on
    // subpixel triangles can break a continuous axis into alternating dots.
    vec4 pixel=vec4(gl_FragCoord.xy,world.z,1.);
    vec2 units=(sideView?world.xy:vec2(dot(planeX,pixel),dot(planeY,pixel)))/gridStep;
    if(grid){
      vec2 xy=units+gridOffset;
      color+=vec3(.046,.072,.085)*max(band(xy.x*5.,.38),band(xy.y*5.,.38));
      color+=vec3(.065,.09,.12)*max(band(xy.x,.48),band(xy.y,.48));
    }
    if(axes){
      vec2 d=abs(units+patchOrigin/gridStep)/max(fwidth(units),vec2(.00001));
      float axis=min(d.x,d.y);
      color+=vec3(.24,.26,.27)*(1.-smoothstep(.2,1.,axis));
    }
    float a=abs(v);
    float dv=fwidth(v);
    if(contours && factor!=0. && dv>0.000001){
      float target=0.;
      ${_.slice(1).map((e,t)=>`if(a>`+((e+_[t])/2).toFixed(1)+`) target=`+e.toFixed(1)+`;`).join(`
`)}
      float iso=1.-smoothstep(.29,1.23,abs(a-target)/dv);
      vec3 ink=abs(v)<1. ? vec3(1.) : vec3(.72,.94,1.);
      color=mix(color,ink,iso*.88);
    }
    // On a camera ray the furthest surface is also the lowest. The alpha
    // channel stores its depth below zero, with extra precision near zero.
    if(interior) {
      gl_FragColor=vec4(color,sqrt(max(0.,-relative)/depthRange));
      return;
    }
    if(reveal) {
      vec4 wall=texelFetch(farWall,ivec2(gl_FragCoord.xy),0);
      float well=wall.a*wall.a*depthRange;
      float peak=max(relative,0.);
      // A shallow positive slope can overlap a deep well. Blend by their
      // strengths so that a tall foreground mountain keeps its shape.
      float weight=well*well/max(1.e-9,well*well+peak*peak);
      color=mix(color,wall.rgb,${h.toFixed(2)}*weight);
    }
    gl_FragColor=vec4(color,1.);
  }`;function y(e,t,n,o){for(let s of e){if(!s.nC)continue;let c=a(s,{x:t,y:n});if(c>=.25||c===0||.25-c>Math.SQRT2*o)continue;let l={x:s.x+(t-s.x)*i/c,y:s.y+(n-s.y)*i/c};return{...l,V:r(e,l).V}}}function b(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=n.createImageData(256,256),i=Math.hypot(-.45,.6,.8),a=Math.sqrt(2+.8/i*2);for(let t=0;t<256;t++){let n=1-(2*t+1)/256;for(let o=0;o<256;o++){let s=(2*o+1)/256-1,c=Math.sqrt(Math.max(0,1-s*s-n*n)),l=(-.45*s+.6*n+.8*c)/i,u=255*(.47+.6*Math.max(0,l)),d=255*(.64*Math.max(0,(l+c)/a)**48+.28*(1-c)**3),f=4*(t*256+o);r.data[f]=(e?1:.16)*u+d,r.data[f+1]=(e?.24:.52)*u+d,r.data[f+2]=(e?.21:1)*u+d,r.data[f+3]=255}}return n.putImageData(r,0,0),t}var x=class{overlay;farWall;gl=null;scene=new t;shells={red:b(!0),blue:b(!1)};camera=new g;material=new u({vertexShader:`
  attribute float potential;
  uniform float factor,gain,blend,span;
  uniform bool compressed,interior;
  varying vec3 world;
  varying float v,relative;
  void main(){
    v=potential;
    float a=v*factor;
    relative=compressed?asinh(a*0.5)/asinh(span*0.5):a/span;
    world=vec3(position.xy,blend*gain*relative*2.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
    if(interior)gl_Position.z=-gl_Position.z;
  }`,fragmentShader:v,side:2,uniforms:{factor:{value:1},gain:{value:1},span:{value:40},depthRange:{value:1},blend:{value:1},compressed:{value:!1},interior:{value:!1},reveal:{value:!1},farWall:{value:null},grid:{value:!0},gridStep:{value:1},gridOffset:{value:new s},sideView:{value:!1},planeX:{value:new f},planeY:{value:new f},contours:{value:!0},axes:{value:!0},patchOrigin:{value:new s}}});mesh;map;constructor(){let t=document.createElement(`canvas`),n=t.getContext(`webgl2`,{antialias:!0,alpha:!0});n&&(this.gl=new e({canvas:t,context:n,alpha:!0,antialias:!0}),this.gl.autoClear=!1)}draw(e,t,r,i){let{gl:a,camera:s,material:l}=this,u=t.s*Math.max(r.region.width,r.region.height);if(!a||a.getContext().isContextLost()||u*i*2**-23>=1){if(t.wellInterior){let n=this.overlay??=document.createElement(`canvas`);n.width!==e.canvas.width&&(n.width=e.canvas.width),n.height!==e.canvas.height&&(n.height=e.canvas.height);let i=n.getContext(`2d`);i.setTransform(n.width/t.w,0,0,n.height/t.h,0,0),i.clearRect(0,0,t.w,t.h),w(e,t,r,t.lab.terrain,i),e.save(),e.globalAlpha=h,e.drawImage(n,0,0,t.w,t.h),e.restore()}else w(e,t,r,t.lab.terrain);return!1}r!==this.map&&(this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose()),this.mesh=new c(function(e,t){let{nx:n,ny:r,voltage:i,xs:a,ys:s,region:c}=e,l=new Float32Array(n*r*3),u=[],d=i.slice();for(let e=0;e<r;e++)for(let r=0;r<n;r++){let o=e*n+r;if(l[3*o]=a[r]-c.left,l[3*o+1]=s[e]-c.bottom,!Number.isFinite(i[o])){let n=Math.max(a[r]-a[Math.max(r-1,0)],s[e]-s[Math.max(e-1,0)]),i=y(t,a[r],s[e],n);i&&(l[3*o]=i.x-c.left,l[3*o+1]=i.y-c.bottom,d[o]=i.V)}if(!r||!e)continue;let f=o-n-1,p=o-n,m=o-1;Number.isFinite(d[f]+d[p]+d[m])&&u.push(f,p,m),Number.isFinite(d[p]+d[m]+d[o])&&u.push(p,o,m)}let f=new o;return f.setAttribute(`position`,new m(l,3)),f.setAttribute(`potential`,new m(d,1)),f.setIndex(u),f}(r,t.lab.sources),l),this.mesh.position.set(r.region.left,r.region.bottom,0),l.uniforms.patchOrigin.value.set(r.region.left,r.region.bottom),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.map=r);let d=Math.round(t.w*i),f=Math.round(t.h*i);(a.domElement.width!==d||a.domElement.height!==f)&&a.setSize(d,f,!1),function(e,t,n){t.left=-n.anchor.x/n.s,t.right=(n.w-n.anchor.x)/n.s,t.top=n.anchor.y/n.s,t.bottom=(n.anchor.y-n.h)/n.s;let r=n.side?Math.max(6,n.w/n.s)*2+2:(t.top+n.maxHeight)/Math.abs(n.up)+2;t.position.z=r,t.far=2*r,t.updateProjectionMatrix(),t.updateMatrixWorld(),e.rotation.set(-n.tilt,0,n.yaw,`XYZ`),e.position.set(-n.center.x,-n.center.y,0).applyEuler(e.rotation)}(this.scene,s,t);let p=l.uniforms;p.factor.value=t.factor,p.gain.value=t.lab.terrain.gain,p.depthRange.value=t.blend?Math.max(1,t.maxHeight/(2*t.blend*t.lab.terrain.gain)):1,p.compressed.value=t.lab.terrain.compressed,p.blend.value=t.blend,p.grid.value=t.lab.layers.grid,p.gridStep.value=t.majorStep;let g=t.w/(d*t.s);p.sideView.value=t.side;let _=t.side?0:t.h/(f*t.s*t.up),v=t.side?0:-t.depth/t.up,b=t.invert({x:0,y:t.h});return p.planeX.value.set(t.cos*g,t.sin*_,t.sin*v,b.x-r.region.left),p.planeY.value.set(-t.sin*g,t.cos*_,t.cos*v,b.y-r.region.bottom),p.gridOffset.value.set(r.region.left%t.majorStep/t.majorStep,r.region.bottom%t.majorStep/t.majorStep),p.axes.value=t.lab.layers.axes,p.contours.value=t.lab.contours3d,p.reveal.value=t.wellInterior,p.farWall.value=null,t.wellInterior&&(this.farWall&&this.farWall.image.width===d&&this.farWall.image.height===f||(this.farWall?.dispose(),this.farWall=new n(d,f)),p.interior.value=!0,a.clear(),a.render(this.scene,s),a.copyFramebufferToTexture(this.farWall),p.farWall.value=this.farWall),p.interior.value=!1,a.clear(),a.render(this.scene,s),e.drawImage(a.domElement,0,0,t.w,t.h),!0}dispose(){this.farWall?.dispose(),this.mesh?.geometry.dispose(),this.material.dispose(),this.gl?.dispose()}};function S(e,t,n,r){let i=[],a=e[e.length-1];for(let o of e){let e=(o[t]-n)*r>=0;if((a[t]-n)*r>=0!==e){let e=(n-a[t])/(o[t]-a[t]);i.push({x:t===`x`?n:a.x+e*(o.x-a.x),y:t===`y`?n:a.y+e*(o.y-a.y),wx:a.wx+e*(o.wx-a.wx),wy:a.wy+e*(o.wy-a.wy)})}e&&i.push(o),a=o}return i}function C(e,t,n,r){let i=1/0,a=-1/0;for(let e of n)i=Math.min(i,e[r]),a=Math.max(a,e[r]);let o=(t,i)=>{let a=n[n.length-1];e.beginPath();for(let i of n){if(a[r]<t!=i[r]<t){let n=(t-a[r])/(i[r]-a[r]);e.lineTo(a.x+n*(i.x-a.x),a.y+n*(i.y-a.y))}a=i}e.strokeStyle=i,e.stroke()};if(t.lab.layers.axes&&i<0&&a>=0&&o(0,`#b4c6deaa`),!t.lab.layers.grid)return;let s=Math.floor(i/t.minorStep)+1,c=Math.floor(a/t.minorStep)-s+1;if(!(c>t.w+t.h))for(let e=0;e<c;e++){let n=s+e;(n||!t.lab.layers.axes)&&o(n*t.minorStep,n%5?`#9cc2ef26`:`#9cc2ef59`)}}function w(e,t,n,r,i){let{nx:a,ny:o,voltage:s,xs:c,ys:l}=n,u=Math.max(1,Math.ceil(Math.max(a,o)/96)),f=new Map,m=[],h=e=>Array.from({length:Math.ceil((e-1)/u)+1},(t,n)=>Math.min(n*u,e-1)),g=h(a);for(let e of h(o))for(let n of g){let i=e*a+n,o=c[n],d=l[e],h=n%u||u,g=e%u||u,_=Number.isFinite(s[i])?void 0:y(t.lab.sources,o,d,Math.max(o-c[Math.max(0,n-h)],d-l[Math.max(0,e-g)])),v=p((_?.V??s[i])*t.factor,r);if(!Number.isFinite(v))continue;let b=_?.x??o,x=_?.y??d;f.set(i,{...t.project(b,x,v*t.blend),wx:b,wy:x});let S=[i,i-h,i-h-a*g,i-a*g];n&&e&&S.every(e=>f.has(e))&&m.push({depth:-o*t.sin-d*t.cos,ids:S,h:v})}m.sort((e,t)=>e.depth-t.depth);let _=i&&d(t),v=(e,n)=>{if(e===i&&n.h>=0)return;let a=n.ids.map(e=>f.get(e));if(a.some(e=>e.x<0)&&(a=S(a,`x`,0,1)),a.some(e=>e.x>t.w)&&(a=S(a,`x`,t.w,-1)),a.some(e=>e.y<0)&&(a=S(a,`y`,0,1)),a.some(e=>e.y>t.h)&&(a=S(a,`y`,t.h,-1)),a.length<3)return;if(_&&e===i){let r={x:a[0].wx,y:a[0].wy};e.globalAlpha=_(r,n.h*t.blend)}e.beginPath();for(let t of a)e.lineTo(t.x,t.y);e.closePath();let o=Math.min(2,Math.abs(n.h)/r.gain),s=Math.min(1,o*2);e.fillStyle=`hsl(`+(n.h>0?10:210)+` `+58*s+`% `+(12+o*19)+`%)`,e.fill(),e.strokeStyle=e.fillStyle,e.stroke(),C(e,t,a,`wx`),C(e,t,a,`wy`)};e.lineWidth=1;for(let t of m)v(e,t);if(i){i.lineWidth=1;for(let e=m.length-1;e>=0;e--)v(i,m[e]);i.globalAlpha=1}}export{x as Surface};