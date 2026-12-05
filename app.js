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
function plant(x,z,s=1){box(.6*s,.65*s,.6*s,C.cream,x,.325*s,z);for(let j=0;j<7;j++){const a=j*2.4,yy=(1+j%3*.24)*s;rod(new THREE.Vector3(x,.6*s,z),new THREE.Vector3(x+Math.cos(a)*.5*s,yy+.4*s,z+Math.sin(a)*.22*s),.025*s,'#417632');const leaf=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),material(j%2?C.green:'#5ba93c'));leaf.scale.set(.31*s,.12*s,.09*s);leaf.rotation.z=a;leaf.position.set(x+Math.cos(a)*.45*s,yy+.4*s,z+Math.sin(a)*.22*s);root.add(leaf)}}plant(-3.35,-9.8,1.3);plant(3.7,-9.8,1.2);plant(-2.8,1.2,1.5);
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
const lectureLine = $('#lecture-line');
const lectureWarning = $('#lecture-warning');
let warningTimer;
lectureWarning.addEventListener('animationend', event => {
 if (event.target === lectureWarning) {
  lectureWarning.hidden = true;
  if (state === 'guide-intro') playGuideQuestion();
 }
});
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
const guideIntro = '一张快递照片可能露出收件信息。平时填表、装 App、发照片，也都有可以保护信息的地方。';
let guideMode = false;
let guideItem = null;
const guideTopics = [
 ['form','▤','报名表','填写前看用途','先确认谁在收集、用来做什么。只填报名所需的信息，来历不明的表单先别上传证件。',[['校园活动报名','主办方：校园活动组','用途：活动报名'],['证件','核实来历再上传']]],
 ['permission','▣','手机权限弹窗','权限按需开','先看看权限和当前功能有没有关系。领券却要访问通讯录，可以点「不允许」。用不到的权限，可以到手机设置里关闭。',[['领取优惠券','查看活动'],['访问通讯录？','不允许']]],
 ['photo','▰','快递盒和照片','发图前检查','发图前检查面单、票据、证件、二维码和位置。照片里有别人的信息，也记得遮住。',[['发布预览','姓名','手机号','地址']]],
 ['call','☎','来电手机','通过官方渠道核实','对方能报出个人信息，也可能是冒充客服。遇到退款、赔付等通知，自己打开官方 App 核实。密码和验证码别发给别人。',[['陌生来电','自称快递客服'],['官方 App','退款与售后 · 查看进度']]],
 ['device','∩','旧手机和锁','管好账号与设备','重要账号使用不同密码，有条件就开启两步验证。转让旧手机前，先备份、退出账号，再清除设备数据。',[['账号安全','不同密码','两步验证'],['转让旧手机','备份 → 退出账号','清除设备数据']]],
 ['help','⚙','设置和求助','发现异常及时处理','发现信息被滥用，保留截图和记录，联系平台核查。可按情况撤回同意，或依法申请查阅、更正、删除个人信息。发现异常扣款，及时联系银行或支付平台。',[['保存截图','时间 · 对话 · 交易记录'],['平台客服 / 隐私设置','联系平台核查','撤回同意 · 管理个人信息']]]
];

function makeGuideIcon(kind, symbol) {
 const icon = document.createElement('span');
 icon.className = 'guide-icon';
 icon.dataset.kind = kind;
 icon.setAttribute('aria-hidden', 'true');
 icon.textContent = symbol;
 if (kind === 'photo') {
  icon.textContent = '';
  const existingParcel = $('.parcel').cloneNode(true);
  icon.append(existingParcel);
 }
 return icon;
}

