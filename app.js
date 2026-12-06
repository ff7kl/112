import * as THREE from './vendor/three.module.js';
const $=s=>document.querySelector(s), canvas=$('#scene'),entry=$('#entry'),hit=$('#handle'),title=$('#screen-title'),hint=$('#hint');
const C={ink:'#30252b',blue:'#1245ef',darkblue:'#1937ac',orange:'#f25525',gold:'#ffd34c',cream:'#fff0d0',pink:'#f9c3ac',green:'#8dc949',red:'#e83e2f',floor:'#aaa0bc'};
let renderer;try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});}catch(e){$('#error').hidden=false;throw e}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();scene.background=new THREE.Color(C.cream);const camera=new THREE.PerspectiveCamera(10,1,.06,150);const root=new THREE.Group();scene.add(root);
const mats=new Map();function material(color){if(mats.has(color))return mats.get(color);const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,512,512);let seed=25;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};for(let i=0;i<14000;i++){g.fillStyle=rnd()>.5?'#ffffff10':'#30252b0b';g.fillRect(rnd()*512,rnd()*512,1+rnd()*2,1)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;const m=new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide});mats.set(color,m);return m}
function box(w,h,d,color,x,y,z,parent=root){const geo=new THREE.BoxGeometry(w,h,d),mesh=new THREE.Mesh(geo,material(color));mesh.position.set(x,y,z);parent.add(mesh);const edge=new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:C.ink}));mesh.add(edge);return mesh}
function plane(w,h,color,x,y,z,parent=root){return box(w,h,.045,color,x,y,z,parent)}
function rod(a,b,r,color,parent=root){const delta=new THREE.Vector3().subVectors(b,a),geo=new THREE.CylinderGeometry(r,r,delta.length(),12);const m=new THREE.Mesh(geo,material(color));m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());parent.add(m);return m}
// Ink is painted into each illustration, so line grain stays attached to the object.
function art(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.lineJoin='round';g.lineCap='round';g.strokeStyle=C.ink;g.lineWidth=7;draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function shape(g,d,fill,stroke=true){g.fillStyle=fill;const p=new Path2D(d);g.fill(p);if(stroke)g.stroke(p)}
function ellipse(g,x,y,rx,ry,color,stroke=true){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=color;g.fill();if(stroke)g.stroke()}
const policeTex=art(500,700,g=>{
 shape(g,'M210 465 L300 465 L310 656 L264 658 L248 527 L238 656 L192 656 Z','#30365e');
 shape(g,'M190 645 Q217 640 239 652 L239 674 L179 674 Q174 655 190 645 M269 645 L308 643 Q333 660 322 673 L265 673 Z','#252638');
 shape(g,'M195 300 Q156 301 139 324 L86 296 L69 323 Q111 369 163 367 L185 350 Z','#ffd6b5');
 shape(g,'M83 302 Q62 280 48 282 Q32 289 50 307 Q20 297 20 309 Q21 328 67 337 L83 325 Z','#ffd6b5');
 shape(g,'M185 310 L215 294 L286 294 L321 321 L326 443 L295 464 L186 460 Z','#a8d4f4');
 shape(g,'M184 311 L160 326 L165 367 L193 365 Z','#82b5e7');
 shape(g,'M300 310 L326 325 L340 374 L308 389 L289 345 Z','#a8d4f4');
 shape(g,'M321 377 Q338 407 314 424 L259 414 L259 389 L302 393 Z','#ffd6b5');
 shape(g,'M261 389 Q233 371 224 382 Q220 390 238 397 Q210 392 209 405 Q215 424 260 418 Z','#ffd6b5');
 shape(g,'M212 299 L249 326 L231 345 L207 315 M249 326 L277 299 L295 314 L266 345 Z','#e6f2f7');
 shape(g,'M249 326 L259 344 L250 404 L239 346 Z','#273a66');
 shape(g,'M191 352 L224 352 L224 375 L191 375 Z M271 352 L298 352 L298 375 L271 375 Z','#dcebf5');
 shape(g,'M190 443 L299 443 L298 466 L188 466 Z','#30314c');shape(g,'M237 441 L259 441 L259 468 L237 468 Z','#f2ddac');
 shape(g,'M316 338 L331 345 L326 364 L313 356 Z',C.gold);shape(g,'M174 313 L199 303 L203 317 L178 325 Z','#243b68');
 ellipse(g,248,206,86,89,'#ffd9bc');ellipse(g,162,228,17,23,'#ffd9bc');ellipse(g,335,228,17,23,'#ffd9bc');
 shape(g,'M164 219 Q139 169 170 148 Q161 129 190 122 Q190 99 219 108 Q236 81 253 107 Q279 85 284 113 Q330 108 337 148 Q362 176 333 220 L317 196 Q312 177 290 163 Q297 191 274 184 Q259 167 256 150 Q245 177 219 184 L223 159 Q208 190 181 196 L178 225 Z','#59454a');
 g.lineWidth=5;shape(g,'M171 157 Q191 130 214 133 M271 120 Q302 119 319 148','#59454a');g.lineWidth=7;
 ellipse(g,218,223,7,11,C.ink,false);ellipse(g,283,223,7,11,C.ink,false);ellipse(g,192,249,16,11,'#f49699',false);ellipse(g,309,249,16,11,'#f49699',false);
 g.beginPath();g.moveTo(243,245);g.quadraticCurveTo(251,256,260,245);g.lineWidth=5;g.stroke();
});
function sprite(tex,w,h,x,y,z){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide,alphaTest:.05}));m.position.set(x,y,z);root.add(m);return m}
const police=sprite(policeTex,2.2,3.08,.32,2.03,-8.85);
const policeFrames = await Promise.all(Array.from({length:8},async (_,i)=>{
 const texture = await new THREE.TextureLoader().loadAsync('./assets/police/pose-'+(i+1)+'.png');
 texture.colorSpace = THREE.SRGBColorSpace;
 return texture;
}));
const policeFrameGeometry = new THREE.PlaneGeometry(2.34,2.34);
let policePose = 0;
function audienceTexture(i){return art(300,420,g=>{const hair=['#544044','#735044','#363b54','#5c444c'][i%4],shirt=['#a6c7ed','#f5ce54','#a4bd8e','#fff0d0'][i%4];shape(g,'M83 226 Q144 206 212 230 L234 355 L63 355 Z',shirt);ellipse(g,150,157,70,74,'#ffd7ba');ellipse(g,216,173,15,21,'#ffd7ba');shape(g,'M80 188 Q46 144 79 104 Q65 83 98 85 Q103 58 126 76 Q150 46 168 73 Q198 56 205 84 Q239 84 230 111 Q260 140 222 184 L208 177 Q197 215 150 216 Q100 211 87 181 Z',hair);if(i%3===1)shape(g,'M82 143 Q48 189 79 241 L121 220 L111 161 Z',hair);if(i%3===2){ellipse(g,210,183,16,21,'#ffd7ba');g.lineWidth=5;shape(g,'M210 156 L238 160 L238 182 L219 181',hair)}shape(g,'M58 293 Q57 270 81 268 L219 268 Q242 269 242 294 L241 411 L59 411 Z',C.red);shape(g,'M73 286 Q151 275 227 287 L226 302 Q149 291 73 301 Z','#f76142',false);g.lineWidth=4;shape(g,'M65 325 L36 326 L34 345 L64 344 M239 325 L269 326 L269 345 L240 344',C.gold);});}
// Long axis and repeated rows are kept at actual different world depths.
box(16,.14,22,C.floor,0,-.12,-5);box(16,.14,7,C.cream,0,-.02,3.8);
for(let z=-15;z<8;z+=1.3){rod(new THREE.Vector3(-8,.005,z),new THREE.Vector3(8,.005,z),.008,'#6f657d');}for(let x=-8;x<=8;x+=1.3)rod(new THREE.Vector3(x,.008,-15),new THREE.Vector3(x,.008,8),.007,'#6f657d');
box(14,7,.2,C.cream,0,3.4,-11.2);box(.2,7,12,C.cream,-6.4,3.4,-5.5);box(.2,7,12,C.cream,6.4,3.4,-5.5);box(13,.15,12,'#f6c6ae',0,6.8,-5.5);
for(let z=-10;z<1;z+=2.8){box(13,.2,.2,C.orange,0,6.5,z);for(const x of [-3.2,3.2]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.26,.26,.035,24),material('#fff6b4'));l.position.set(x,6.66,z+.8);root.add(l)}}
box(12,1.25,.12,C.orange,0,.62,-11.02);for(let x=-5.8;x<6;x+=.5)box(.015,1.12,.04,'#aa572a',x,.62,-10.94);
box(8.8,.42,3,C.orange,.2,.2,-9.6);box(8.8,.08,3,C.gold,.2,.45,-9.6);box(9,.18,.5,C.orange,.2,.08,-7.8);
const lectureScreen = [box(6.18,3.4,.15,C.ink,.25,4.1,-10.98), box(5.98,3.2,.08,C.gold,.25,4.1,-10.86), box(5.78,3.02,.07,C.blue,.25,4.1,-10.78)];
for (let row = 0; row < 3; row++) {
 for (const [seat, x] of [-2.06, -1, 1, 2.06].entries()) {
  const z = -3.35 - row * 1.2;
  sprite(audienceTexture(row * 4 + seat), 1.2, 1.68, x, .92, z);
  for (const dx of [-.39, .39]) box(.07, .55, .09, '#34354c', x + dx, .25, z + .01);
 }
}
function plant(x,z,s=1){box(.6*s,.65*s,.6*s,C.cream,x,.325*s,z);for(let j=0;j<7;j++){const a=j*2.4,yy=(1+j%3*.24)*s;rod(new THREE.Vector3(x,.6*s,z),new THREE.Vector3(x+Math.cos(a)*.5*s,yy+.4*s,z+Math.sin(a)*.22*s),.025*s,'#417632');const leaf=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),material(j%2?C.green:'#5ba93c'));leaf.scale.set(.31*s,.12*s,.09*s);leaf.rotation.z=a;leaf.position.set(x+Math.cos(a)*.45*s,yy+.4*s,z+Math.sin(a)*.22*s);root.add(leaf)}}plant(-4.76,-9.8,1.3);plant(5.93,-9.8,1.2);plant(-2.8,1.2,1.5);
// Corridor wall has a true opening. It never covers the room with a flat picture.
box(7,7,.28,C.cream,-4.85,3.1,0);box(7,7,.28,C.cream,4.85,3.1,0);box(2.7,2.8,.28,C.cream,0,5.7,0);
for(const x of [-1.48,1.48]){box(.28,4.7,.35,C.orange,x,2.3,.03);box(.055,4.47,.4,C.gold,x+(x<0?.1:-.1),2.22,.05)}box(3.23,.3,.4,C.orange,0,4.6,.03);box(2.7,.07,.5,C.gold,0,.01,.05);
for(const x of [-4.4,4.4]){box(5.7,.14,.12,C.orange,x,1.08,.23);box(5.7,.12,.12,C.orange,x,5.6,.23)}
const door=new THREE.Group();door.position.set(1.32,0,.04);root.add(door);box(2.64,4.43,.13,C.blue,-1.32,2.22,0,door);
const doorTexture=art(600,1000,g=>{g.fillStyle=C.blue;g.fillRect(0,0,600,1000);g.strokeStyle=C.ink;g.lineWidth=9;g.strokeRect(4,4,592,992);for(const [y,h] of [[95,490],[675,245]]){g.lineWidth=8;g.strokeRect(82,y,436,h);g.strokeStyle='#4f83f5';g.lineWidth=12;g.strokeRect(95,y+14,410,h-28);g.strokeStyle=C.ink;g.lineWidth=5;g.strokeRect(107,y+26,386,h-52)} });
const doorFace=new THREE.Mesh(new THREE.PlaneGeometry(2.64,4.43),new THREE.MeshBasicMaterial({map:doorTexture,side:THREE.DoubleSide}));doorFace.position.set(-1.32,2.22,.071);door.add(doorFace);
for(const y of [.45,2.45,3.95])box(.09,.3,.14,C.gold,-.03,y,.11,door);
const knobOutline=new THREE.Mesh(new THREE.CylinderGeometry(.167,.167,.085,32),material(C.ink));knobOutline.rotation.x=Math.PI/2;knobOutline.position.set(-2.25,1.75,.145);door.add(knobOutline);
const knob=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.08,24),material(C.gold));knob.rotation.x=Math.PI/2;knob.position.set(-2.25,1.75,.15);door.add(knob);box(.49,.12,.095,C.ink,-2.07,1.75,.215,door);box(.45,.085,.1,C.gold,-2.07,1.75,.22,door);box(.35,.02,.02,'#fff6bd',-2.08,1.78,.28,door);
let state='black',started=0,progress=0,opens=0,raf=0,W=0,H=0,mobile=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth=t=>{t=THREE.MathUtils.clamp(t,0,1);return t*t*t*(t*(t*6-15)+10)};
function project(v){return v.clone().project(camera)}function screen(v){const p=project(v);return {x:(p.x+1)*W/2,y:(1-p.y)*H/2,z:p.z}}

