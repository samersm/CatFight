function buildCity(){
const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(58,1,2,5600),renderer=new T.WebGLRenderer({antialias:true}),view=renderer.domElement
g.replaceWith(view);view.id='game'
function resize(){renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
resize()
let drag=null
view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);drag=e.clientX;if(e.pointerType==='mouse')act('KeyJ')}
view.onpointermove=e=>{if(drag!==null&&view.hasPointerCapture(e.pointerId)){yaw+=(e.clientX-drag)*.007;drag=e.clientX}}
view.onlostpointercapture=()=>{drag=null;keys.KeyJ=false}
scene.background=new T.Color(0x171443);scene.fog=new T.FogExp2(0x423675,.00054)
scene.add(new T.HemisphereLight(0xffeeff,0xb5a6fa,1.75))
let sun=new T.DirectionalLight(0xffeddb,2);sun.position.set(-500,850,460);scene.add(sun)
const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,16,12),cone=new T.ConeGeometry(1,1,4),disc=new T.CircleGeometry(1,40),mats=new Map()
function mat(f,lit=false){let k=f+':'+lit;if(!mats.has(k))mats.set(k,lit?new T.MeshStandardMaterial({color:f}):new T.MeshBasicMaterial({color:f}));return mats.get(k)}
function add(parent,geo,f,x,y,z,w,h,d,lit=false){
let o=new T.Mesh(geo,f.isMaterial?f:mat(f,lit));o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o}
function group(p,x=0,y=0,z=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
let batches=[[],[]],dummy=new T.Object3D()
function brick(x,y,z,w,h,d,f,lit=0,angle=0){dummy.position.set(x,y,z);dummy.rotation.y=angle;dummy.scale.set(w,h,d);dummy.updateMatrix();batches[lit].push([dummy.matrix.clone(),new T.Color(f)])}
function texture(w,h,fn){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t}
let halo=texture(128,128,q=>{let grad=q.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'white');grad.addColorStop(.35,'#ffffff55');grad.addColorStop(1,'#ffffff00');q.fillStyle=grad;q.fillRect(0,0,128,128)})
function light(x,y,z,w,h,f,flat=false){let opt={map:halo,color:f,transparent:true,opacity:.48,depthWrite:false,blending:T.AdditiveBlending}
if(flat)add(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial(opt),x,y,z,w,h,1).rotation.x=-Math.PI/2
else{let a=new T.Sprite(new T.SpriteMaterial(opt));a.position.set(x,y,z);a.scale.set(w,h,1);scene.add(a)}}
let stars=[]
for(let i=0;i<2200;i++)stars.push(Math.random()*7200-3600,Math.random()*2600+160,Math.random()*7200-3600)
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(stars,3));scene.add(new T.Points(geo,new T.PointsMaterial({color:0xffedff,size:4,fog:false})))
add(scene,sphere,new T.MeshBasicMaterial({color:0xfff1c5,fog:false}),370,650,-3200,132,132,132)
brick(0,-7,0,2940,14,2700,'#34365b')
let signs=['مقهى مواء','سوق السمك','رامن','نادي القمر','سوشي','قطط الليل'].map((s,i)=>{
let t=texture(512,128,q=>{q.fillStyle='#171334';q.fillRect(0,0,512,128);q.strokeStyle=q.shadowColor=q.fillStyle=[pink,mint,gold][i%3];q.shadowBlur=12;q.lineWidth=8;q.strokeRect(6,6,500,116);q.font='bold 76px Arial';q.textAlign='center';q.fillText(s,256,86)})
return new T.MeshBasicMaterial({map:t})})
let seed=127
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=-2;i<2;i++)for(let j=-2;j<2;j++){
let X=i*1100+550,Z=j*900+450
brick(X,3,Z,500,6,506,'#636489',1)
for(let u of [-1,1])for(let v of [-1,1]){
let x=X+u*111,z=Z+v*112,n=Math.floor(rand()*6),f=[pink,mint,gold][n%3],h=265+Math.floor(rand()*6)*65
brick(x,h/2,z,218,h,220,['#47406b','#393766','#493568'][n%3],1)
brick(x,h,z,225,8,226,f)
for(let side=0;side<2;side++){
let angle=side?u*Math.PI/2:v===1?0:Math.PI,dx=Math.sin(angle),dz=Math.cos(angle)
function facade(a,b,t,w,l,d,color,lit=0){brick(x+dx*t+dz*a,b,z+dz*t-dx*a,w,l,d,color,lit,angle)}
for(let k=0;k<6;k++){
facade(k*33-82,49,111,29,76,3,k===3?'#282449':n%2?'#ffae83':'#78d5db')
facade(k*33-82,62,114,30,4,3,ink)
for(let y=190;y<h-18;y+=58)facade(k*33-82,y,111,21,32,2,rand()<.43?['#ffcd85','#be9af6','#88cdfa'][n%3]:'#222345')
}
for(let k=0;k<10;k++)facade(k*21-94,98,125,21,15,36,k%2?f:'#251d46',1)
add(scene,new T.PlaneGeometry(),signs[n],x+dx*113,134,z+dz*113,196,49,1).rotation.y=angle
for(let a of [-90,90]){let xx=x+dx*140+dz*a,zz=z+dz*140-dx*a
add(scene,sphere,f,xx,77,zz,10,15,10);light(xx,77,zz,92,92,f)}
light(x+dx*174,.7,z+dz*174,270,270,f,true)
}
}}
for(let i=-14;i<=14;i++)for(let s of [-1,1]){
let h=300+rand()*620
for(let a of [0,1]){
let x=a?s*1880:i*132,z=a?i*132:s*1750
brick(x,h/2,z,128,h,128,'#211b48',1)
for(let y=80;y<h;y+=46)brick(x,y,z,a?130:94,8,a?94:130,rand()>.7?'#bd84ea':'#52568d')
}}
let marks=[]
for(let d of zones){
let x=d.x,z=d.y
for(let s of [-1,1]){
for(let k=-6;k<=6;k++){brick(x+k*29,.2,z+s*197,16,.3,50,'#9293b7');brick(x+s*284,.2,z+k*24,54,.3,13,'#9293b7')}
for(let k=0;k<4;k++){brick(x,.2,z+s*(255+k*54),5,.3,25,gold);brick(x+s*(350+k*54),.2,z,30,.3,5,gold)}
for(let t of [-1,1]){
let a=x+s*302,b=z+t*185
brick(a,69,b,6,138,6,ink);brick(a,137,b,28,7,28,'#ffe6aa');light(a,134,b,112,112,gold);light(a,.9,b,195,195,gold,true)
}}
let mark=add(scene,new T.RingGeometry(140,145,64),mint,x,.55,z,1,1,1);mark.rotation.x=-Math.PI/2;marks.push(mark)
}
batches.forEach((list,i)=>{let mesh=new T.InstancedMesh(cube,mat('white',!!i),list.length);list.forEach(([matrix,color],j)=>{mesh.setMatrixAt(j,matrix);mesh.setColorAt(j,color)});scene.add(mesh)})
const models=new Map(),ring=new T.RingGeometry(.91,1,48),arc=new T.TorusGeometry(1,.033,6,42,5)
function model(a){
let root=group(scene),body=group(root),f=a.fur,cream='#ffedd1',legs=[],arms=[],tail=group(body,0,21,-13)
root.scale.setScalar(a.hero?1.13:a.boss?1.55:.88)
function ball(p,x,y,z,w,h,d,color){return add(p,sphere,color,x,y,z,w,h,d,true)}
ball(body,0,26,0,18,20,15,f);ball(body,0,25,9,13,16,8,cream)
ball(body,0,55,0,27,23,23,f)
for(let s of [-1,1]){
let ear=add(body,cone,f,17*s,75,0,13,26,16,true);ear.rotation.z=-s*.25
add(body,cone,'#f68d8e',17*s,75,6,8,16,10,true).rotation.z=-s*.25
ball(body,10*s,56,21,3.6,5,2,ink);ball(body,10*s,58,23,1,1,1,'white')
ball(body,5*s,48,21,7,5,3,cream)
for(let k of [-1,1])add(body,cube,ink,21*s,48+k*3,18,19,1,1).rotation.z=s*k*.15
legs.push(ball(body,s*10,9,2,8,10,10,cream))
arms.push(ball(body,s*18,26,5,7,11,8,f))
for(let y of [49,57])ball(body,21*s,y,-12,5,2.4,6,'#753e42')
}
ball(body,0,51,25,3,2,2,ink)
for(let i=-1;i<=1;i++)ball(body,i*8,71,-11,3,5,6,'#904135')
ball(body,0,37,0,22,7,19,a.color)
for(let i=0;i<2;i++)add(body,cube,a.color,10+i*7,33-i*5,-26,10,4,31,true).rotation.x=-.3
for(let i=0;i<7;i++)ball(tail,0,i*i*.68,-i*5,5,6,6,i>4?cream:f)
if(a.boss)for(let i=-1;i<=1;i++)add(body,cone,gold,i*9,84,0,9,22,10,true)
add(root,disc,'#201d3d',0,1,0,27,20,1).rotation.x=-Math.PI/2
let bar=group(root,0,96,0)
bar.visible=!a.hero
add(bar,cube,ink,0,0,0,55,8,2)
let hp=add(bar,cube,a.ally?mint:pink,0,0,2,51,4,1)
let warn=add(scene,ring,pink,0,1,0,1,1,1);warn.rotation.x=-Math.PI/2
return {root,body,bar,hp,warn,legs,arms,tail}
}
let swings=[]
function render(){
let sn=Math.sin(yaw),cs=Math.cos(yaw),x=hero.x,z=hero.y,r=cam.aspect<1?315:245
for(let k=5;k<r;k+=5)if(!road(x-sn*k,z+cs*k)){r=k-5;break}
cam.position.set(x-sn*r,133+Math.max(0,195-r)*.42,z+cs*r)
cam.rotation.order='YXZ';cam.rotation.set(-Math.atan2(cam.position.y-60,r+55),-yaw,0)
for(let d of zones)marks[d.i].material=mat(d.own?mint:colors[d.i])
let active=new Set([hero,...allies,...foes.filter(e=>dist(hero,e)<1250)])
for(let [a,o] of models)if(!active.has(a)){scene.remove(o.root,o.warn);models.delete(a)}
for(let a of active){
if(!models.has(a))models.set(a,model(a))
let {root,body,bar,hp,warn,legs,arms,tail}=models.get(a),stride=a.walk?Math.sin(time*15):0
root.position.set(a.x,0,a.y)
root.rotation.y=a.hero?Math.PI-yaw:a.d?Math.atan2(x-a.x,z-a.y):a.angle||0
body.position.y=Math.abs(stride)*4+Math.sin(time*4)
body.rotation.z=a.flash>0?.22:0
body.rotation.y=a.hero&&a.cd>0?Math.sin(a.cd*11)*1.25*(combo%2?1:-1):0
tail.rotation.y=.45*Math.sin(time*4)
for(let i=0;i<2;i++){let s=i?1:-1;legs[i].position.z=2+s*stride*9;arms[i].position.z=a.wind>0||a.cd>.12?16:4-s*stride*6}
bar.quaternion.copy(cam.quaternion);bar.rotateY(-root.rotation.y)
bar.quaternion.setFromAxisAngle(new T.Vector3(0,1,0),-root.rotation.y).multiply(cam.quaternion)
hp.scale.x=a.hero?0:51*a.hp/a.max
warn.visible=a.wind>0
if(warn.visible){warn.position.set(a.x,1.4,a.y);warn.scale.setScalar(a.boss?115:73)}
}
while(swings.length<fx.length)swings.push(add(scene,arc,gold,0,0,0,1,1,1))
swings.forEach((o,i)=>{let v=fx[i];o.visible=!!v;if(v){o.material=mat(v.f);o.position.set(v.x,28,v.y);o.scale.setScalar(v.r*(1-v.t*2));o.rotation.set(Math.PI/2+.14,0,v.t*23)}})
renderer.render(scene,cam)
}
return {resize,render}
}
