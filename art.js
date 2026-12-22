const c=document.querySelector('canvas').getContext('2d')
c.scale(2,2)
const {sin,cos,exp,PI}=Math
function dot(x,y,r,color){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()
}
for(let x=35;x<590;x+=13)for(let y=28;y<390;y+=13)dot(x,y,.65,'#b4c4d4')
dot(416,111,72,'#ff6137')
for(let j=0;j<90;j++){
 const t=j/90
 for(let i=0;i<155;i++){
 const x=34+i*3.48+22*t
 const peak=(m,w)=>exp(-(((x-m)/w)**2))
 const y=220+142*t+32*sin(x/67+t*6)-150*peak(302+82*t,68+25*t)*(1-t)**2-72*peak(475-175*t,67)*(1-t)-65*peak(157,62)*(1-t)+9*sin(x/24+t*10)
 c.fillStyle='#faf9f4';c.fillRect(x-1.8,y,3.7,410-y)
 dot(x,y,1.13+.36*sin(t*6+x/47),'#144ba8')
 }}
const [a,b]=document.querySelectorAll('svg')
for(let i=0;i<44;i++)a.innerHTML+='<ellipse cx="'+(158+i*5.2)+'" cy="120" rx="68" ry="103" transform="rotate('+ (i*3-64)+' '+(158+i*5.2)+' 120)" fill="none" stroke="#2459bc" stroke-width="1.4"/>'
let map=''
for(let i=-400;i<500;i+=14)for(let j=-280;j<280;j+=39){
const road=i%70===6||j===-85
map+='<rect x="'+i+'" y="'+j+'" width="11" height="35" fill="'+(sin(i*j)>0.7?'#f9a36e':'#f9c295')+'"/>'
}
b.innerHTML='<g transform="translate(270 120) rotate(32)">'+map+'<path d="M-206 -300Q-195 -30 -122 80T-110 300M136 -300Q106 -20 158 35T205 300" fill="none" stroke="#ffe5cd" stroke-width="48"/><path d="M-94 110V31H-10V-86H74V-180" fill="none" stroke="#18395f" stroke-width="5"/><circle cx="-94" cy="110" r="10" fill="#18395f"/><circle cx="74" cy="-180" r="10" fill="#18395f"/></g>'