const caseEntry = $('#case-entry');
const casePortal = $('#case-portal');
const caseWorld = $('#case-world');
const caseCaption = $('#case-caption');
const caseNext = $('#case-next');
let caseJourney = 0;
let caseDirection = 'in';
let caseStep = 0;
let caseBusy = false;
const caseSteps = [
 ['照片公开', '小林发了一张快递照片，忘了遮住面单。', 'photo'],
 ['冒牌客服', '对方知道收件信息，小林以为真是快递客服。', 'call'],
 ['异常扣款', '照片里的信息让来电显得可信。小林随后在假页面填写信息，发现账户出现了自己未授权的扣款。', 'charge']
];

function casePortrait(step) {
 const alarmed = step === 'charge';
 const calling = step === 'call';
 const portrait = art(620, 880, g => {
  g.scale(2, 2);
  g.lineWidth = 4.8;
  function line(path, color = C.ink, width = 2.5) {
   g.save();
   g.strokeStyle = color;
   g.lineWidth = width;
   g.stroke(new Path2D(path));
   g.restore();
  }

  ellipse(g,156,424,77,10,'#52415b30',false);
  shape(g,'M103 301 Q147 310 210 302 L217 412 L170 417 L157 354 L143 417 L95 413 Z','#3e4c6b');
  shape(g,'M162 322 L208 314 L214 409 L186 411 L171 362 Z','#303953',false);
  line('M115 326 L111 365 M105 399 L125 401 M183 400 L204 397','#7186a0');
  shape(g,'M96 407 Q113 402 143 408 L145 422 Q147 430 139 432 L86 432 Q81 431 84 423 Q87 413 96 407 Z','#342c39');
  shape(g,'M170 407 Q207 402 217 409 Q228 415 228 425 Q228 432 222 432 L166 432 Q159 432 164 422 Z','#342c39');
  line('M89 425 L139 425 M168 425 L223 425','#928598');
  line('M104 414 L119 414 M186 414 L202 412','#e9dbca');

  shape(g,'M145 181 L174 181 L179 204 L191 214 L157 238 L124 217 L142 203 Z','#f7c19e');
  shape(g,'M139 200 Q119 201 104 209 Q87 222 80 249 L88 317 Q142 335 225 317 L232 254 Q229 222 204 209 L178 200 Q172 215 157 225 Q143 214 139 200 Z','#a8cf68');
  shape(g,'M192 207 Q217 222 222 249 L215 304 Q188 316 151 318 L161 326 Q200 325 225 317 L232 254 Q229 222 204 209 Z','#79a550',false);
  shape(g,'M133 204 Q141 214 157 225 Q171 215 181 204 L192 211 Q184 228 157 242 Q133 230 122 212 Z','#fff0ce');
  line('M100 223 Q109 233 112 246 M208 221 Q201 230 199 245 M98 309 Q152 320 216 309','#547a46');
  line('M137 293 Q155 300 176 296 M190 296 L201 290','#719a4c');
  shape(g,'M187 248 Q194 248 197 252 L196 265 Q189 269 181 264 L180 252 Z','#ffdb73');

  ellipse(g,86,151,15,20,'#ffc9a9');
  ellipse(g,227,151,15,20,'#ffc9a9');
  line('M81 149 Q86 144 90 151 M223 150 Q229 143 233 151','#b86c59');
  ellipse(g,157,138,68,68,'#ffd8b8');
  shape(g,'M97 159 Q113 196 159 199 Q205 193 220 158 Q213 193 185 202 Q136 215 111 193 Z','#f4b490',false);
  shape(g,'M89 156 Q70 139 76 112 Q69 97 87 83 Q87 71 106 64 Q115 49 139 53 Q156 42 184 52 Q207 51 220 71 Q239 82 237 107 Q243 132 225 153 Q218 138 202 130 Q184 115 181 104 Q176 125 154 128 Q158 117 154 108 Q135 129 111 123 Q103 134 96 154 Z','#634640');
  shape(g,'M85 106 Q83 87 109 76 Q124 58 147 63 Q169 49 190 62 Q209 65 220 82 Q196 72 182 75 Q155 64 130 83 Q104 83 85 106 Z','#8a6253',false);
  shape(g,'M108 58 Q107 45 96 39 Q117 39 126 56 M147 57 Q158 38 177 41 Q167 47 166 55','#634640');
  line('M91 117 Q97 99 113 92 M120 99 Q133 97 143 87 M183 84 Q204 87 217 106','#412e32');
  line('M123 72 Q132 67 141 68 M195 67 Q207 71 213 78','#ba8267');

  line(alarmed ? 'M120 132 L136 124 M179 124 L195 132' : 'M120 132 Q128 127 136 130 M179 130 Q188 127 196 132','#6e4844',3);
  ellipse(g,130,148,5.6,alarmed ? 8.2 : 7.8,C.ink,false);
  ellipse(g,186,148,5.6,alarmed ? 8.2 : 7.8,C.ink,false);
  ellipse(g,129,145,1.4,1.6,'#fff7df',false);
  ellipse(g,185,145,1.4,1.6,'#fff7df',false);
  ellipse(g,108,165,12,6,'#f29693',false);
  ellipse(g,207,165,12,6,'#f29693',false);
  line('M103 164 L105 168 M111 163 L113 167 M201 165 L204 168 M209 163 L211 167','#ce7479',1.2);
  line('M153 161 Q158 158 162 162','#b97861',1.8);
  if (alarmed) {
   ellipse(g,159,178,9,10,'#7f4444');
   ellipse(g,159,182,4.5,2.5,'#f29490',false);
   shape(g,'M238 123 Q272 98 264 125 Q258 139 245 137 Q237 133 238 123 Z','#a9daf2');
   line('M245 127 Q250 124 252 120','#fff7df',2);
  } else {
   line('M150 176 Q159 184 168 176',C.ink,3.4);
  }

  if (calling) {
   shape(g,'M191 251 Q206 220 212 193 L227 188 Q239 196 230 224 L216 257 Z','#83ae54');
   shape(g,'M207 198 L208 176 Q207 168 213 168 Q218 170 219 177 L231 179 Q239 182 233 192 L228 201 Z','#ffd3b4');
   shape(g,'M214 145 Q212 139 218 138 L234 140 Q239 141 238 147 L234 180 Q233 185 228 185 L214 183 Q209 182 210 177 Z','#3159d7');
   line('M220 146 L231 147','#9bc4ff');
   shape(g,'M91 247 Q102 244 112 255 L111 289 Q101 297 90 290 L87 270 Z','#ffd3b4');
  } else {
   shape(g,'M91 243 Q104 239 117 255 L110 275 Q97 279 86 268 Z','#88b055');
   shape(g,'M110 257 Q123 258 135 270 L153 264 Q162 265 164 271 Q165 278 155 284 Q132 297 107 276 Z','#ffd3b4');
   shape(g,'M150 239 L174 237 Q179 237 180 242 L183 275 Q183 280 178 281 L153 283 Q148 283 147 278 L144 246 Q144 241 150 239 Z','#3159d7');
   line('M150 245 L173 243 L175 268','#8cbaff');
   ellipse(g,153,248,3.5,3.5,'#273052');
   if (alarmed) {
    shape(g,'M218 251 Q204 222 202 197 L203 183 Q203 178 208 178 Q214 180 215 187 L217 192 Q223 184 228 188 Q233 194 225 204 Q234 222 236 246 Q232 255 218 251 Z','#ffd3b4');
    line('M215 196 L219 200','#bd765d',1.8);
   } else {
    shape(g,'M218 249 Q207 257 193 260 L184 256 Q174 252 171 257 Q168 261 177 268 L172 270 Q169 273 176 276 Q190 282 207 272 L222 265 Z','#ffd3b4');
    line('M183 263 L188 266 M178 270 L183 272','#bd765d',1.5);
   }
  }
 });
 return 'url(' + portrait.image.toDataURL() + ')';
}
const portraits = Object.fromEntries(caseSteps.map(([, , step]) => [step, casePortrait(step)]));
const person = $('.case-person');
person.style.backgroundImage = portraits.photo;