for (const topic of guideTopics) {
 const [kind,symbol,object,label,copy,props] = topic;
 const button = document.createElement('button');
 button.className = 'guide-item';
 button.type = 'button';
 button.setAttribute('aria-label', object + '，' + label);
 button.setAttribute('aria-pressed', 'false');
 const icon = makeGuideIcon(kind, symbol);
 const name = document.createElement('span');
 name.textContent = label;
 button.append(icon, name);
 guideItems.append(button);

 // Prepare both versions of each object before the first click.
 const artwork = document.createElement('div');
 artwork.className = 'guide-illustration';
 artwork.dataset.kind = kind;
 const cards = props.map(([heading,...lines]) => {
  const card = document.createElement('div');
  card.className = 'guide-prop';
  card.textContent = heading;
  for (const line of lines) {
   const row = document.createElement('span');
   row.textContent = line;
   if (kind === 'photo') row.className = 'redacted';
   card.append(row);
  }
  return card;
 });
 if (cards.length === 2) artwork.append(cards[0],makeGuideIcon(kind,symbol),cards[1]);
 else artwork.append(makeGuideIcon(kind,symbol),cards[0]);

 button.addEventListener('click', () => {
  if (state !== 'guide-board') return;
  clearTimeout(warningTimer);
  lectureLine.hidden = true;
  guideItem = {button,icon};
  button.setAttribute('aria-pressed','true');
  guideArt.replaceChildren(artwork);
  guideWorld.dataset.kind = kind;
  guideCopy.querySelector('h2').textContent = object + '｜' + label;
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
  });
 });
}

guideBack.addEventListener('click', () => {
 if (state !== 'guide-detail') return;
 state = 'guide-returning';
 guideCopy.hidden = true;
 playCaseMotion(1,0,reduced ? 350 : 2300,() => {
  guidePortal.hidden = true;
  guideBoard.inert = false;
  guideItem.button.setAttribute('aria-pressed','false');
  guideItem.button.focus({preventScroll:true});
  guideItem = null;
  state = 'guide-board';
  draw();
 });
});


function playGuideQuestion() {
 const card = $('#guide-question');
 const words = card.firstElementChild;
 const pieces = [];
 if (!reduced) {
  for (let i = 0; i < 21; i++) {
   const piece = words.cloneNode(true);
   const row = Math.floor(i / 7);
   const col = i % 7;
   piece.style.clipPath = 'inset(' + [row*100/3,(6-col)*100/7,(2-row)*100/3,col*100/7].map(n=>n+'%').join(' ') + ')';
   piece.style.opacity = '0';
   card.append(piece);
   pieces.push({piece,row,col});
  }
 }
 card.hidden = false;
 state = 'guide-question';
 if (!reduced) {
  words.animate([
   {transform:'scale(.76)'},
   {transform:'scale(1.13)'}
  ],{duration:1000,easing:'ease-out',fill:'both'});
 }
 setTimeout(() => {
  openGuideBoard();
  guideBoard.inert = true;
  const duration = reduced ? 180 : 680;
  card.animate(reduced ? [{opacity:1},{opacity:0}] : [{backgroundColor:'#ff842e'},{backgroundColor:'#ff842e',offset:.28},{backgroundColor:'transparent'}],{duration});
  if (!reduced) {
   words.hidden = true;
   for (const {piece,row,col} of pieces) {
    piece.animate([
     {opacity:1,transform:'translate(0,0) scale(1.13)'},
     {opacity:1,offset:.60},
     {opacity:0,transform:'translate('+((col-3)*13)+'vw,'+((row-1)*32 + (col%2)*12 - 6)+'vh) rotate('+((col-3)*14+(row-1)*17)+'deg) scale(1.13)'}
    ],{duration,easing:'ease-out',fill:'both'});
   }
  }
  setTimeout(() => { card.hidden = true; guideBoard.inert = false; },duration-10);
 },reduced ? 850 : 1000);
}

function openGuideBoard() {
 lectureLine.textContent = guideIntro;
 lectureLine.hidden = false;
 guideMode = true;
 for (const screenPart of lectureScreen) screenPart.position.y += .82;
 lectureLine.dataset.side = 'right';
 guideBoard.hidden = false;
 state = 'guide-board';
 draw();
 warningTimer = setTimeout(() => { lectureLine.hidden = true; }, 6200);
}