const guideBoard = $('#guide-board');
const guideItems = $('#guide-items');
const guidePortal = $('#guide-portal');
const guideWorld = $('#guide-world');
const guideArt = $('#guide-art');
const guideCopy = $('#guide-copy');
const guideBack = $('#guide-back');
let guideMode = false;
let guideReveal = 0;
const screenSizes = lectureScreen.map(part => [part.geometry.parameters.width,part.geometry.parameters.height]);

let guideItem = null;
const guideTopics = [
 ['form','报名表','填表看用途','先确认谁在收集、用来做什么，只填活动需要的信息。','女孩手持橙色夹板，志愿者指向主办方和用途。'],
 ['permission','手机权限弹窗','权限按需开','领券用不到通讯录，可以点「不允许」。用不到的权限可以到手机设置里关闭。','手机同时显示优惠券和通讯录权限提示，手指点不允许。'],
 ['photo','快递盒和照片','发图先检查','发图前检查面单、证件和位置，也留意照片里有没有别人的信息。','蓝门旁放着快递盒。手机预览用不透明色块遮住整张面单。'],
 ['call','来电手机','去官方核实','即使对方能报出你的信息，也先通过官方 App 或官方电话核实。密码和验证码别发给别人。','橙衣人物挂断陌生来电，然后打开官方 App。'],
 ['device','旧手机和锁','管好账号设备','重要账号用不同密码，有条件就开启两步验证。转让旧设备前先备份、退出账号并清除数据。','一只手把显示初始设置的手机放入橙色转让盒。'],
 ['help','设置和求助','发现异常及时处理','保存截图和记录，联系平台核查。发现异常扣款，及时联系银行或支付平台。','手机先保存异常提醒的截图，再打开平台官方客服。']
];
let detailTimer;

function guideDrawing(kind) {
 return art(300,160,g=>{
  const paper='#fff1d2', orange='#ff652d', blue='#2966f3', navy='#10234b';
  g.lineWidth=5;g.strokeStyle=navy;
  const rect=(x,y,w,h,r,fill)=>{
   g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();g.stroke();
  };
  const line=(d,color=navy,width=5)=>{
   g.save();g.strokeStyle=color;g.lineWidth=width;g.stroke(new Path2D(d));g.restore();
  };
  const phone=(x,y,fill=paper)=>{
   rect(x,y,71,117,12,navy);rect(x+6,y+8,59,99,7,fill);line('M'+(x+27)+' '+(y+12)+'h17',navy,4);
  };
  const person=(x,y,shirt)=>{
   g.save();g.translate(x,y);
   shape(g,'M-40 131 Q-40 98 -17 91 L15 91 Q41 101 44 131 Z',shirt);
   shape(g,'M-16 96 L0 112 L17 96 L11 129 L-8 129 Z',paper);
   ellipse(g,0,62,34,36,'#ffd2ac');
   shape(g,'M-34 72 Q-47 28 -16 24 Q18 8 35 37 L34 62 Q11 61 5 42 Q-5 57 -31 66 Z',navy);
   ellipse(g,-10,68,3.4,5,navy,false);ellipse(g,12,68,3.4,5,navy,false);
   ellipse(g,-20,80,6,4,'#f58d8c',false);ellipse(g,22,80,6,4,'#f58d8c',false);
   line('M-4 82 Q1 88 7 82',navy,3);
   g.restore();
  };
  const rays=()=>line('M241 29 l7 -15 M255 46 l17 -11 M259 62 l20 -2','#ffd34c',6);
  if(kind==='form'){
   person(100,13,paper);
   g.save();g.translate(164,53);g.rotate(.14);rect(0,0,67,87,6,orange);rect(9,14,49,61,3,paper);rect(20,-6,26,12,3,'#ffd34c');line('M18 33 h28 M18 45 h28 M18 57 h20',navy,3);g.restore();rays();
  }else if(kind==='permission'){
   shape(g,'M59 142 L88 93 L99 77 Q110 73 114 84 L109 109 L125 137 Z','#ffd2ac');
   phone(109,17);
   shape(g,'M173 105 L150 78 Q144 67 153 65 Q159 65 165 74 L181 91 Q184 81 191 88 Q196 83 202 94 Q211 88 217 100 L244 143 H198 Z','#ffd2ac');
   ellipse(g,144,62,18,18,orange);ellipse(g,144,62,7,7,paper);rays();
  }else if(kind==='photo'){
   g.save();g.translate(56,32);g.rotate(-.09);rect(0,0,141,98,8,paper);rect(11,11,119,70,2,'#fff8e3');
   shape(g,'M14 77 L51 35 L76 60 L94 44 L126 77 Z',blue);ellipse(g,104,29,10,10,orange);g.restore();
   line('M205 107 l32 28',navy,15);line('M205 107 l32 28',orange,8);
   ellipse(g,187,88,29,29,orange);ellipse(g,187,88,21,21,paper);
  }else if(kind==='call'){
   person(91,15,orange);
   ellipse(g,92,91,1.7,2.1,navy,false);
   // Keep the handset outside the face; the sleeve, forearm and rounded grip form one gesture.
   shape(g,'M58 138 Q39 133 27 111 L25 96 L42 91 Q48 111 65 118 Z',orange);
   shape(g,'M26 110 L24 96 L41 91 L48 104 L43 113 Z',paper);
   g.save();g.translate(21,57);g.rotate(-.10);
   rect(0,0,25,47,5,navy);rect(4,5,17,37,3,blue);line('M9 9 h7',paper,2.7);
   g.restore();
   shape(g,'M26 95 Q20 90 20 83 Q20 76 26 75 Q31 74 33 81 L34 90 Q39 86 43 90 Q47 94 44 99 Q40 105 33 106 Q27 105 26 95 Z','#ffd2ac');
   rect(141,36,107,85,8,paper);rect(141,36,107,17,6,orange);
   shape(g,'M157 73 L194 55 L233 73 Z',orange);line('M160 104 h69 M169 76 v24 M194 76 v24 M219 76 v24',navy,5);
  }else if(kind==='device'){
   g.save();g.translate(129,27);g.rotate(.29);phone(0,0,blue);g.restore();
   shape(g,'M179 28 L202 8 H261 L268 38 L220 51 L191 55 L183 44 L171 49 Q158 48 162 39 Z','#ffd2ac');
   shape(g,'M71 92 L114 74 L229 79 L208 98 L208 143 L71 143 Z',paper);
   shape(g,'M71 92 H170 V143 H71 Z','#f7bb66');shape(g,'M170 92 L208 98 L208 143 H170 Z',orange);
   line('M84 44 l-7 -14 M71 55 l-16 -8','#ffd34c',7);
  }else{
   rect(62,28,162,104,9,paper);rect(62,28,162,20,6,orange);
   for(let x=74;x<=100;x+=12) ellipse(g,x,38,3,3,paper);
   shape(g,'M99 61 L124 107 H74 Z',orange);line('M99 76 v14 M99 96 v2 M139 70 h58 M139 84 h51 M139 99 h34');
   shape(g,'M195 97 L231 116 L216 119 L233 135 L224 142 L208 125 L202 137 Z',orange);rays();
  }
 }).image;
}


function makeGuideIcon(kind) {
 const icon = document.createElement('span');
 icon.className = 'guide-icon';
 icon.dataset.kind = kind;
 icon.setAttribute('aria-hidden','true');
 icon.append(guideDrawing(kind));
 return icon;
}


function guideScene(kind,portrait,phase=0) {
 const width=portrait?440:900, height=portrait?535:460;
 const ink='#11234a', cream='#fff3d9', cobalt='#1652dc', orange='#fc602a', skin='#ffd0a8', pink='#ff9691';
 const canvas=document.createElement('canvas');
 canvas.width=width*2;canvas.height=height*2;
 const g=canvas.getContext('2d');
 g.scale(2,2);g.strokeStyle=ink;g.lineWidth=5;g.lineCap='round';g.lineJoin='round';
 function box(x,y,w,h,r,color) {
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill();g.stroke();
 }
 function path(d,color) {shape(g,d,color)}
 function line(d,color=ink,w=5) {
  g.save();g.strokeStyle=color;g.lineWidth=w;g.stroke(new Path2D(d));g.restore();
 }
 function text(s,x,y,size=20,color=ink,align='center') {
  g.fillStyle=color;g.font='800 '+size+'px "Microsoft YaHei","PingFang SC",sans-serif';
  g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y);
 }
 function place(x,y,size,angle,draw) {
  g.save();g.translate(x,y);g.rotate(angle);g.scale(size,size);draw();g.restore();
 }
 function person(shirt,hair,long=false) {
  if(long)path('M-85 88 Q-110 66 -87 13 Q-96 -78 -25 -100 Q74 -128 90 -40 L99 65 Q109 110 64 116 L-57 116 Z',hair);
  path('M-111 222 Q-113 143 -64 107 L-26 84 H31 L72 108 Q121 148 116 222 Z',shirt);
  // A short neck sits behind the face and between two separate V collar leaves.
  path('M-17 67 Q0 75 17 67 L17 109 L3 129 L-17 107 Z',skin);
  path('M-32 96 L3 127 L-3 141 L-44 112 Z',cream);
  path('M3 127 L39 96 L47 111 L5 148 L-3 141 Z',cream);
  ellipse(g,-70,17,17,22,skin);ellipse(g,68,17,17,22,skin);
  ellipse(g,0,-3,68,75,skin);
  path('M-68 16 Q-87 -14 -77 -54 Q-63 -91 -38 -91 Q-10 -110 23 -94 Q68 -89 77 -50 L72 11 Q55 2 34 -42 Q20 -4 -6 -9 L-4 -30 Q-27 3 -62 9 Z',hair);
  ellipse(g,-23,16,6,9,ink,false);ellipse(g,26,16,6,9,ink,false);
  ellipse(g,-43,37,12,7,pink,false);ellipse(g,46,37,12,7,pink,false);
  line('M-8 38 Q2 51 13 38',ink,4);
 }
 function handset() {
  box(-82,-143,164,286,22,ink);
  box(-74,-135,148,270,15,cobalt);
  box(-63,-120,126,239,11,cream);
  line('M-17 -125 h34',ink,5);
 }
 function screenHand(poke=true) {
  path(poke?
   'M51 152 L12 100 L-16 50 Q-26 32 -13 28 Q-4 25 4 38 L27 59 Q38 50 44 60 Q55 55 63 68 Q75 65 83 78 L114 126 L97 165 Z':
   'M-89 163 L-96 108 Q-105 82 -98 64 Q-90 53 -82 61 L-70 82 L-54 84 Q-40 86 -45 100 L-65 111 L-45 163 Z',skin);
 }
 function sparks(x,y) {
  g.save();g.translate(x,y);line('M0 17 l8 -16 M14 28 l18 -12 M23 42 l19 -1','#ffd34c',8);g.restore();
 }
 function doorParcel(x,y,scale) {
  place(x,y,scale,-.11,()=>{
   box(-124,-128,141,185,8,cream);box(-110,-114,112,168,4,cobalt);line('M-100 -83 h92 v72 h-92 Z','#102c84',5);
   line('M-27 -21 h22','#ffd34c',7);
   path('M-72 30 L33 7 L113 39 L22 72 Z','#ffd69b');
   path('M-72 30 L22 72 L21 133 L-73 94 Z','#f6a25f');
   path('M22 72 L113 39 L112 100 L21 133 Z',orange);
   box(-45,31,67,30,4,cream);line('M-39 42 h50 M-39 51 h36',ink,3);
  });
 }
 const cx=width/2;
 if(kind==='form') {
  const base=portrait?220:180, size=portrait?.76:1.20;
  place(cx-(portrait?134:225),base+(portrait?-22:0),size,0,()=>person(cream,ink,true));
  place(cx+(portrait?132:223),base+(portrait?-19:-32),size,0,()=>{
   person('#2450c9','#453749');
   path('M-36 126 L-4 176 L22 126 L37 133 L1 193 L-51 134 Z',orange);
   box(-21,174,44,34,6,cream);line('M-9 189 h20',cobalt,4);
  });
  place(cx,portrait?287:252,portrait?.88:1.35,.08,()=>{
   box(-96,-118,192,236,15,orange);box(-78,-83,156,178,8,cream);box(-39,-125,78,34,7,cream);
   text('主办方',-62,-58,24,ink,'left');box(-63,-38,124,23,5,'#fffaf0');
   text('用途',-62,14,24,ink,'left');box(-63,35,124,23,5,'#fffaf0');
  });
  place(portrait?282:546,portrait?267:224,portrait?.77:1.07,0,()=>{
   path('M83 69 Q99 51 117 60 Q133 71 125 94 Q119 111 101 115 L83 100 Z','#2450c9');
   path('M102 106 Q79 118 54 100 Q33 84 26 64 Q15 63 12 55 Q4 53 5 44 Q-1 40 5 33 L15 26 H7 Q0 26 0 18 Q0 11 8 11 H29 Q44 11 51 28 L57 41 Q75 60 92 69 Q103 80 102 106 Z',skin);
  });
  sparks(cx+(portrait?20:110),portrait?127:82);
  const deskY = portrait ? 435 : 417;
  box(-7,deskY,width+13,88,24,orange);
  line('M0 '+(deskY+31)+' H'+width,'#b9432d',4);
  place(portrait?128:315,portrait?383:382,portrait?.83:1.10,0,()=>{
   path('M-102 -35 Q-77 -6 -53 -2 Q-28 2 0 -6 L9 31 Q-38 44 -74 26 Q-94 16 -109 1 Z',cream);
   path('M0 -6 Q15 -11 23 -23 Q31 -33 42 -30 Q51 -27 46 -19 L35 -9 Q49 -10 60 -5 Q69 -2 67 5 Q67 8 64 10 Q73 13 69 21 Q67 25 60 26 Q63 32 53 36 Q28 46 9 31 Q1 26 -1 17 Q-3 5 0 -6 Z',skin);
  });
  if (!portrait) {
   place(57,deskY-14,1,0,()=>{
    line('M-7 -7 l-11 -35','#ffd34c',10);
    line('M6 -7 l13 -35',cobalt,10);
    box(-23,-9,47,29,4,cream);
   });
   box(width-114,deskY-30,79,18,5,cream);
   box(width-128,deskY-13,93,20,5,cobalt);
  }
 } else if(kind==='permission') {
  place(portrait?19:141,portrait?413:338,portrait?1.17:1.60,-.18,()=>person('#2444a6',ink,true));
  place(cx+29,portrait?249:220,portrait?1.37:1.43,-.07,()=>{
   handset();screenHand(false);
   box(-53,-99,106,39,8,'#ffd58a');text('领取优惠券',0,-79,16);
   box(-54,-48,108,124,9,'#fffaf0');text('允许访问',0,-24,16);text('通讯录？',0,-3,16);
   box(-46,19,92,33,6,orange);text('不允许',0,36,18,cream);
   place(39,0,.82,-.14,()=>screenHand());
  });
  sparks(cx+(portrait?128:167),portrait?88:69);
 } else if(kind==='photo') {
  path(portrait?'M0 264 L440 140 V535 H0 Z':'M0 234 L900 100 V460 H0 Z','#3975e4');
  doorParcel(portrait?124:268,portrait?175:211,portrait?1:1.24);
  place(portrait?286:615,portrait?338:245,portrait?1.21:1.42,.16,()=>{
   handset();text('发布预览',0,-96,17);
   box(-51,-75,102,143,6,'#ffcb89');
   box(-43,-65,86,61,4,cobalt);
   path('M-40 -8 L6 -26 L43 -10 V56 H-40 Z','#eb9a55');
   box(-34,8,66,29,3,ink);
   text('已遮住面单',0,89,14);
   place(26,-11,.68,-.24,()=>screenHand());
  });
 } else if(kind==='call') {
  const wx=portrait?15:65, wy=portrait?79:88;
  const ww=portrait?106:139, wh=portrait?139:155;
  box(wx,wy,ww,wh,14,'#d4eaff');
  g.save();g.beginPath();g.roundRect(wx+2,wy+2,ww-4,wh-4,12);g.clip();
  path(`M${wx} ${wy+wh-21} l${ww*.27} -27 l${ww*.28} 29 l${ww*.20} -16 l${ww*.25} 19 v30 H${wx} Z`,'#3979ef');
  line(`M${wx+ww/2} ${wy} v${wh} M${wx} ${wy+wh*.5} h${ww}`,'#1a56ce',5);
  g.restore();
  box(wx-7,wy+wh-8,ww+14,18,5,cream);

  place(portrait?130:346,portrait?225:183,portrait?1.04:1.38,0,()=>{
   path('M-107 186 Q-104 112 -50 89 L-23 78 H20 Q51 90 92 139 L62 187 Z',orange);
   path('M-54 92 L-5 140 L29 104 L18 91 L-4 119 L-41 86 Z',cream);
   path('M-100 152 Q-67 146 -48 170 L-54 184 Q-79 164 -104 168 Z',cream);
   path('M-25 63 L-29 89 L-5 109 L20 94 L23 69 Z',skin);
   path('M-56 -42 Q-14 -84 40 -62 Q65 -53 68 -21 Q72 -4 83 9 Q87 20 77 24 Q75 52 46 65 Q20 78 -22 68 Q-57 54 -65 17 Q-80 -11 -56 -42 Z',skin);
   path('M-62 40 Q-93 16 -85 -24 Q-98 -19 -91 -34 Q-76 -65 -57 -67 Q-41 -92 -12 -91 Q12 -103 39 -88 Q74 -79 77 -42 Q80 -18 69 -6 Q58 -29 47 -39 Q39 -13 17 -9 Q7 -6 10 -22 Q-10 6 -39 10 L-32 27 Q-47 24 -62 40 Z',ink);
   ellipse(g,-48,35,17,21,skin);
   line('M-57 33 Q-49 29 -43 36',ink,3);
   ellipse(g,30,21,6,9,ink,false);ellipse(g,64,10,4,7,ink,false);
   ellipse(g,25,39,11,6,pink,false);
   line('M48 43 Q58 48 64 37',ink,4);
  });

  const phoneX=portrait?309:643,phoneY=portrait?282:218,phoneScale=portrait?1.24:1.36;
  place(phoneX,phoneY,phoneScale,-.045,()=>{
   handset();
   if(!phase){text('陌生来电',0,-63,19);ellipse(g,0,-12,23,23,orange);text('☎',0,-13,23,cream);text('挂断',0,60,18);}
   else {text('官方 App',0,-70,22);box(-38,-32,76,70,9,'#dae6ff');path('M-26 -6 L0 -22 L26 -6 Z',orange);line('M-22 24 h44 M-15 -4 v23 M0 -4 v23 M15 -4 v23',cobalt,4);text('核实订单',0,70,20);}
  });
  place(phoneX-79*phoneScale,phoneY+57*phoneScale,portrait?.93:1.30,0,()=>{
   path('M-105 71 Q-98 38 -64 24 L-26 16 Q-20 -10 -9 -18 Q3 -23 12 -17 Q23 -8 10 0 L1 3 Q24 -2 26 8 Q28 17 14 19 Q27 17 27 28 Q28 38 9 38 Q-3 43 -12 44 Q-67 82 -100 78 Z',skin);
   line('M0 4 Q6 1 13 2 M1 20 Q8 17 15 19 M0 37 Q5 35 13 36',ink,3.3);
   path('M-116 71 Q-106 41 -83 28 L-65 24 Q-94 47 -96 77 Z',cream);
  });
  box(-7,portrait?474:405,width+15,77,18,orange);
 } else if(kind==='device') {
  path(portrait?'M-20 139 L440 34 L482 473 L-20 563 Z':'M0 189 L900 84 V460 H0 Z','#6997ed');
  const x=portrait?220:464, y=portrait?279:248;
  place(x,y,portrait?1.03:1.38,-.14,()=>{
   path('M-121 63 L-47 9 L134 12 L89 65 Z','#ffd197');
   place(1,-48,.79,.29,()=>{
    // Fingers sit behind the handset. Only their rounded tips break the outline.
    path('M76 12 Q91 9 97 19 Q101 31 88 35 Q99 40 96 50 Q93 62 77 59 Z',skin);
    handset();
    text('欢迎使用',0,-49,18);
    text('初始设置',0,-18,16);
    path('M154 -125 L259 -181 L283 -120 L179 -60 Z',orange);
    path('M139 -117 Q151 -128 164 -126 Q184 -106 189 -77 Q185 -62 173 -56 L153 -64 Z',cream);
    path('M153 -116 Q167 -116 176 -82 Q180 -67 169 -61 Q156 -59 143 -42 Q126 -23 102 -17 Q91 -13 82 -5 Q70 6 64 -3 Q59 -13 69 -19 L80 -27 Q80 -47 102 -72 Q121 -100 153 -116 Z',skin);
   });
   path('M-121 63 L89 65 L95 153 L-120 151 Z',orange);
   path('M89 65 L134 12 L136 106 L95 153 Z','#dd572e');
   box(-88,92,127,39,6,cream);text('转让盒',-25,113,22);
  });
  sparks(portrait?46:232,portrait?162:138);
 } else {
  place(portrait?70:228,portrait?224:170,portrait?1.45:1.65,.15,()=>person('#f77742',ink,true));
  place(portrait?281:620,portrait?298:239,portrait?1.19:1.35,-.08,()=>{
   handset();screenHand(false);
   if(!phase) {
    box(-51,-83,102,108,10,orange);
    text('⚠',0,-54,29,cream);text('异常提醒',0,-19,19,cream);text('保存截图',0,67,18);
   } else {
    box(-51,-83,102,108,10,cobalt);text('官方客服',0,-51,18,cream);text('已附上截图',0,-12,15,cream);
    box(-45,49,90,37,8,'#d8e6ff');text('联系核查',0,68,17);
   }
  });
  sparks(portrait?324:723,portrait?100:60);
 }
 return canvas;
}