function updateGuideProjection(corners) {
 if (!guideMode) return;
 const [first,,last] = corners;
 const width = last.x-first.x;
 const height = Math.max(last.y-first.y, mobile ? 182 : 0);
 const topEdge = (first.y+last.y-height)/2;
 Object.assign(guideBoard.style,{
  left:first.x+'px',top:topEdge+'px',width:width+'px',height:height+'px'
 });
 guideBoard.style.opacity = String(1-smooth((caseJourney-.24)/.4));
 if (!guideItem || guidePortal.hidden) return;
 const icon = guideItem.icon.getBoundingClientRect();
 const x = icon.left+icon.width/2;
 const y = icon.top+icon.height/2;
 const reveal = smooth(caseJourney/.84);
 const screenFill = smooth(caseJourney/.72);
 const crossScreen = smooth((caseJourney-.62)/.29);
 const left = THREE.MathUtils.lerp(THREE.MathUtils.lerp(x-icon.width/2,first.x,screenFill),0,crossScreen);
 const right = THREE.MathUtils.lerp(THREE.MathUtils.lerp(x+icon.width/2,last.x,screenFill),W,crossScreen);
 const top = THREE.MathUtils.lerp(THREE.MathUtils.lerp(y-icon.height/2,first.y,screenFill),0,crossScreen);
 const bottom = THREE.MathUtils.lerp(THREE.MathUtils.lerp(y+icon.height/2,last.y,screenFill),H,crossScreen);
 guidePortal.style.clipPath = 'inset('+[Math.max(0,top),Math.max(0,W-right),Math.max(0,H-bottom),Math.max(0,left)].map(n=>n+'px').join(' ')+')';
 guidePortal.style.opacity = String(smooth((caseJourney-.05)/.29));
 const hero = guideArt.querySelector('.guide-icon');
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
 const corners = [[-2.62,5.61], [3.12,5.61], [3.12,2.59], [-2.62,2.59]]
  .map(([x,y]) => screen(new THREE.Vector3(x,y+(guideMode ? .82 : 0),-10.73)));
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
 if (guideMode) title.style.opacity = 0;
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
 clearTimeout(warningTimer);
 lectureWarning.hidden = true;
 lectureLine.hidden = true;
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
  lectureLine.dataset.side = 'left';
  lectureLine.hidden = false;
  draw();
  warningTimer = setTimeout(() => {
   lectureLine.hidden = true;
   lectureWarning.hidden = false;
  }, 2900);
  state = 'guide-intro';
  caseBusy = false;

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
  camera.position.y = THREE.MathUtils.lerp(mobile ? 2.9 : 2.8, guideItem ? 4.94 : 4.12, smooth(caseJourney / .58));
  camera.position.z = THREE.MathUtils.lerp(endZ, -9.94, caseJourney);
  if (guideItem) {
   const buttons = [...guideItems.children];
   const index = buttons.indexOf(guideItem.button);
   const columns = mobile ? 2 : 3;
   const centerOffset = (index % columns + .5) / columns - .5;
   const rowOffset = (Math.floor(index / columns) + .5) / (6 / columns) - .5;
   const aim = Math.sin(Math.PI * caseJourney);
   camera.position.x += centerOffset * (mobile ? 1.5 : 2.6) * aim;
   camera.position.y -= rowOffset * .65 * aim;
  }
  camera.lookAt(.25 - side * .16, camera.position.y, focusZ);
 }
 camera.updateProjectionMatrix();
 camera.updateMatrixWorld();
 renderer.render(scene, camera);
 updateCaseProjection();
 if (!lectureLine.hidden) {
  const leftSide = lectureLine.dataset.side === 'left';
  const mouth = screen(new THREE.Vector3(police.position.x, 2.49, police.position.z));
  const edge = screen(new THREE.Vector3(police.position.x + (leftSide ? -.48 : .48), 2.49, police.position.z));
  const pageGutter = 8;
  const bubbleEdge = edge.x + (leftSide ? -10 : 10);
  const available = leftSide ? bubbleEdge - pageGutter : W - pageGutter - bubbleEdge;
  lectureLine.style.width = Math.min(available, leftSide ? 300 : 370) + 'px';
  lectureLine.style.left = bubbleEdge + 'px';
  const minTop = guideMode ? guideBoard.offsetTop + guideBoard.offsetHeight + 8 : pageGutter;
  const top = THREE.MathUtils.clamp(mouth.y - lectureLine.offsetHeight / 2, minTop, H - lectureLine.offsetHeight - pageGutter);
  lectureLine.style.top = top + 'px';
  lectureLine.style.setProperty('--tail-y', THREE.MathUtils.clamp(mouth.y - top, 12, lectureLine.offsetHeight - 12) + 'px');
 }
 const k=screen(door.localToWorld(new THREE.Vector3(-2.1,1.75,.3)));hit.style.left=k.x+'px';hit.style.top=k.y+'px';
 const a=screen(new THREE.Vector3(-2.35,4.65,-10.72)),b=screen(new THREE.Vector3(2.85,4.65,-10.72)),center=screen(new THREE.Vector3(.25,4.65,-10.72));title.style.left=center.x+'px';title.style.top=center.y+'px';title.style.fontSize=Math.max(1,Math.abs(b.x-a.x)/6.7)+'px';title.style.visibility=p>.24?'visible':'hidden';const portal=$('#title-portal');if(camera.position.z>.2){const pts=[[-1.33,4.43],[1.33,4.43],[1.33,.04],[-1.33,.04]].map(([x,y])=>screen(new THREE.Vector3(x,y,.2)));portal.style.clipPath='polygon('+pts.map(q=>q.x+'px '+q.y+'px').join(',')+')';}else portal.style.clipPath='none';const verts=[[-2.64,4.43], [0,4.43],[0,0],[-2.64,0]].map(([x,y])=>door.localToWorld(new THREE.Vector3(x,y,.09)).applyMatrix4(camera.matrixWorldInverse));let clipped=[];for(let i=0;i<verts.length;i++){const a=verts[i],b=verts[(i+1)%verts.length],ai=a.z<-.07,bi=b.z<-.07;if(ai)clipped.push(a);if(ai!==bi)clipped.push(a.clone().lerp(b,(-.07-a.z)/(b.z-a.z)));}const coords=clipped.map(v=>{const q=v.clone().applyMatrix4(camera.projectionMatrix);return [(q.x+1)*W/2,(1-q.y)*H/2]});$('#door-clip-path').setAttribute('d',`M0 0H${W}V${H}H0Z`+(coords.length?'M'+coords.map(q=>q.join(' ')).join('L')+'Z':''));
}
function resize(){W=innerWidth;H=$('#frame').clientHeight;mobile=W/H<.85;renderer.setSize(W,H,false);draw();}addEventListener('resize',resize);resize();
entry.addEventListener('click',()=>{if(state!=='black')return;state='revealing';entry.classList.add('gone');setTimeout(()=>{entry.hidden=true;state='door';hit.disabled=false;hint.textContent='轻点金色门把手';hint.classList.add('visible');hit.focus({preventScroll:true});},reduced?220:820)});
hit.addEventListener('click',()=>{if(state!=='door')return;state='entering';opens++;hit.disabled=true;hit.hidden=true;hint.classList.remove('visible');started=performance.now();let duration=reduced?1800:6800;function tick(now){progress=Math.min(1,(now-started)/duration);draw(now);if(progress<1)raf=requestAnimationFrame(tick);else{state='hall';caseEntry.hidden=false;title.setAttribute('role','heading');title.setAttribute('aria-level','1');}}raf=requestAnimationFrame(tick)});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();$('#error').hidden=false;});
window.READY=true;window.h5Debug=()=>({state,opens,progress,caseJourney,caseStep,mobile,handle:hit.getBoundingClientRect().toJSON(),title:title.getBoundingClientRect().toJSON(),police:screen(police.position),camera:camera.position.toArray(),drawCalls:renderer.info.render.calls});window.render=ms=>{progress=THREE.MathUtils.clamp(ms/6800,0,1);draw(ms)};