for (const topic of guideTopics) {
 const [kind,object,label,copy,description] = topic;
 const button = document.createElement('button');
 button.className = 'guide-item';
 button.type = 'button';
 button.setAttribute('aria-label', object + '，' + label);
 button.setAttribute('aria-pressed', 'false');
 const icon = makeGuideIcon(kind);
 const name = document.createElement('span');
 name.textContent = label;
 button.append(icon, name);
 guideItems.append(button);

 const artwork = document.createElement('div');
 artwork.className = 'guide-detail-scene';
 artwork.dataset.kind = kind;
 const seed = makeGuideIcon(kind);
 seed.classList.add('detail-seed');
 const frame = document.createElement('div');
 frame.className = 'guide-detail-frame';
 const heading = document.createElement('h2');
 heading.textContent = label;
 frame.append(heading);
 const drawing = document.createElement('picture');
 drawing.setAttribute('role','img');
 drawing.setAttribute('aria-label',description);
 for (const phase of (kind === 'call' || kind === 'help' ? [0,1] : [0])) {
  for (const portrait of [false,true]) {
   const canvas = guideScene(kind,portrait,phase);
   canvas.className = portrait ? 'detail-tall' : 'detail-wide';
   canvas.dataset.phase = phase;
   drawing.append(canvas);
  }
 }
 frame.append(drawing);
 frame.style.opacity = '0';
 artwork.append(frame,seed);

 button.addEventListener('click', () => {
  if (state !== 'guide-board') return;
  guideItem = {button,icon,frame,seed};
  artwork.classList.remove('follow-up');
  button.setAttribute('aria-pressed','true');
  guideArt.replaceChildren(artwork);
  guideWorld.dataset.kind = kind;
  guideCopy.querySelector('p').textContent = copy;
  guideBoard.inert = true;
  guideCopy.hidden = true;
  guidePortal.hidden = false;
  state = 'guide-entering';
  draw();
  playCaseMotion(0,1,reduced ? 350 : 2750,() => {
   state = 'guide-detail';
   guideCopy.hidden = false;
   guideBack.focus({preventScroll:true});
   if (kind === 'call' || kind === 'help') {
    detailTimer = setTimeout(() => artwork.classList.add('follow-up'), 1750);
   }
  });
 });
}


const completedGuides = new Set();
const ending = $('#ending');
const endingWave = $('#ending-wave');
const endingText = $('#ending-text');
const endingCredit = $('#ending-credit');
const endingQuotes = [
 ['中华人民共和国公民的人格尊严不受侵犯。','《中华人民共和国宪法》第三十八条（节选）'],
 ['自然人的个人信息受法律保护，任何组织、个人不得侵害自然人的个人信息权益。','《中华人民共和国个人信息保护法》第二条']
];
const pause = ms => new Promise(resolve=>setTimeout(resolve,ms));

function paintBoardSnapshot(g) {
 const board = guideBoard.getBoundingClientRect();
 const heading = guideBoard.querySelector('h1');
 const headingRect = heading.getBoundingClientRect();
 const headingStyle = getComputedStyle(heading);
 g.textAlign='center';
 g.textBaseline='middle';
 g.font=headingStyle.fontWeight+' '+headingStyle.fontSize+' '+headingStyle.fontFamily;
 g.fillStyle=headingStyle.color;
 g.fillText(heading.textContent,board.x+board.width/2,headingRect.y+headingRect.height/2);
 for (const item of guideItems.children) {
  const tile=item.getBoundingClientRect();
  const art=item.querySelector('canvas');
  const artBox=art.getBoundingClientRect();
  const label=item.lastElementChild;
  const labelBox=label.getBoundingClientRect();
  const style=getComputedStyle(item);
  const labelStyle=getComputedStyle(label);
  g.save();
  g.beginPath();
  g.roundRect(tile.x,tile.y,tile.width,tile.height,parseFloat(style.borderTopLeftRadius));
  g.fillStyle=style.backgroundColor;g.fill();g.clip();
  const width=Math.min(artBox.width,artBox.height*art.width/art.height);
  const height=width*art.height/art.width;
  g.drawImage(art,artBox.x+(artBox.width-width)/2,artBox.y+(artBox.height-height)/2,width,height);
  g.fillStyle=labelStyle.backgroundColor;g.fillRect(labelBox.x,labelBox.y,labelBox.width,labelBox.height);
  g.font=labelStyle.fontWeight+' '+labelStyle.fontSize+' '+labelStyle.fontFamily;
  g.fillStyle=labelStyle.color;
  g.fillText(label.textContent,labelBox.x+labelBox.width/2,labelBox.y+labelBox.height/2,labelBox.width);
  g.strokeStyle=style.borderTopColor;g.lineWidth=parseFloat(style.borderTopWidth)*2;g.stroke();
  g.restore();
 }
}

function dissolveAuditorium() {
 if (reduced) return Promise.resolve();
 const scale = Math.min(1,1120/Math.max(W,H));
 const width = Math.round(W*scale), height = Math.round(H*scale);
 const snapshot = document.createElement('canvas');
 snapshot.width=endingWave.width=width;
 snapshot.height=endingWave.height=height;
 const source = snapshot.getContext('2d');
 if (!source) return Promise.resolve();
 draw();
 source.drawImage(canvas,0,0,width,height);
 source.save();source.scale(width/W,height/H);paintBoardSnapshot(source);source.restore();
 const board = guideBoard.getBoundingClientRect();
 const center = new THREE.Vector2((board.x+board.width/2)/W,1-(board.y+board.height/2)/H);
 const aspect = width/height;
 const radius = Math.hypot(Math.max(center.x,1-center.x)*aspect,Math.max(center.y,1-center.y));
 let waveRenderer;
 try {
  waveRenderer = new THREE.WebGLRenderer({canvas:endingWave,antialias:false,powerPreference:'low-power'});
 } catch {
  return Promise.resolve();
 }
 waveRenderer.setSize(width,height,false);
 const texture = new THREE.CanvasTexture(snapshot);
 texture.colorSpace = THREE.SRGBColorSpace;
 const material = new THREE.ShaderMaterial({
  uniforms:{
   still:{value:texture}, center:{value:center}, ratio:{value:aspect},
   front:{value:0}, band:{value:radius*.14}, blue:{value:new THREE.Color('#1245ef')}
  },
  vertexShader: `
   varying vec2 vUv;
   void main() {
    vUv=uv;
    gl_Position=vec4(position,1.0);
   }
  `,
  fragmentShader: `
   varying vec2 vUv;
   uniform sampler2D still;
   uniform vec2 center;
   uniform float ratio,front,band;
   uniform vec3 blue;
   void main() {
    vec2 offset=(vUv-center)*vec2(ratio,1.0);
    float radius=length(offset);
    float phase=(front-radius)/band;
    vec2 direction=offset/max(radius,.0001)/vec2(ratio,1.0);
    float bend=sin(phase*7.7)*exp(-phase*phase*.92)*.010;
    float remaining=1.0-smoothstep(-.30,2.45,phase);
    vec3 auditorium=texture2D(still,clamp(vUv-direction*bend,0.0,1.0)).rgb;
    gl_FragColor=vec4(mix(blue,auditorium,remaining),1.0);
    #include <colorspace_fragment>
   }
  `
 });
 const waveScene = new THREE.Scene();
 const geometry = new THREE.PlaneGeometry(2,2);
 const quad=new THREE.Mesh(geometry,material);
 quad.frustumCulled=false;
 waveScene.add(quad);
 const waveCamera=new THREE.Camera();
 endingWave.hidden=false;
 const start=performance.now();
 return new Promise(resolve=>{
  function frame(now) {
   const t=Math.min(1,(now-start)/1700);
   const band=material.uniforms.band.value;
   material.uniforms.front.value=t*(radius+band*3.55)-band*.85;
   waveRenderer.render(waveScene,waveCamera);
   if(t<1) requestAnimationFrame(frame);
   else {
    texture.dispose();geometry.dispose();material.dispose();waveRenderer.dispose();
    resolve();
   }
  }
  frame(start);
 });
}

async function typeEndingQuote(index) {
 state=index===0?'ending-first':'ending-second';
 const [quote,credit]=endingQuotes[index];
 const characters=Array.from(quote,char=>{
  const span=document.createElement('span');
  span.textContent=char;
  return span;
 });
 endingText.replaceChildren(...characters);
 endingText.setAttribute('aria-label',quote);
 for (const char of characters) char.setAttribute('aria-hidden','true');
 endingCredit.textContent=credit;
 endingCredit.classList.remove('visible');
 $('.ending-reading').style.opacity='1';
 for (const char of characters) {
  char.classList.add('visible');
  await pause(reduced?18:79);
 }
 endingCredit.classList.add('visible');
}

async function playEnding() {
 await pause(reduced?350:700);
 await dissolveAuditorium();
 ending.hidden=false;
 endingWave.hidden=true;
 await typeEndingQuote(0);
 await pause(3750);
 const reading=$('.ending-reading');
 await reading.animate([{opacity:1},{opacity:0}],{duration:reduced?120:420,fill:'forwards'}).finished;
 // Replace the copy while hidden, then reveal characters into the same reading area.
 reading.getAnimations().forEach(animation=>animation.cancel());
 await typeEndingQuote(1);
 state='ending-complete';
}


guideBack.addEventListener('click', () => {
 if (state !== 'guide-detail') return;
 clearTimeout(detailTimer);
 state = 'guide-returning';
 completedGuides.add(guideItem.button);
 guideCopy.hidden = true;
 playCaseMotion(1,0,reduced ? 350 : 2300,() => {
  guidePortal.hidden = true;
  const finished = completedGuides.size === guideTopics.length;
  guideBoard.inert = finished;
  guideItem.button.setAttribute('aria-pressed','false');
  if (!finished) guideItem.button.focus({preventScroll:true});
  guideItem = null;
  state = finished ? 'ending-hold' : 'guide-board';
  draw();
  if (finished) void playEnding();
 });
});


async function playGuideReminders() {
 const overlay = $('#guide-reminders');
 const warning = $('#guide-warning');
 const question = $('#guide-question');
 overlay.hidden = false;
 state = 'guide-warning';
 const fade = reduced ? 700 : 2050;
 const background = overlay.animate([
  {backgroundColor:'#142c88'},{backgroundColor:'#142c88',offset:.65},{backgroundColor:'#ff842e'}
 ],{duration:fade,fill:'forwards'});
 warning.animate(reduced ? [{opacity:1},{opacity:0}] : [
  {opacity:0,transform:'scale(.85)'},{opacity:1,transform:'scale(1)',offset:.24},
  {opacity:1,transform:'scale(1.06)',offset:.62},{opacity:0,transform:'scale(1.18)'}
 ],{duration:fade,fill:'forwards'});
 await background.finished;
 warning.hidden = true;
 question.hidden = false;
 state = 'guide-question';
 const grow = reduced ? 750 : 1000;
 if (!reduced) question.animate([{transform:'scale(.76)'},{transform:'scale(1.12)'}],{duration:grow,easing:'ease-out',fill:'forwards'});
 await pause(grow);
 const duration = reduced ? 170 : 640;
 if (!reduced) {
  for (let i=0;i<21;i++) {
   const piece = question.cloneNode(true);
   piece.removeAttribute('id');
   piece.classList.add('question-fragment');
   const row=Math.floor(i/7), col=i%7;
   piece.style.clipPath='inset('+[row*100/3,(6-col)*100/7,(2-row)*100/3,col*100/7].map(n=>n+'%').join(' ')+')';
   overlay.append(piece);
   piece.animate([
    {opacity:1,transform:'scale(1.12)'},{opacity:1,offset:.55},
    {opacity:0,transform:'translate('+((col-3)*13)+'vw,'+((row-1)*31+(col%2)*10-5)+'vh) rotate('+((col-3)*14+(row-1)*17)+'deg) scale(1.12)'}
   ],{duration,easing:'ease-out',fill:'both'});
  }
  question.hidden = true;
 }
 await overlay.animate([{opacity:1},{opacity:1,offset:.18},{opacity:0}],{duration,fill:'forwards'}).finished;
 overlay.hidden = true;
 startGuideReveal();
}

function startGuideReveal() {
 guideMode = true;
 guideBoard.hidden = false;
 guideBoard.inert = true;
 state = 'guide-reveal';
 const start = performance.now();
 const duration = reduced ? 240 : 3250;
 function tick(now) {
  guideReveal = Math.min(1,(now-start)/duration);
  draw();
  if (guideReveal < 1) requestAnimationFrame(tick);
  else {
   guideBoard.inert = false;
   state = 'guide-board';
  }
 }
 requestAnimationFrame(tick);
}

function updateGuideStage() {
 if (!guideMode) return;
 const elapsed = guideReveal*3250;
 const walk = THREE.MathUtils.clamp((elapsed-360)/1750,0,1);
 const moving = walk>0 && walk<1;
 const startX=.32, endX=mobile?-1.76:-3.62;
 // These are all planar drawings. The camera-facing quaternion cancels perspective yaw.
 police.rotation.set(0,0,0);
 police.quaternion.copy(camera.quaternion);
 police.scale.setScalar(1);
 police.geometry = policeFrameGeometry;
 policePose = elapsed<180 ? 0 : elapsed<360 ? 1 : moving ? 2+Math.floor((elapsed-360)/125)%4 : elapsed<2350 ? 6 : 7;
 police.material.map = policeFrames[policePose];
 const rise=moving ? Math.sin((elapsed-360)/125*Math.PI)*.008 : 0;
 police.position.set(THREE.MathUtils.lerp(startX,endX,walk),.604+(286/300-.5)*2.34+rise,-8.85);

 const growX = smooth((guideReveal-.20)/.49);
 const growY = smooth((guideReveal-.30)/.43);
 const finalWidth = mobile ? 6.18 : Math.min(9.38,8.35*camera.aspect*.67);
 const finalLeft = mobile ? -2.75 : 6.16-finalWidth;
 const finalTop = mobile ? 6.62 : 6.24;
 const finalBottom = mobile ? 2.74 : 1.46;
 const width = THREE.MathUtils.lerp(5.78,finalWidth,growX);
 const height = THREE.MathUtils.lerp(3.02,finalTop-finalBottom,growY);
 for (const [i,part] of lectureScreen.entries()) {
  const [baseW,baseH] = screenSizes[i];
  part.position.x = THREE.MathUtils.lerp(.25,finalLeft+finalWidth/2,growX);
  part.position.y = THREE.MathUtils.lerp(4.1,(finalTop+finalBottom)/2,growY);
  part.scale.set((width+baseW-5.78)/baseW,(height+baseH-3.02)/baseH,1);
 }
 guideBoard.style.setProperty('--heading-reveal',smooth((guideReveal-.73)/.08));
 for (const [i,item] of [...guideItems.children].entries()) {
  const reveal = smooth((guideReveal-.78-i*.030)/.07);
  item.style.opacity = String(reveal);
  item.style.transform = 'translateY('+((1-reveal)*8)+'px)';
 }
}

function updateGuideProjection(corners) {
 if (!guideMode) return;
 const [first,,last] = corners;
 const width = last.x-first.x;
 const height = last.y-first.y;
 const topEdge = (first.y+last.y-height)/2;
 Object.assign(guideBoard.style,{
  left:first.x+'px',top:topEdge+'px',width:width+'px',height:height+'px'
 });
 guideBoard.style.opacity = String(1-smooth((caseJourney-.24)/.4));
 if (!guideItem || guidePortal.hidden) return;
 const thumbnail = guideItem.icon.firstElementChild.getBoundingClientRect();
 const x = thumbnail.left+thumbnail.width/2;
 const y = thumbnail.top+thumbnail.height/2;
 const imageRatio = 300/160;
 const icon = {
  width:Math.min(thumbnail.width,thumbnail.height*imageRatio),
  height:Math.min(thumbnail.height,thumbnail.width/imageRatio)
 };
 const reveal = smooth(caseJourney/.84);
 const screenFill = smooth(caseJourney/.72);
 const crossScreen = smooth((caseJourney-.62)/.29);
 const left = THREE.MathUtils.lerp(THREE.MathUtils.lerp(x-icon.width/2,first.x,screenFill),0,crossScreen);
 const right = THREE.MathUtils.lerp(THREE.MathUtils.lerp(x+icon.width/2,last.x,screenFill),W,crossScreen);
 const top = THREE.MathUtils.lerp(THREE.MathUtils.lerp(y-icon.height/2,first.y,screenFill),0,crossScreen);
 const bottom = THREE.MathUtils.lerp(THREE.MathUtils.lerp(y+icon.height/2,last.y,screenFill),H,crossScreen);
 guidePortal.style.clipPath = 'inset('+[Math.max(0,top),Math.max(0,W-right),Math.max(0,H-bottom),Math.max(0,left)].map(n=>n+'px').join(' ')+')';
 guidePortal.style.opacity = String(smooth((caseJourney-.05)/.29));
 const sceneOpacity = smooth((caseJourney-.27)/.57);
 guideItem.frame.style.opacity = String(sceneOpacity);
 guideItem.seed.style.opacity = String(1-sceneOpacity);
 const hero = guideItem.seed.firstElementChild;
 const artRect = hero.getBoundingClientRect();
 const worldRect = guideWorld.getBoundingClientRect();
 const heroX = (artRect.x+artRect.width/2-worldRect.x)*W/worldRect.width;
 const heroY = (artRect.y+artRect.height/2-worldRect.y)*H/worldRect.height;
 const scale = Math.max(THREE.MathUtils.lerp(icon.width/hero.offsetWidth,1,reveal),(Math.min(W,right)-Math.max(0,left))/W,(Math.min(H,bottom)-Math.max(0,top))/H);
 const offsetX = THREE.MathUtils.clamp(THREE.MathUtils.lerp(x-heroX*scale,0,reveal),Math.min(W,right)-W*scale,Math.max(0,left));
 const offsetY = THREE.MathUtils.clamp(THREE.MathUtils.lerp(y-heroY*scale,0,reveal),Math.min(H,bottom)-H*scale,Math.max(0,top));
 guideWorld.style.transform = 'translate('+offsetX+'px,'+offsetY+'px) scale('+scale+')';
 guideWorld.style.setProperty('--guide-far', (1-reveal)*12+'px');
 guideWorld.style.setProperty('--guide-mid', (1-reveal)*38+'px');
 guideWorld.style.setProperty('--guide-near', (1-reveal)*64+'px');
}


function updateCaseProjection() {
 const panel = lectureScreen[2];
 const w=2.87*panel.scale.x, h=1.50*panel.scale.y;
 const corners = [[-w,h],[w,h],[w,-h],[-w,-h]]
  .map(([x,y]) => screen(new THREE.Vector3(panel.position.x+x,panel.position.y+y,-10.73)));
 const first = corners[0];
 const last = corners[2];
 const width = last.x - first.x;
 const height = last.y - first.y;
 caseEntry.style.left = first.x + 'px';
 caseEntry.style.top = first.y + 'px';
 caseEntry.style.width = width + 'px';
 caseEntry.style.height = height + 'px';
 title.style.opacity = String(smooth((progress - .24) / .13) * (1 - smooth(caseJourney / .44)));
 updateGuideProjection(corners);
 if (guideMode) title.style.opacity = String(1-smooth(guideReveal/.22));
 if (casePortal.hidden) return;

 const fill = smooth((caseJourney - .73) / .25);
 const left = THREE.MathUtils.lerp(first.x, 0, fill);
 const top = THREE.MathUtils.lerp(first.y, 0, fill);
 const right = THREE.MathUtils.lerp(last.x, W, fill);
 const bottom = THREE.MathUtils.lerp(last.y, H, fill);
 const viewportCorners = [[0,0], [W,0], [W,H], [0,H]];
 casePortal.style.clipPath = 'polygon(' + corners.map((point,i) => {
  const [x,y] = viewportCorners[i];
  return THREE.MathUtils.lerp(point.x,x,fill) + 'px ' + THREE.MathUtils.lerp(point.y,y,fill) + 'px';
 }).join(', ') + ')';
 const scale = Math.max((right-left)/W, (bottom-top)/H);
 const x = (left+right-W*scale)/2;
 const y = (top+bottom-H*scale)/2;
 caseWorld.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
 const opening = smooth((caseJourney - .24) / .27);
 casePortal.style.opacity = String(opening);
 caseWorld.style.setProperty('--near-x', (1-caseJourney)*(mobile?32:84) + 'px');
 caseWorld.style.setProperty('--mid-x', (1-caseJourney)*(mobile?13:48) + 'px');
 caseWorld.style.setProperty('--far-x', (1-caseJourney)*6 + 'px');
 caseWorld.style.setProperty('--phone-reveal', caseDirection === 'in' ? smooth((caseJourney-.66)/.3) : 1);
 caseWorld.style.setProperty('--return-blue', caseDirection === 'out' ? smooth((1-caseJourney)/.2) : 0);
}

function playCaseMotion(from, to, duration, done) {
 const begin = performance.now();
 function frame(now) {
  const t = Math.min(1, (now-begin)/duration);
  caseJourney = THREE.MathUtils.lerp(from, to, smooth(t));
  draw();
  if (t < 1) requestAnimationFrame(frame);
  else done();
 }
 requestAnimationFrame(frame);
}

function showCaseStep() {
 const [chapter, subtitle, step] = caseSteps[caseStep];
 caseWorld.dataset.step = step;
 caseCaption.dataset.step = step;
 person.style.backgroundImage = portraits[step];
 for (const page of caseWorld.querySelectorAll('.phone-page')) {
  page.setAttribute('aria-hidden', String(!page.classList.contains(step+'-page')));
 }
 $('#case-chapter').textContent = chapter;
 $('#case-subtitle').textContent = subtitle;
 caseNext.textContent = caseStep === 2 ? '回到讲座' : '继续';
}

caseEntry.addEventListener('click', () => {
 if (state !== 'hall' || caseBusy) return;
 state = 'case-entering';
 caseBusy = true;
 caseDirection = 'in';
 caseStep = 0;
 showCaseStep();
 caseEntry.hidden = true;
 casePortal.hidden = false;
 draw();
 playCaseMotion(0, 1, reduced ? 350 : 3650, () => {
  state = 'case';
  caseBusy = false;
  caseCaption.hidden = false;
  caseNext.disabled = false;
  caseNext.focus({preventScroll:true});
 });
});

caseNext.addEventListener('click', () => {
 if (state !== 'case' || caseBusy) return;
 caseBusy = true;
 caseNext.disabled = true;
 if (caseStep < 2) {
  if (caseStep === 0 && mobile) {
   caseWorld.classList.add('photo-advancing');
   const callPage = caseWorld.querySelector('.call-page');
   callPage.setAttribute('aria-hidden','false');
   caseWorld.querySelector('.photo-page').setAttribute('aria-hidden','true');
   setTimeout(() => {
    caseStep++;
    showCaseStep();
    caseWorld.classList.remove('photo-advancing');
    caseBusy = false;
    caseNext.disabled = false;
    caseNext.focus({preventScroll:true});
   }, reduced ? 240 : 740);
  } else {
   caseStep++;
   showCaseStep();
   setTimeout(() => {
    caseBusy = false;
    caseNext.disabled = false;
    caseNext.focus({preventScroll:true});
   }, reduced ? 240 : 780);
  }
  return;
 }
 state = 'case-returning';
 caseDirection = 'out';
 caseCaption.hidden = true;
 caseWorld.classList.add('returning');
 setTimeout(() => playCaseMotion(1, 0, reduced ? 350 : 3300, () => {
  caseWorld.classList.remove('returning');
  casePortal.hidden = true;
  caseEntry.hidden = true;
  state = 'guide-settling';
  caseBusy = false;
  draw();
  setTimeout(playGuideReminders,reduced ? 80 : 450);

 }), reduced ? 100 : 380);
});


function draw(ms=0){const p=progress,travel=smooth((p-.2)/.8);door.rotation.y = -1.9 * smooth(p / .25);
 const startZ = mobile ? 34 : 37;
 const endZ = mobile ? -1.48 : -1.15;
 const focusZ = -10.8;
 const distance = Math.exp(THREE.MathUtils.lerp(Math.log(startZ - focusZ), Math.log(endZ - focusZ), travel));
 const lateralMove = Math.sin(Math.PI * travel) * (mobile ? .34 : .73);
 const endX = .25 * travel;
 camera.position.set(endX - lateralMove, THREE.MathUtils.lerp(2.22, mobile ? 2.9 : 2.8, travel), focusZ + distance);
 camera.aspect = W / H;
 const initialHeight = (mobile ? 7.9 : 6.1) * (startZ - focusZ) / startZ;
 const finalHeight = mobile ? Math.max(12.5, 6.85 / camera.aspect) : 8.35;
 camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(THREE.MathUtils.lerp(initialHeight, finalHeight, travel) / (2 * distance)));
 camera.lookAt(endX - lateralMove * (1 - travel), camera.position.y, focusZ);
 if (caseJourney > 0) {
  const side = Math.sin(Math.PI * caseJourney) * (mobile ? .64 : 1.2);
  camera.position.x = .25 - side;
  camera.position.y = THREE.MathUtils.lerp(mobile ? 2.9 : 2.8, guideItem ? lectureScreen[2].position.y : 4.12, smooth(caseJourney / .58));
  camera.position.z = THREE.MathUtils.lerp(endZ, -9.94, caseJourney);
  let targetX = .25 - side * .16;
  if (guideItem) {
   const index = [...guideItems.children].indexOf(guideItem.button);
   const columns = mobile ? 2 : 3;
   const dx = (index % columns + .5) / columns - .5;
   const dy = (Math.floor(index / columns) + .5) / (6 / columns) - .5;
   const panel = lectureScreen[2];
   const aim = smooth(caseJourney / .82);
   targetX = THREE.MathUtils.lerp(.25,panel.position.x + dx*5.78*panel.scale.x,aim);
   camera.position.x = targetX - side*.45;
   camera.position.y = THREE.MathUtils.lerp(mobile ? 2.9 : 2.8,panel.position.y - dy*2.75*panel.scale.y,aim);
  }
  camera.lookAt(targetX, camera.position.y, focusZ);
 }
 updateGuideStage();
 camera.updateProjectionMatrix();
 camera.updateMatrixWorld();
 renderer.render(scene, camera);
 updateCaseProjection();

 const k=screen(door.localToWorld(new THREE.Vector3(-2.1,1.75,.3)));hit.style.left=k.x+'px';hit.style.top=k.y+'px';
 const a=screen(new THREE.Vector3(-2.35,4.65,-10.72)),b=screen(new THREE.Vector3(2.85,4.65,-10.72)),center=screen(new THREE.Vector3(.25,4.65,-10.72));title.style.left=center.x+'px';title.style.top=center.y+'px';title.style.fontSize=Math.max(1,Math.abs(b.x-a.x)/6.7)+'px';title.style.visibility=p>.24?'visible':'hidden';const portal=$('#title-portal');if(camera.position.z>.2){const pts=[[-1.33,4.43],[1.33,4.43],[1.33,.04],[-1.33,.04]].map(([x,y])=>screen(new THREE.Vector3(x,y,.2)));portal.style.clipPath='polygon('+pts.map(q=>q.x+'px '+q.y+'px').join(',')+')';}else portal.style.clipPath='none';const verts=[[-2.64,4.43], [0,4.43],[0,0],[-2.64,0]].map(([x,y])=>door.localToWorld(new THREE.Vector3(x,y,.09)).applyMatrix4(camera.matrixWorldInverse));let clipped=[];for(let i=0;i<verts.length;i++){const a=verts[i],b=verts[(i+1)%verts.length],ai=a.z<-.07,bi=b.z<-.07;if(ai)clipped.push(a);if(ai!==bi)clipped.push(a.clone().lerp(b,(-.07-a.z)/(b.z-a.z)));}const coords=clipped.map(v=>{const q=v.clone().applyMatrix4(camera.projectionMatrix);return [(q.x+1)*W/2,(1-q.y)*H/2]});$('#door-clip-path').setAttribute('d',`M0 0H${W}V${H}H0Z`+(coords.length?'M'+coords.map(q=>q.join(' ')).join('L')+'Z':''));
}
function resize(){W=innerWidth;H=$('#frame').clientHeight;mobile=W/H<.85;renderer.setSize(W,H,false);draw();}addEventListener('resize',resize);resize();
entry.addEventListener('click',()=>{if(state!=='black')return;state='revealing';entry.classList.add('gone');setTimeout(()=>{entry.hidden=true;state='door';hit.disabled=false;hint.textContent='轻点金色门把手';hint.classList.add('visible');hit.focus({preventScroll:true});},reduced?220:820)});
hit.addEventListener('click',()=>{if(state!=='door')return;state='entering';opens++;hit.disabled=true;hit.hidden=true;hint.classList.remove('visible');started=performance.now();let duration=reduced?1800:6800;function tick(now){progress=Math.min(1,(now-started)/duration);draw(now);if(progress<1)raf=requestAnimationFrame(tick);else{state='hall';caseEntry.hidden=false;title.setAttribute('role','heading');title.setAttribute('aria-level','1');}}raf=requestAnimationFrame(tick)});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();$('#error').hidden=false;});
window.READY=true;window.h5Debug=()=>({state,opens,progress,caseJourney,caseStep,guideReveal,policePose,policeScale:police.scale.toArray(),completedGuides:completedGuides.size,mobile,handle:hit.getBoundingClientRect().toJSON(),title:title.getBoundingClientRect().toJSON(),police:screen(police.position),camera:camera.position.toArray(),drawCalls:renderer.info.render.calls});window.render=ms=>{progress=THREE.MathUtils.clamp(ms/6800,0,1);draw(ms)};
