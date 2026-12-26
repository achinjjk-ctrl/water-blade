
const $=i=>document.getElementById(i),cv=$('c'),x=cv.getContext('2d'),img=new Image();
const F=[[0, 0, 117, 138, 72, 107], [160, 0, 112, 115, 82, 106], [320, 0, 139, 121, 68, 108], [480, 0, 99, 75, 69, 66], [640, 0, 103, 75, 83, 66], [800, 0, 108, 75, 83, 66], [960, 0, 108, 75, 84, 66], [1120, 0, 115, 90, 71, 81], [1280, 0, 155, 90, 67, 81], [1440, 0, 110, 99, 55, 91], [1600, 0, 125, 95, 68, 78], [1760, 0, 120, 106, 57, 92], [1920, 0, 132, 92, 102, 80]];
const ANIM={idle:[3,4],run:[3,4,5,6],atk:[0,1,2],whirl:[7,8,9],dash:[10,11,12]};
let ox=0,oy=0,V=1100,G=850,VX=[];
const fresh=()=>({team:[0],lv:1,xp:0,wave:1,best:1,coin:0,gem:100,atk:0,hpu:0,gift:0,books:3,inv:[],hero:[0,1,2,3,4,5,6,7,8,9,10,11].map(()=>({lv:1,eq:[null,null,null],awk:false}))});
let S=fresh(),sel=0,armReset=false;
const IT=[['🗡️','ดาบ','atk',16,'พลังโจมตี'],['🛡️','เกราะ','def',10,'ป้องกัน'],['👢','รองเท้า','spd',4,'สปีด'],['📿','สร้อย','hp',200,'เลือด']];
const itemName=o=>`${IT[o.t][0]} ${IT[o.t][1]} ${'★'.repeat(o.r)}`,itemInfo=o=>`${IT[o.t][4]} +${IT[o.t][3]*o.r}`;
function drop(){const o={t:Math.random()*4|0,r:Math.random()<.1?3:Math.random()<.35?2:1};if(S.inv.length<30){S.inv.push(o);return o}}
function stat(h){const d=S.hero[h.i],g=1+.1*(d.lv-1),r={hp:h.base.hp*g+S.hpu*300,atk:h.base.atk*g+S.atk*20,def:h.base.def*g,spd:h.base.spd+d.lv-1};const seen=new Set();for(const o of d.eq)if(o&&!seen.has(o.t)){seen.add(o.t);r[IT[o.t][2]]+=IT[o.t][3]*o.r}const bl=HS.includes(h)?HS.reduce((t,o)=>t+(o.bless||0),0):0;r.hp*=1+bl;r.def*=1+bl+(h.selfDef||0);r.atk*=1+bl+(h.bf>0?.4:0)+HS.reduce((t,o)=>t+(o.hp>0&&o.team||0),0)+(lead===h&&h.lead||0);if(HS.includes(h)){if(h.dark)r.atk*=2;else if(HS.some(o=>o.dark&&o.hp>0))r.atk*=.7}const L=HS.includes(h)&&HS.find(o=>o.tm40);if(L){r.hp*=1.4;if(L.hp>0){r.atk*=1.4;r.def*=1.4;r.spd*=1.4}}r.atk*=1+.1*(h.rv||0);if(HS.includes(h))r.def+=HS.reduce((t,o)=>t+(o.hp>0&&o.teamDef||0),0);for(const k in r)r[k]=Math.round(r[k]);return r}
function validItem(o){return !!o&&typeof o==='object'&&!!IT[o.t]&&[1,2,3].includes(o.r)}
function num(v,d,min,max){return typeof v==='number'&&isFinite(v)?Math.min(max,Math.max(min,Math.floor(v))):d}
function loadSave(){try{const d=JSON.parse(localStorage.getItem('wblade'));if(!d||typeof d!=='object')return;const f=fresh();
f.lv=num(d.lv,1,1,9999);f.xp=num(d.xp,0,0,1e12);f.wave=num(d.wave,1,1,99999);f.best=num(d.best,1,1,99999);f.coin=num(d.coin,0,0,1e15);f.gem=num(d.gem,100,0,1e15);f.atk=num(d.atk,0,0,99999);f.hpu=num(d.hpu,0,0,99999);f.gift=d.gift?1:0;f.books=num(d.books,3,0,1e9);f.best=Math.max(f.best,f.wave);
f.team=(Array.isArray(d.team)?[...new Set(d.team)].filter(x=>Number.isInteger(x)&&x>=0&&x<12):[]).slice(0,5);if(!f.team.length)f.team=[0];
f.inv=(Array.isArray(d.inv)?d.inv:[]).filter(validItem).slice(0,30);
f.hero.forEach((x,i)=>{const s=Array.isArray(d.hero)?d.hero[i]:null;if(!s||typeof s!=='object')return;x.lv=num(s.lv,1,1,80);x.awk=!!s.awk;x.v2=!!s.v2;x.eq=[0,1,2].map(k=>validItem(s.eq&&s.eq[k])?s.eq[k]:null)});
S=f}catch(e){}}
loadSave();
const save=()=>{try{const v=JSON.stringify(S);localStorage.setItem('wblade',v);window.onGameSave&&onGameSave(v)}catch(e){}};
setInterval(save,8000);addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});

let E=[],FX=[],paused=false,spd=1,wait=0,T=0,banner='',bt=0;
const imgYuji=new Image(),imgAwk=new Image(),img5=new Image(),imgToji=new Image(),imgMiko=new Image(),imgDark=new Image(),imgV2=new Image(),imgSusu=new Image(),imgEmi=new Image(),imgKaku=new Image(),imgKira=new Image(),imgYA=new Image(),imgBoss=new Image(),img4=new Image(),img3=new Image(),img2=new Image(),F2=[[6, 7, 123, 148, 66, 143], [147, 24, 105, 121, 60, 117], [264, 19, 126, 126, 65, 122], [387, 29, 133, 116, 63, 112], [523, 45, 148, 103, 50, 101], [679, 48, 140, 91, 56, 89], [815, 29, 91, 125, 49, 121], [9, 161, 152, 103, 75, 52], [157, 170, 118, 94, 59, 46], [257, 165, 136, 100, 67, 50], [391, 172, 138, 102, 68, 50], [521, 173, 218, 96, 109, 48], [738, 167, 179, 109, 90, 54], [6, 323, 137, 134, 72, 130], [162, 357, 151, 101, 69, 97], [288, 287, 204, 178, 96, 172], [483, 287, 225, 179, 84, 174], [705, 289, 213, 179, 75, 174], [7, 471, 276, 134, 134, 126], [285, 468, 211, 137, 93, 131], [498, 479, 208, 119, 96, 115], [713, 474, 203, 128, 100, 123]];
const FAWK=[[17,32,155,205,77,205],[192,29,157,206,78,206],[369,29,165,203,82,203],[556,35,175,197,87,197],[745,35,255,200,127,200],[930,8,240,220,120,220],[1178,35,153,200,76,200],[1359,50,159,183,79,183],[10,265,245,180,122,180],[258,258,180,205,90,205],[395,250,265,215,132,215],[630,250,250,215,125,215],[870,245,330,220,165,220],[1180,255,180,210,90,210],[1330,255,200,215,100,215],[10,500,185,235,92,235],[225,490,240,245,120,245],[465,500,285,235,142,235],[765,500,335,235,167,235],[1070,480,220,255,110,255],[1280,475,250,270,125,270],[10,770,480,235,240,235],[495,770,310,235,155,235],[860,775,170,190,85,190],[1005,780,300,225,150,225],[1300,775,230,235,115,235]];
const AWK_RASSI={bonus:{hp:300,atk:350,def:60,spd:300},img:imgAwk,F:FAWK,H:122,ref:0,rank:'UR',pn:'เทพเจ้าสายฟ้า',desc:'การโจมตีทุกครั้งชิ่งสายฟ้าไปโดนศัตรูอีกตัว ทำดาเมจ 20% ของดาเมจหลัก',bounce:.2,dr:0,A:{idle:[0],run:[1,2,3,2],atk:[3,4]},SK:[{n:'สายฟ้าถล่ม',cd:10,first:6,a:[15,16,17,18,19],m:5,all:true,s:'whirl',boom:20,bk:1.15,nh:2}]};
const AWK_DARK={bonus:{hp:3500,atk:400,def:20,spd:100},img:imgDark,F:[[0, 0, 87, 220, 41, 217], [91, 0, 135, 192, 67, 190], [230, 0, 188, 190, 86, 187], [422, 0, 176, 228, 99, 227], [602, 0, 236, 203, 118, 191], [842, 0, 148, 254, 73, 252], [0, 258, 156, 274, 62, 271], [160, 258, 196, 275, 101, 264], [360, 258, 276, 311, 133, 296], [640, 258, 122, 245, 70, 245]],H:122,ref:0,rank:'UR+',nm:'ไนไก(มืด)',dark:1,dr:0,pn:'ความสิ้นหวัง',desc:'ความสิ้นหวัง: พลังโจมตีของเพื่อนร่วมทีม -30% แต่ของตัวเอง +100%',A:{idle:[0],run:[1,2],atk:[1,2,3]},SK:[{n:'วังวนสิ้นหวัง',cd:12,first:5,a:[5,6,7,8,4],m:7,all:true,s:'whirl',again:.5,txt:'วังวนสิ้นหวัง: ศัตรูทุกตัว 700% ของพลังโจมตี ทุก 12 วิ · ถ้าฆ่าได้ มีโอกาส 50% ปล่อยซ้ำทันที'}]};
const AWK_V2={bonus:{hp:4000,atk:500,def:10,spd:50},img:imgV2,F:[[0, 0, 161, 248, 89, 226], [165, 0, 160, 236, 79, 232], [329, 0, 161, 238, 78, 230], [494, 0, 190, 232, 102, 209], [688, 0, 247, 257, 118, 236], [0, 261, 178, 324, 90, 323], [182, 261, 167, 343, 88, 314], [353, 261, 256, 332, 110, 299], [613, 261, 320, 351, 185, 331]],H:132,ref:0,rank:'UR+',nm:'ไนไก v2',tm40:1,allyHeal:.3,dr:0,pn:'ผู้นำโตมัน',desc:'ผู้นำโตมัน: ทั้งทีมค่าสถานะ +40% และดูดเลือด +20% · การโจมตีของตัวเองฮีลเพื่อนแต่ละตัว 30% ของดาเมจ',A:{idle:[0],run:[1,2],atk:[1,2,3]},SK:[{n:'โตมันบุกกลางวง',cd:12,first:5,a:[5,6,7,8,4],m:6,all:true,s:'whirl',mid:1,dur:1.2,shield:3,txt:'โตมันบุกกลางวง: ศัตรูทุกตัว 600% และให้โล่ทั้งทีม 300% ของพลังโจมตี 10 วิ ทุก 12 วิ'}]};
const AWK_YUJI={bonus:{hp:4900,atk:765,def:-25,spd:195},img:imgYA,F:[[0, 0, 122, 135, 65, 133], [126, 0, 160, 127, 69, 124], [290, 0, 185, 130, 72, 127], [479, 0, 262, 183, 80, 178], [745, 0, 148, 155, 64, 152], [897, 0, 118, 142, 60, 139], [1019, 0, 131, 187, 52, 135], [1154, 0, 164, 148, 86, 144], [1322, 0, 167, 148, 89, 146], [1493, 0, 193, 217, 87, 145], [1690, 0, 298, 188, 72, 136], [1992, 0, 334, 223, 125, 195], [2330, 0, 281, 218, 102, 200], [2615, 0, 329, 222, 149, 202], [2948, 0, 600, 338, 300, 338]],H:122,ref:0,rank:'UR+',dr:0,cut1:1,pn:'คมเลือด',desc:'ทุกการโจมตีติดแผลเลือดไหล 1% ของเลือดสูงสุดศัตรู ทุก 2 วิ จนตาย (ไม่ซ้อนทับ)',A:{idle:[0],run:[1,0],atk:[0,1,2]},SK:[{n:'กรงคมเลือด',cd:12,first:5,a:[5,6,8,9,13],m:10,many:8,fx:14,all:true,s:'whirl',dur:1.3,txt:'กรงคมเลือด: ศัตรูทุกตัว 1000% ของพลังโจมตี (ถ้าเกิน 3 ตัว เหลือ 800%) ทุก 12 วิ'}]};
const FYUJI=[[25,25,150,183,75,183],[200,25,145,183,72,183],[365,25,155,183,77,183],[565,25,160,183,80,183],[760,35,250,173,125,173],[1085,55,225,153,112,153],[1340,60,165,148,82,148],[25,260,180,145,90,145],[270,270,195,135,97,135],[495,275,195,125,97,125],[690,280,170,120,85,120],[955,270,265,135,132,135],[1280,230,245,175,122,175],[35,425,150,195,75,195],[230,460,190,160,95,160],[475,430,165,190,82,190],[750,430,165,180,82,180],[925,455,185,145,92,145],[1200,470,305,120,152,120],[20,615,245,195,122,195],[275,645,215,160,107,160],[495,600,265,210,132,210],[800,640,290,170,145,170],[1105,605,425,215,212,215],[25,835,235,175,117,175],[260,835,240,165,120,165],[510,850,270,155,135,155],[855,855,165,150,82,150],[1065,845,225,160,112,160]];
const YUJI_DEF={n:'ยูจิ',rank:'SSR',base:{hp:2100,atk:135,def:55,spd:105},awk:AWK_YUJI,H:122,ref:0,img:imgYuji,F:FYUJI,am:1,hm:1,spd:1,dr:.1,allyDr:.05,guard:1,pn:'ยืนหยัด',desc:'ลดดาเมจที่ได้รับ 10% ลดดาเมจที่เพื่อนได้รับอีก 5% และป้องกันการตายครั้งแรกในแต่ละคลื่น 2 เทิร์น',A:{idle:[0],run:[7,8,9],atk:[3,4]},SK:[{n:'หมัดแบล็กแฟลช',cd:9,first:5,a:[19,20,21,22],m:4.6,all:false,s:'whirl',boom:23,bk:1,blk:2}]};
const ALL=[
{n:'ดาบสายน้ำ',rank:'SR',base:{hp:1800,atk:110,def:40,spd:110},awk:null,x:235,dy:0,H:118,ref:3,stackAtk:1,img,F,am:1,hm:1,spd:1,pn:'ตีเร็ว',desc:'ฟันเร็วขึ้นชั้นละ 5% สูงสุด 10 ชั้น',A:{idle:[3],run:[3,4,5,6],atk:[0,1,2]},
SK:[{n:'วังวนคลื่น',cd:6,first:3,a:[7,8,9],m:1,all:true,s:'whirl'},{n:'พุ่งตัดสายธาร',cd:11,first:7,a:[10,11,12],m:2.2,s:'dash',dash:true}]},
{n:'ดาบเงาจันทรา',rank:'SSR',base:{hp:2200,atk:140,def:60,spd:90},awk:null,x:95,dy:0,H:130,ref:0,img:img2,F:F2,am:1.3,hm:1.2,spd:.75,pn:'ดูดเลือด 8%',ls:.08,desc:'ดูดเลือด 8% ของดาเมจ',A:{idle:[0],run:[1,3,5,3],atk:[1,2,3,4]},
SK:[{n:'คลื่นจันทร์เสี้ยว',cd:7,first:4,a:[13,14,3,4],m:1.1,all:true,s:'dash',wave:[7,8,9,10,11]},{n:'ระเบิดเงามืด',cd:13,first:9,a:[15,16,17,18,19,20],m:1.8,all:true,s:'whirl',boom:21}]},
{n:'รัสซี่',rank:'SSR',base:{hp:2000,atk:130,def:50,spd:100},awk:AWK_RASSI,dr:.1,H:122,ref:0,img:img3,F:[[6, 21, 97, 121, 51, 117], [114, 24, 95, 115, 43, 113], [219, 31, 106, 108, 54, 106], [333, 35, 107, 104, 54, 102], [454, 25, 236, 114, 53, 112], [685, 30, 138, 109, 46, 107], [824, 36, 91, 103, 44, 101], [5, 336, 121, 97, 55, 93], [131, 321, 138, 113, 70, 110], [280, 303, 174, 139, 86, 135], [460, 300, 160, 144, 80, 137], [620, 300, 157, 145, 70, 139], [770, 295, 148, 152, 82, 146], [12, 467, 304, 138, 123, 133], [309, 465, 169, 140, 72, 132], [727, 455, 191, 149, 92, 145]],pn:'ยางยืด',desc:'ยางยืด ลดดาเมจจากทุกอย่าง 10%',A:{idle:[0],run:[1,3],atk:[1,2,3,4]},
SK:[{n:'หมัดยางยืดถล่ม',cd:10,first:6,a:[7,8,9,10,11,12,13,14],m:2.5,all:true,s:'whirl',boom:15}]},
{n:'คันจิ',rank:'SSR',base:{hp:2100,atk:136,def:48,spd:105},awk:null,ls:.1,aura:.05,H:108,ref:0,img:img4,F:[[15, 22, 88, 84, 37, 81], [114, 30, 77, 75, 34, 73], [219, 30, 75, 75, 37, 73], [333, 32, 103, 74, 33, 72], [450, 32, 125, 74, 34, 72], [574, 29, 159, 77, 45, 75], [741, 32, 125, 74, 42, 72], [879, 36, 84, 70, 34, 68], [12, 252, 109, 82, 43, 79], [127, 254, 100, 80, 44, 77], [232, 256, 99, 78, 32, 73], [334, 243, 142, 94, 73, 87], [484, 209, 276, 131, 118, 127], [756, 201, 216, 152, 91, 145], [6, 345, 295, 135, 127, 129], [305, 362, 210, 119, 86, 116], [530, 345, 241, 136, 122, 133], [778, 380, 185, 102, 78, 99]],pn:'จิตใจบริสุทธิ์',desc:'จิตใจบริสุทธิ์ ดูดเลือด 10% และมอบดูดเลือด 5% ให้เพื่อนทุกตัว',A:{idle:[0],run:[1,3],atk:[1,2,4,5,7]},
SK:[{n:'มังกรวารี',cd:11,first:5,a:[8,9,10,11,12,13,14,15],m:3,all:true,s:'whirl',boom:16}]},
{n:'ไนไก',rank:'UR',base:{hp:2000,atk:300,def:50,spd:300},awk:AWK_DARK,awk2:AWK_V2,team:.2,lead:.1,H:126,ref:0,img:img5,F:[[24, 18, 85, 140, 47, 138], [149, 29, 95, 130, 52, 127], [279, 37, 94, 120, 45, 118], [401, 33, 114, 124, 58, 122], [523, 31, 142, 124, 62, 122], [669, 42, 115, 110, 60, 108], [803, 42, 100, 113, 52, 110], [13, 396, 100, 84, 44, 83], [110, 401, 158, 88, 94, 86], [271, 401, 157, 88, 80, 85], [419, 360, 302, 133, 100, 126], [698, 365, 218, 132, 76, 122], [3, 510, 166, 94, 72, 91]],pn:'เกียรติยศของโตมัน',desc:'เกียรติยศของโตมัน พลังโจมตีทั้งทีม +20% และถ้าได้เริ่มก่อน ตัวเองได้เพิ่มอีก +10%',A:{idle:[0],run:[1,5],atk:[1,2,3,4,5]},
SK:[{n:'ลูกเตะสังหาร',cd:10,first:3,a:[7,8,9,10,11,12],m:7,s:'dash',dash:true}]},YUJI_DEF,
{n:'โทจิน',rank:'UR+',base:{hp:6000,atk:600,def:80,spd:400},awk:null,H:132,ref:0,img:imgToji,F:[[0, 0, 111, 223, 52, 215], [115, 0, 162, 294, 67, 262], [281, 0, 178, 288, 82, 262], [463, 0, 169, 280, 88, 248], [636, 0, 168, 274, 86, 248], [808, 0, 127, 259, 62, 241], [0, 298, 150, 312, 75, 276], [154, 298, 149, 320, 80, 276], [307, 298, 169, 293, 83, 273], [480, 298, 299, 303, 137, 273], [783, 298, 187, 316, 91, 272]],am:1,hm:1,spd:1,pierce:1,pn:'พรจากเทพ',desc:'พรจากเทพ: การโจมตีมองข้ามป้องกันของศัตรูทั้งหมด · สกิลติดห้ามฟื้นฟู 4 เทิร์น และเลือดไหล 2% ของเลือดสูงสุดศัตรูทุก 1 วิ นาน 3 วิ',A:{idle:[0],run:[1,2],atk:[1,2,3]},
SK:[{n:'โซ่สังหารเทพ',cd:15,first:4,a:[6,7,8,9,10,4],m:9.2,all:false,s:'whirl',dash:true,nh:4,bleed:3}]},
{n:'มิโกะ',rank:'SSR',base:{hp:1900,atk:150,def:55,spd:120},awk:null,H:128,ref:0,img:imgMiko,F:[[0, 0, 89, 209, 45, 208], [93, 0, 110, 197, 49, 194], [207, 0, 127, 192, 46, 190], [338, 0, 120, 200, 47, 198], [462, 0, 115, 198, 46, 193], [581, 0, 124, 205, 53, 199], [709, 0, 158, 224, 64, 217], [0, 228, 227, 252, 104, 232], [231, 228, 253, 283, 123, 265], [488, 228, 231, 241, 96, 238], [723, 228, 101, 226, 53, 224]],am:1,hm:1,spd:1,bless:.1,selfDef:.3,healer:1,pn:'พรศักดิ์สิทธิ์',desc:'ทีมได้พลังโจมตี ป้องกัน และเลือด +10% ตัวเองป้องกัน +30% · โจมตีปกติเป็นการฮีล 2 คนที่เลือดเหลือน้อยสุด 100% ของพลังโจมตี',A:{idle:[0],run:[1,2],atk:[1,2,3,4]},
SK:[{n:'คำอธิษฐานเสริมพลัง',cd:20,first:5,a:[4,5,6,7,8,9],buff:.4,s:'level',txt:'คำอธิษฐานเสริมพลัง: เพื่อนที่พลังโจมตีสูงสุด โจมตี +40% 2 เทิร์น ทุก 20 วิ'}]},
{n:'สุสุ',rank:'SS',base:{hp:4000,atk:400,def:50,spd:300},awk:null,H:112,ref:0,img:imgSusu,F:[[0, 0, 187, 186, 94, 181], [191, 0, 175, 184, 77, 181], [370, 0, 254, 213, 64, 210], [628, 0, 220, 172, 91, 161], [0, 217, 169, 170, 76, 166], [173, 217, 204, 277, 109, 273], [381, 217, 226, 269, 85, 265], [611, 217, 292, 247, 151, 238]],am:1,hm:1,spd:1,undying:1,pn:'ไม่มีวันตาย',desc:'ระดับลับ · ไม่มีวันตาย: ถ้าล้ม และยังมีเพื่อนในทีมรอดอยู่ จะฟื้นด้วยเลือดเต็มเมื่อเริ่มเทิร์นใหม่ และพลังโจมตี +10% ต่อครั้ง (สูงสุด +100%)',A:{idle:[0],run:[0,1],atk:[0,1,2]},
SK:[{n:'ย้อนเวลา',cd:12,first:5,a:[4,5,6,7],m:6.66,all:false,s:'dash',dash:true,dur:1.1,rewind:1500,twice:1,txt:'ย้อนเวลา: ฟื้น 1500 ล้างดีบัฟ แล้วพุ่งตีเป้าเดียว 666% ทำซ้ำอีก 1 รอบถ้าเป้ายังไม่ตาย ทุก 12 วิ'}]},
{n:'เอมิเลีย',rank:'SSR',base:{hp:4000,atk:400,def:50,spd:200},awk:null,H:148,ref:0,img:imgEmi,F:[[0, 0, 144, 278, 90, 248], [148, 0, 183, 277, 90, 245], [335, 0, 190, 277, 81, 245], [529, 0, 207, 286, 99, 254], [740, 0, 186, 322, 99, 278], [0, 326, 232, 323, 120, 273], [236, 326, 230, 323, 116, 279], [470, 326, 274, 323, 144, 276], [748, 326, 172, 146, 86, 140], [0, 653, 140, 146, 70, 140], [144, 653, 90, 78, 45, 72]],am:1,hm:1,spd:1,freeze:.2,pn:'น้ำแข็ง',desc:'การโจมตีมีโอกาส 20% แช่แข็งศัตรู ขยับไม่ได้ 1 เทิร์น',A:{idle:[0],run:[1,3],atk:[1,2,3]},
SK:[{n:'พายุผลึกน้ำแข็ง',cd:12,first:5,a:[4,5,6,7],m:7,all:true,s:'whirl',boom:8,bk:3.6,dur:1.1}]},
{n:'คากุ',rank:'SSR',base:{hp:4000,atk:400,def:40,spd:220},awk:null,H:128,ref:0,img:imgKaku,F:[[0, 0, 154, 188, 80, 187], [158, 0, 140, 191, 71, 189], [302, 0, 171, 143, 91, 142], [477, 0, 191, 134, 82, 131], [672, 0, 155, 222, 73, 171], [831, 0, 188, 153, 94, 150], [1023, 0, 202, 186, 95, 181], [1229, 0, 247, 185, 62, 182], [1480, 0, 286, 208, 119, 195], [1770, 0, 374, 184, 67, 173], [2148, 0, 295, 187, 99, 183], [2447, 0, 245, 186, 116, 177]],am:1,hm:1,spd:1,selfShield:1,teamDef:10,pn:'เกราะค้อน',desc:'ได้โล่ 100% ของดาเมจที่ทำได้ (สะสมได้ แต่ละก้อนอยู่ 3 วิ) · ทั้งทีมป้องกัน +10',A:{idle:[0],run:[0,2],atk:[1,4,3]},
SK:[{n:'ค้อนทลายเกราะ',cd:10,first:5,a:[5,6,11,9,8],m:3,all:true,s:'whirl',cut:50,dur:1.2,txt:'ค้อนทลายเกราะ: ศัตรูทุกตัว 300% ของพลังโจมตี และลดป้องกันลง 50 ทุก 10 วิ'}]},
{n:'คิระ',rank:'SS',base:{hp:5000,atk:100,def:60,spd:300},awk:null,H:128,ref:0,img:imgKira,F:[[0, 0, 74, 200, 38, 198], [78, 0, 116, 178, 58, 175], [198, 0, 130, 190, 48, 188], [332, 0, 233, 186, 85, 184], [569, 0, 174, 166, 78, 159], [747, 0, 188, 184, 88, 181], [939, 0, 109, 132, 58, 132], [1052, 0, 168, 196, 85, 194], [1224, 0, 164, 204, 89, 202], [1392, 0, 118, 140, 61, 139]],am:1,hm:1,spd:1,eyes:1,pn:'ดวงตายมทูต',desc:'ดวงตายมทูต: ศัตรูทำดาเมจลดลง 30% ฟื้นฟูลดลง 50% สปีดและป้องกันลดลง 30% (ขณะคิระยังรอด)',A:{idle:[0],run:[0,1],atk:[1,2,3]},
SK:[{n:'สั่งประหาร',cd:10,first:5,a:[1,6,7,9,2],s:'whirl',exec:1,txt:'สั่งประหาร: กำจัดมอนสเตอร์ 1 ตัวทันที และห้ามคืนชีพ (ใช้กับบอสไม่ได้) ทุก 10 วิ'}]}];
let HS=[];const SLOT=[[235,0],[95,0],[165,-125],[65,-250],[240,-250],[300,-125]];
ALL.forEach((h,i)=>{h.i=i;h.rec={dmg:0,heal:0,shield:0,taken:0};[h.x,h.dy]=SLOT[i]||SLOT[0];h.k=h.H/h.F[h.ref][5]});
let queue=[],gap=0,lead=null;
const reset=()=>HS.forEach((h,j)=>Object.assign(h,{hp:hmax(h),st:null,t:0,cd:j*.4,stk:0,last:0,gu:false,imm:0,bf:0,used:false,rv:0,rep:false,sh:0,shT:0,own:[],q:h.SK.map(k=>k.first)}));
const hmax=h=>stat(h).hp;
const eyes=()=>HS.some(o=>o.eyes&&o.hp>0),edef=e=>Math.round(e.def*(eyes()?.7:1));
const shd=h=>(h.sh||0)+(h.own||[]).reduce((t,o)=>t+o.v,0);
let AC,OUT,NB,mute=false,step=0;const last={};
function tone(f,d,type,v,f2,at=0){const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(OUT);o.start(t);o.stop(t+d)}
function noise(d,f,f2,v,at=0){const t=AC.currentTime+at,n=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();n.buffer=NB;q.type='bandpass';q.Q.value=1.2;q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.25);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(q).connect(g).connect(OUT);n.start(t);n.stop(t+d)}
const SFX={
atk:()=>noise(.18,900,4500,.5),
whirl:()=>{for(let i=0;i<3;i++)noise(.25,500,3000,.6,i*.13);tone(300,.5,'sine',.2,900)},
dash:()=>{noise(.45,6000,400,.9);tone(900,.35,'sawtooth',.12,90)},
hit:()=>{tone(180,.09,'square',.15,60);noise(.06,2000,800,.3)},
hurt:()=>tone(140,.18,'sawtooth',.2,70),
coin:()=>{tone(988,.08,'square',.1);tone(1319,.18,'square',.1,0,.08)},
level:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,'square',.13,0,i*.09)),
boss:()=>[0,.25,.5].forEach(a=>tone(110,.22,'sawtooth',.3,80,a)),
lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,.3,'triangle',.25,0,i*.18)),
click:()=>tone(660,.05,'square',.08)};
function sfx(n){if(!AC||mute||document.hidden)return;const t=AC.currentTime;if(t-(last[n]||0)<.07)return;last[n]=t;SFX[n]()}
const MEL=[62,0,65,67,69,0,67,65,62,0,60,62,65,0,0,0,69,0,72,74,72,0,69,67,65,0,67,65,62,0,0,0],hz=m=>440*Math.pow(2,(m-69)/12);
function music(){if(!AC||mute||document.hidden)return;const i=step++%32,m=MEL[i];if(m)tone(hz(m),.45,'triangle',.11);if(i%4==0)tone(hz([38,38,41,36][i/8|0]),.6,'sine',.22);if(i%8==4)noise(.05,7000,5000,.12)}
function startAudio(){if(AC){if(AC.state!='running')AC.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();OUT=AC.createGain();OUT.gain.value=.6;OUT.connect(AC.destination);NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setInterval(music,230)}
addEventListener('pointerdown',startAudio);addEventListener('keydown',startAudio);
document.addEventListener('click',e=>{if(!e.target.closest('button'))return;startAudio();if(e.target.closest('#snd')){mute=!mute;$('snd').textContent=mute?'🔇':'🔊';if(OUT)OUT.gain.value=mute?0:.6}sfx('click')});
let raid=false;
function startRaid(){raid=true;VX=[];FX=[];queue=[];lead=null;wait=0;gap=0;reset();HS.forEach(o=>o.rec={dmg:0,heal:0,shield:0,taken:0});E=[{x:700,y:G,off:0,hp:100000,m:100000,boss:true,raid:1,def:100,atk:500,dr:0,age:0,regen:0,rt:0,cd:2,hit:0}];say('เรดบอส: มโหรากาฬ');sfx('boss')}
function endRaid(s){raid=false;E=[];VX=[];queue=[];say(s);wait=1.8}
function spawn(){queue=[];lead=null;const boss=S.wave%5==0,n=boss?1:1+Math.min(2,S.wave%5);E=[];
for(let i=0;i<n;i++){const h=Math.round((boss?2600:500)*Math.pow(1.12,S.wave-1));E.push({x:600+i*80,y:G,off:(i%2)*34,hp:h,m:h,boss,def:S.wave>20?(S.wave-20)*10*(boss?2:1):0,regen:boss&&S.wave>30?.01:0,rt:0,cd:1.5+i*.4,hit:0})}
if(boss){say('บอสปรากฏตัว!');sfx('boss')}}
const say=s=>{banner=s;bt=1.8};
const text=(s,px,py,c,z=18)=>FX.push({s,x:px,y:py,c,z,t:.8});
function fitSprite(c,h,crop=.62,pad=2){const x2=c.getContext('2d');x2.clearRect(0,0,c.width,c.height);x2.imageSmoothingEnabled=false;
const f=h.F[h.ref],sh=Math.round(f[3]*crop),s=Math.min((c.width-pad*2)/f[2],(c.height-pad*2)/sh),w=f[2]*s,hh=sh*s;
x2.drawImage(h.img,f[0],f[1],f[2],sh,(c.width-w)/2,c.height-pad-hh,w,hh)}
function applyAwk(h,on){if(!h.orig)h.orig={base:{...h.base},img:h.img,F:h.F,A:h.A,SK:h.SK,rank:h.rank,pn:h.pn,desc:h.desc,H:h.H,ref:h.ref,dr:h.dr||0,nm:h.n,team:h.team,lead:h.lead,allyDr:h.allyDr,guard:h.guard};const o=h.orig,a=on&&(S.hero[h.i].v2&&h.awk2||h.awk);
h.base=a?{hp:o.base.hp+a.bonus.hp,atk:o.base.atk+a.bonus.atk,def:o.base.def+a.bonus.def,spd:o.base.spd+a.bonus.spd}:{...o.base};
h.img=a?a.img:o.img;h.F=a?a.F:o.F;h.A=a?a.A:o.A;h.SK=a?a.SK:o.SK;h.rank=a?a.rank:o.rank;h.pn=a?a.pn:o.pn;h.desc=a?a.desc:o.desc;h.H=a?a.H:o.H;h.ref=a?a.ref:o.ref;h.dr=a?a.dr:o.dr;h.bounce=a?a.bounce:0;h.k=h.H/h.F[h.ref][5];h.awkOn=!!a;h.allyDr=a?0:o.allyDr;h.guard=a?0:o.guard;h.cut1=a&&a.cut1||0;h.n=a&&a.nm||o.nm;h.dark=a&&a.dark||0;h.team=a?0:o.team;h.lead=a?0:o.lead;h.tm40=a&&a.tm40||0;h.allyHeal=a&&a.allyHeal||0;const c=$('face'+h.i);if(c&&h.awk&&h.awk.nm)c.nextElementSibling.textContent=h.n}
function mkPic(h){const c=document.createElement('canvas');c.width=c.height=90;fitSprite(c,h,1,4);const pic=c.toDataURL();
const D=c.getContext('2d').getImageData(0,0,90,90).data;let top=-1,sum=0,n=0;for(let y=0;y<90&&(top<0||y<top+24);y++)for(let X=0;X<90;X++)if(D[(y*90+X)*4+3]>128){if(top<0)top=y;sum+=X;n++}
const f=document.createElement('canvas');f.width=f.height=60;if(n)f.getContext('2d').drawImage(c,sum/n-15,top,30,30,0,0,60,60);return{pic,head:f.toDataURL()}}
function refreshHero(h){const p=mkPic(h);h.pic=p.pic;h.head=p.head;const fc=$('face'+h.i);if(!fc)return;fitSprite(fc,h);
const card=fc.parentElement;card.className=card.className.replace(/\br(R|SR|SSR|SS|URP|UR)\b/g,'').trim()+' r'+h.rank.replace('+','P')}
function bounce(h,from,v){const o=E.filter(x=>x!==from&&x.hp>0);if(!o.length)return;const t=o[Math.random()*o.length|0];VX.push({h,f:[14],x:from.x,to:t.x,y:G-120,t:0,d:.3,k:h.k*.45});dmg(h,t,v*h.bounce,0)}
function applyTeam(){const prev=ALL.map(h=>!!h.inTeam);const ids=[...new Set(S.team)].filter(i=>ALL[i]).slice(0,5);HS=ids.map(i=>ALL[i]);
ALL.forEach((h,i)=>{h.inTeam=HS.includes(h);if(h.hp===undefined||(h.inTeam&&!prev[i]&&h.hp<=0))h.hp=hmax(h)});
HS.forEach((h,j)=>{[h.x,h.dy]=SLOT[j];if(!h.q){h.q=h.SK.map(k=>k.first);h.st=null;h.t=0;h.cd=j*.4;h.stk=0;h.last=0;h.gu=false;h.imm=0}});
HS.forEach(h=>h.hp=Math.min(h.hp,hmax(h)));ALL.forEach(h=>{const p=$('face'+h.i).parentElement,j=HS.indexOf(h);p.style.display=j<0?'none':'block';if(j>=0){p.style.left=(6+j*107)+'px';p.style.width='100px'}});queue=[];lead=null}
function roundTick(){HS.forEach(h=>{if(h.undying&&h.hp<=0){h.rv=Math.min(10,(h.rv||0)+1);h.hp=hmax(h);h.st=null;h.rep=false;text('ฟื้นคืนชีพ! โจมตี +'+h.rv*10+'%',h.x,G+h.dy-190,'#c9a0ff',18)}});E.forEach(e=>{if(e.nh>0)e.nh--;if(e.blk>0)e.blk--});HS.forEach(h=>{if(h.imm>0)h.imm--})}
function healNum(o,g){if(g<=0)return;let f=FX.find(f=>f.who===o&&f.t>.75);if(!f){text('',o.x+34,G+o.dy-125,'#5ee06a',20);f=FX[FX.length-1];f.who=o;f.v=0}f.v+=g;f.s='+'+Math.max(1,Math.round(f.v))}
function dmg(h,e,v,b=1){const c=Math.random()<.15;v=Math.round(v*(c?2:1)*(.9+Math.random()*.2));const raw=v;if(e.dr)v*=1-e.dr;v=Math.round(v);if(e.def&&!h.pierce)v=Math.round(v*200/(200+edef(e)));h.rec.dmg+=Math.max(0,Math.min(v,e.hp));if(h.selfShield){const s=Math.round(Math.max(0,Math.min(v,e.hp))*h.selfShield);if(s)(h.own||(h.own=[])).push({v:s,t:3})}if(h.allyHeal){const g=Math.max(0,Math.min(v,e.hp))*h.allyHeal;HS.filter(o=>o!==h&&o.hp>0).forEach(o=>{const n=Math.min(g,Math.max(0,hmax(o)-o.hp));o.hp+=n;h.rec.heal+=n;healNum(o,n)})}e.hp-=v;e.hit=.15;if(h.cut1&&!e.yb){e.yb=h;e.ybT=0}sfx('hit');const ls=(h.ls||0)+HS.reduce((t,o)=>t+(o!==h&&o.hp>0&&o.aura||0),0)+(HS.some(o=>o.tm40&&o.hp>0)?.2:0);if(ls){const n=Math.min(hmax(h),h.hp+v*ls);h.rec.heal+=n-h.hp;healNum(h,n-h.hp);h.hp=n}if(h.freeze&&e.hp>0&&Math.random()<h.freeze){e.frz=1;text('❄️แช่แข็ง!',e.x,e.y-(e.boss?210:150),'#9fe8ff',18)}text(v,e.x+Math.random()*30-15,e.y-(e.boss?170:120),c?'#ffd75a':'#fff',c?26:19);if(b&&h.bounce)bounce(h,e,raw)}
function act(h,anim,dur,snd,hit,dash){sfx(snd);Object.assign(h,{st:anim,t:0,dur,hit,dash,done:false})}
function tick(h,d){if(T-h.last>9)h.stk=0;h.q=h.q.map(v=>Math.max(0,v-d));
if(h.st){h.t+=d;if(!h.done&&h.t>h.dur*.55){h.done=true;h.hit()}if(h.t>=h.dur){h.st=null;gap=.2;if(h.used){h.bf--;h.used=false}}}}
function nextTurn(d){if(!HS.some(h=>h.hp>0)||HS.some(h=>h.st)||VX.length||(gap-=d)>0||!E.length||E[0].x>E[0].tx+5)return;
if(!queue.some(h=>h.hp>0)){roundTick();queue=HS.filter(h=>h.hp>0).sort((a,b)=>stat(b).spd-stat(a).spd);lead=queue[0]}
let h;while((h=queue.shift()))if(h.hp>0)return strike(h)}
function strike(h){
h.used=h.bf>0;const stack=()=>{h.stk=Math.min(10,h.stk+1);h.last=T},j=h.q.findIndex((v,i)=>v<=0&&!(h.SK[i].exec&&!E.some(e=>!e.boss&&e.hp>0)));
if(j>=0){const k=h.SK[j];h.q[j]=k.cd;say(k.n);
if(k.exec)return act(h,k.a,1.4,k.s,()=>{const e=E.filter(e=>!e.boss&&e.hp>0).sort((a,b)=>b.hp-a.hp)[0];if(e){e.hp=0;text('💀 ประหาร',e.x,e.y-150,'#ff3b3b',24)}stack()});
if(k.buff)return act(h,k.a,1.2,k.s,()=>{const t=HS.filter(o=>o!==h&&o.hp>0).sort((a,b)=>stat(b).atk-stat(a).atk)[0]||h;t.bf=2;text('โจมตี +40%',t.x,G+t.dy-175,'#ffd75a',20);stack()});act(h,k.a,k.dur||(k.boom?1:.7),k.s,()=>{
if(k.wave)VX.push({h,f:k.wave,x:h.x+50,to:540,y:G+h.dy/2-50,t:0,d:.45,k:1.1});
if(k.boom)(k.all?E:[E[0]]).forEach(e=>VX.push({h,f:[k.boom],x:e.x,to:e.x,y:G,t:0,d:.5,k:k.bk?h.k*k.bk:1.1}));
const tg=(k.all?E:[E[0]]).filter(e=>e&&e.hp>0);if(k.fx&&tg.length){const cx=tg.reduce((t,e)=>t+e.x,0)/tg.length;VX.push({h,f:[k.fx],x:cx,to:cx,y:G+25,t:0,d:.8,k:(tg[0].boss?420:360)/h.F[k.fx][2]})}if(k.shield){const v=Math.round(stat(h).atk*k.shield);HS.filter(o=>o.hp>0).forEach(o=>{o.sh=Math.max(o.sh||0,v);o.shT=10;o.shBy=h;text('โล่ '+v,o.x,G+o.dy-190,'#fff',17)})}if(k.rewind){const n=Math.min(k.rewind,Math.max(0,hmax(h)-h.hp));h.hp+=n;h.rec.heal+=n;healNum(h,n)}tg.forEach(e=>{dmg(h,e,stat(h).atk*(k.many&&tg.length>3?k.many:k.m));if(k.nh)e.nh=k.nh;if(k.blk)e.blk=k.blk;if(k.cut&&!e.cut){e.cut=1;if(e.def){e.def=Math.max(0,e.def-k.cut);text('🛡️ -'+k.cut,e.x,e.y-200,'#c9a0ff',20)}}if(k.bleed){e.bl=k.bleed;e.blT=0;e.blBy=h}});stack();if(k.twice){if(!h.rep&&tg.some(e=>e.hp>0)){h.rep=true;h.q[j]=0;queue.unshift(h);text('ย้อนอีกรอบ!',270,G-250,'#c9a0ff',26)}else h.rep=false}if(k.again&&tg.some(e=>e.hp<=0)&&E.some(e=>e.hp>0)&&Math.random()<k.again){h.q[j]=0;queue.unshift(h);text('ปล่อยสกิลซ้ำ!',270,G-250,'#8fb4ff',26)}},k.dash)}
else if(h.healer){act(h,h.A.atk,.6,'coin',()=>{const v=Math.round(stat(h).atk*h.healer);HS.filter(o=>o.hp>0).sort((a,b)=>a.hp/hmax(a)-b.hp/hmax(b)).slice(0,2).forEach(o=>{const n=Math.min(v,Math.max(0,hmax(o)-o.hp));o.hp+=n;h.rec.heal+=n;healNum(o,n)});stack()})}
else{act(h,h.A.atk,h.stackAtk?.55/(1+h.stk*.05):.55,'atk',()=>{E[0]&&dmg(h,E[0],stat(h).atk);stack()},true)}}
function update(d){T+=d;bt-=d;
FX.forEach(f=>{f.t-=d;f.y-=40*d});FX=FX.filter(f=>f.t>0);VX.forEach(v=>v.t+=d);VX=VX.filter(v=>v.t<v.d);
if(wait>0){wait-=d;if(wait<=0){reset();spawn()}return}
E.forEach((e,i)=>{if(e.raid){e.age+=d;e.dr=Math.min(.5,Math.floor(e.age/10)*.05)}e.tx=e.raid?400:E[0].boss?435:365+i*65;e.y=G-e.off;e.hit-=d;if(e.x>e.tx)e.x=Math.max(e.tx,e.x-420*d);else if((e.cd-=d)<=0){e.cd=eyes()?2/.7:2;if(e.frz>0){e.frz--;return}const bl=e.blk>0?.7:1;const alive=HS.filter(h=>h.hp>0),h=alive[Math.random()*alive.length|0];if(!h)return;const v=e.atk||Math.round((e.boss?140:44)*Math.pow(1.09,S.wave-1));let got=Math.round(v*200/(200+stat(h).def)*(1-(h.dr||0))*(1-HS.reduce((t,o)=>t+(o!==h&&o.hp>0&&o.allyDr||0),0))*bl*(eyes()?.7:1));for(const o of h.own||[]){const n=Math.min(o.v,got);o.v-=n;got-=n;h.rec.shield+=n}const ab=Math.min(h.sh||0,got);if(ab){h.sh-=ab;got-=ab;h.shBy.rec.shield+=ab}if(h.imm>0&&h.hp-got<1)got=Math.max(0,h.hp-1);if(h.hp-got<=0&&h.guard&&!h.gu){got=h.hp-1;h.gu=true;h.imm=2;text('ยืนหยัด!',h.x,G+h.dy-190,'#9fe8ff')}h.rec.taken+=Math.min(got,h.hp);h.hp-=got;e.lunge=T;sfx('hurt');text('-'+got,h.x,G+h.dy-150,'#ff7a7a')}});
E.forEach(e=>{if(e.bl>0&&e.hp>0&&(e.blT+=d)>=1){e.blT-=1;e.bl--;const v=Math.ceil(e.m*.02*(1-(e.dr||0)));e.blBy.rec.dmg+=Math.min(v,e.hp);e.hp-=v;text('🩸'+v,e.x+22,e.y-(e.boss?140:100),'#ff4d6d')}});
E.forEach(e=>{if(e.yb&&e.hp>0&&(e.ybT+=d)>=2){e.ybT-=2;const v=Math.ceil(e.m*.01*(1-(e.dr||0)));e.yb.rec.dmg+=Math.min(v,e.hp);e.hp-=v;text('🩸'+v,e.x-22,e.y-(e.boss?140:100),'#ff4d6d')}});
E.forEach(e=>{if(e.regen&&e.hp>0&&(e.rt+=d)>=1){e.rt-=1;const v=Math.min(e.m-e.hp,Math.ceil(e.m*e.regen*(eyes()?.5:1)));if(v>0&&!(e.nh>0)){e.hp+=v;text('+'+v,e.x-30,e.y-130,'#5ee06a')}}});
HS.forEach(h=>{if(h.sh>0&&(h.shT-=d)<=0)h.sh=0;if(h.own)h.own=h.own.filter(o=>(o.t-=d)>0&&o.v>0)});
HS.forEach(h=>(h.hp>0||h.st)&&tick(h,d));nextTurn(d);
E=E.filter(e=>{if(e.hp>0)return true;if(e.raid)return false;const g=(e.boss?100:15)+S.wave*2;S.coin+=g;S.xp+=e.boss?60:15;sfx('coin');const b=e.boss?3:Math.random()<.35?1:0;if(b){S.books+=b;text('📜+'+b,e.x,e.y-95,'#9fe8ff')}
if(e.boss||Math.random()<.1){const o=drop();if(o)text('ได้ '+itemName(o),270,G-330,'#ffd75a')}text('+'+g+' 🔥',e.x,e.y-60,'#ffb13d');return false});
while(S.xp>=S.lv*100){S.xp-=S.lv*100;S.lv++;HS.forEach(h=>h.hp>0&&(h.hp=hmax(h)));say('เลเวลอัป!');sfx('level')}
if(raid){if(HS.every(h=>h.hp<=0)){sfx('lose');endRaid('เรดล้มเหลว')}else if(!E.length){sfx('level');endRaid('ปราบมโหรากาฬสำเร็จ!')}}
else if(HS.every(h=>h.hp<=0)){S.wave=1;E=[];VX=[];say('พ่ายแพ้ เริ่มใหม่ที่คลื่น 1');sfx('lose');wait=1.8;save()}
else if(!E.length){S.wave++;S.best=Math.max(S.best,S.wave);if(S.wave%5==1)S.gem+=20;wait=.9;save()}}
const R=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
function bg(){const h=G-290,L=-ox,W=540+2*ox,B=V+oy;R('#4a0f1c',L,-oy,W,V+2*oy);
for(let px=-6-Math.ceil(ox/130)*130;px<540+ox;px+=130)R('#8e1f24',px,-oy,24,h+oy);
for(let y=h-160,r=0;y>60-oy;y-=150,r++){const w=r%2?360:460,a=270-w/2;R('#2b0c18',a-24,y,w+48,20);R('#2b0c18',a-10,y-9,w+20,9);R('#6d1520',a,y+20,w,112);for(let j=18;j<w-40;j+=62){R('#e8422f',a+j,y+40,38,70);R('#ffb347',a+j+5,y+46,28,56);R('#7a1a1f',a+j+17,y+46,4,56)}}
R('#b8492a',L,h,W,B-h);for(let i=0;i<30;i++){const y=h+i*i*1.5;if(y<B)R('#0000001c',L,y,W,3)}
R('#7d1a22',L,h-28,W,10);for(let px=-Math.ceil(ox/60)*60;px<540+ox;px+=60)R('#7d1a22',px,h-34,14,44)}
function sprite(c,h,i,px,py,k){const f=h.F[i];c.drawImage(h.img,f[0],f[1],f[2],f[3],px-f[4]*k,py-f[5]*k,f[2]*k,f[3]*k)}
function foe(e){if(e.raid){const w=imgBoss.width*.8,H=imgBoss.height*.8,px=e.x+(T-e.lunge<.2?-30:0);x.globalAlpha=e.hit>0?.65:1;x.drawImage(imgBoss,px-w/2,e.y+20-H,w,H);x.globalAlpha=1;const top=e.y-H-4;bar(e.x,top,e.hp/e.m,'#e5484d',Math.ceil(e.hp));x.font='bold 13px sans-serif';x.fillStyle='#fff';x.fillText('🛡️'+edef(e)+'  ลดดาเมจ '+Math.round(e.dr*100)+'%',e.x,top-6);return}const ice=e.frz>0;const k=e.boss?2:1.35,l=T-e.lunge<.2?-30:0;x.save();x.translate(e.x+l,e.y);x.scale(k,k);
const c=e.hit>0?'#fff':e.boss?'#8c2f6b':'#4d7f46';R('#0004',-32,-4,64,10);R(c,-22,-62,44,46);R(c,-18,-88,36,28);R('#1b0f26',-18,-18,12,18);R('#1b0f26',8,-18,12,18);R('#ffe14a',-12,-78,7,7);R('#ffe14a',3,-78,7,7);R('#eee',-22,-98,8,14);R('#eee',14,-98,8,14);x.restore();
bar(e.x,e.y-108*k,e.hp/e.m,'#e5484d',Math.ceil(e.hp));if(e.nh>0){x.font='bold 12px sans-serif';x.textAlign='center';x.fillStyle='#ffd75a';x.fillText('🚫ฟื้นฟู '+e.nh,e.x,e.y-108*k-22)}if(e.blk>0){x.font='bold 12px sans-serif';x.textAlign='center';x.fillStyle='#c9c9ff';x.fillText('⚫แบล็ก '+e.blk,e.x,e.y-108*k-38)}if(e.def){x.font='bold 12px sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText('🛡️'+edef(e)+(e.regen?' 💚ฟื้น 1%/วิ':''),e.x,e.y-108*k-70)}if(e.bl>0){x.font='bold 12px sans-serif';x.textAlign='center';x.fillStyle='#ff4d6d';x.fillText('🩸เลือดไหล '+e.bl+' วิ',e.x,e.y-108*k-54)}}
function bar(px,py,r,c,t){R('#140a1e',px-42,py,84,15);R(c,px-40,py+2,80*Math.max(0,r),11);x.font='bold 11px sans-serif';x.fillStyle='#fff';x.textAlign='center';x.fillText(t,px,py+12)}
function draw(){x.setTransform(1,0,0,1,ox,oy);bg();E.forEach(foe);
SLOT.slice(HS.length,5).forEach(([sx,dy])=>{x.setLineDash([6,5]);x.strokeStyle='#ffd9a066';x.lineWidth=2;x.beginPath();x.ellipse(sx,G+dy,42,11,0,0,7);x.stroke();x.setLineDash([])});
for(const h of [...HS].sort((a,b)=>a.dy-b.dy)){let a=h.st||h.A.idle,i=a[h.st?Math.min(a.length-1,h.t/h.dur*a.length|0):0];
if(wait>0&&h.hp>0)i=h.A.run[(T*8|0)%h.A.run.length];
let px=h.x,py=G+h.dy;if(h.st&&h.dash&&E[0]){const u=Math.min(1,h.t/h.dur),kick=h.team&&h.st===h.SK[0].a,q=kick?Math.min(1,u*3,(1-u)*4):Math.sin(Math.PI*u);px+=(E[0].x-(kick?150:90)-px)*q;py+=(G-py)*q}
if(h.aura&&h.st&&h.st.length>5)px=200;
if(h.st&&h.SK[0].mid&&h.st===h.SK[0].a&&E.length){const u=h.t/h.dur,q=Math.max(0,Math.min(1,u*4,(1-u)*5));px+=(E.reduce((t,e)=>t+e.x,0)/E.length-px)*q;py+=(G-py)*q}
if(h.bf>0){x.font='bold 13px sans-serif';x.textAlign='center';x.fillStyle='#ffd75a';x.fillText('⚔️▲ '+h.bf,h.x,G+h.dy-163)}
x.globalAlpha=h.hp>0?1:.3;x.fillStyle='#0004';x.beginPath();x.ellipse(px,py,42,9,0,0,7);x.fill();
const on=h.bf>0&&h.hp>0;if(on){const gr=x.createRadialGradient(px,py-60,5,px,py-60,85);gr.addColorStop(0,'#ffe66bcc');gr.addColorStop(1,'#ffb30000');x.fillStyle=gr;x.fillRect(px-85,py-145,170,170);
x.strokeStyle='#ffe14a';x.lineWidth=4;x.beginPath();x.ellipse(px,py,50+Math.sin(T*8)*5,13,0,0,7);x.stroke()}
sprite(x,h,i,px,py+(h.st?0:Math.sin(T*4+h.i*2)*2),h.k);
if(on){x.fillStyle='#fff3a0';for(let n=0;n<8;n++){const u=(T*.9+n/8)%1,sx=px+Math.sin(n*2.4)*46,sy=py-u*130;x.globalAlpha=1-u;x.fillRect(sx-2,sy-7,4,14);x.fillRect(sx-7,sy-2,14,4)}x.globalAlpha=1}x.globalAlpha=1;
bar(h.x,G+h.dy-158,h.hp/hmax(h),'#43b852',Math.max(0,Math.ceil(h.hp)));if(shd(h)>0&&h.hp>0){R('#fff',h.x-40,G+h.dy-164,80*Math.min(1,shd(h)/hmax(h)),6)}}
for(const e of E)if(e.frz>0){const k=e.boss?2:1.35;sprite(x,ALL[9],8,e.x,e.y+8,e.boss?1.15:.72);if(!e.raid)bar(e.x,e.y-108*k,e.hp/e.m,'#e5484d',Math.ceil(e.hp))}
for(const v of VX){const q=v.t/v.d;sprite(x,v.h,v.f[Math.min(v.f.length-1,q*v.f.length|0)],v.x+(v.to-v.x)*q,v.y,v.k)}
x.textAlign='center';for(const f of FX){x.font=`bold ${f.z}px sans-serif`;x.lineWidth=4;x.strokeStyle='#1b0f26';x.strokeText(f.s,f.x,f.y);x.fillStyle=f.c;x.fillText(f.s,f.x,f.y)}
if(bt>0){x.font='bold 28px sans-serif';x.lineWidth=6;x.strokeStyle='#1b0f26';x.strokeText(banner,270,290);x.fillStyle='#ffd75a';x.fillText(banner,270,290)}}
let mt=0,sig='';
function live(){const n=performance.now();if(n-mt<300)return;mt=n;const f=v=>v>=1e4?(v/1e3).toFixed(1)+'k':Math.round(v);
$('mrows').innerHTML='<table><tr><th></th><th>⚔️</th><th>💚</th><th>🛡️</th><th>💥</th></tr>'+[...HS].sort((a,b)=>b.rec.dmg-a.rec.dmg).map(o=>`<tr><td><img class="r${o.rank.replace('+','P')}" src="${o.head}" alt="${o.n}"></td><td>${f(o.rec.dmg)}</td><td>${f(o.rec.heal)}</td><td>${f(o.rec.shield)}</td><td>${f(o.rec.taken)}</td></tr>`).join('')+'</table><button id="clr">ล้าง</button>';
const g=[S.books,S.inv.length,S.coin,S.gem].join(),o=$('pop');if(g!=sig){sig=g;if(o.style.display=='flex')pop(o.dataset.p)}}
function ui(){live();$('lv').textContent=`เลเวล ${S.lv}`;$('xp').style.width=S.xp/S.lv+'%';$('wave').textContent=raid?'เรดบอส: มโหรากาฬ':'คลื่น '+S.wave;
$('info').textContent=`ดีที่สุด ${S.best}  บอสใน ${(5-S.wave%5)%5}  🔥 ${S.coin.toLocaleString()}`;$('money').textContent=`💎 ${S.gem.toLocaleString()}`;
for(const h of HS){$('hp'+h.i).style.width=Math.max(0,h.hp/hmax(h)*100)+'%';$('hpt'+h.i).textContent=`${Math.max(0,Math.ceil(h.hp))} / ${hmax(h)}`+(shd(h)>0?' 🤍':'');$('pas'+h.i).textContent=(h.bf>0?'⚔️▲ บัฟ ':'Lv.')+(h.bf>0?h.bf:S.hero[h.i].lv);$('face'+h.i).parentElement.style.boxShadow=h.bf>0?'0 0 14px 6px #ffe14a':''}}
$('menu').innerHTML=[['play','⚔️','เล่น','#c4473a'],['hero','🧑','ฮีโร่','#7b4fd0'],['bag','🎒','กระเป๋า','#a8772f'],['pet','🥚','สัตว์เลี้ยง','#c9822f'],['guild','🏰','กิลด์','#2f8a5c'],['trade','🔨','แลกเปลี่ยน','#b89b55'],['shop','🏪','ร้านค้า','#b0336f']].map((m,i)=>`<button class="b m" data-p="${m[0]}" style="background:${m[3]}"><i>${m[1]}</i>${m[2]}</button>`).join('');
let was=false;
function pop(p){const o=$('pop');if(p!='set')armReset=false;if(p=='x'){o.style.display='none';return}
if(p=='stats'){const m=$('mini');m.style.display=m.style.display=='none'?'block':'none';return}o.style.display='flex';
const btn=(id,t)=>`<button class="b" data-a="${id}">${t}</button>`,c=100+S.atk*60,h=100+S.hpu*60;
const d=S.hero[sel],me=ALL[sel],q=stat(me),need=d.lv;
const act2=(a,v,t,off,cls='')=>`<button class="b ${cls}" data-a="${a}" data-v="${v}" ${off?'disabled':''}>${t}</button>`;
const heroUI=`<div class="row wrap" id="hl">${ALL.map((o,i)=>act2('sel',i,`<img src="${o.pic}">Lv.${S.hero[i].lv}`,0,(i==sel?'on':'card')+' r'+o.rank.replace('+','P'))).join('')}</div>
<b>${me.n} [${me.rank}] Lv.${d.lv}</b>
<div class="grid"><span>❤️ เลือด ${q.hp}</span><span>⚔️ โจมตี ${q.atk}</span><span>🛡️ ป้องกัน ${q.def}</span><span>👟 สปีด ${q.spd}</span></div>
<div class="row"><b>ทีม ${S.team.length}/5</b>${act2('team',0,S.team.includes(sel)?'เอาออกจากทีม':'ใส่ในทีม',S.team.includes(sel)?S.team.length<=1:S.team.length>=5,'')}</div>
${act2('lvl',0,`อัพเลเวล 📜 ${S.books}/${need}`,S.books<need||d.lv>=80)}
<div class="row">${d.eq.map((o,i)=>act2('uneq',i,o?itemName(o)+'<br>'+itemInfo(o):'＋ ช่องไอเทม',!o,'card')).join('')}</div>
<small>${me.SK.map(k=>k.txt||`${k.n}: ${k.all?'ศัตรูทุกตัว':'เป้าเดียว'} ${Math.round(k.m*100)}% ของพลังโจมตี (= ${Math.round(q.atk*k.m)}) ทุก ${k.cd} วิ`).join('<br>')}<br>พาสซีฟ: ${me.desc}</small>
${act2('awk',0,!me.awk?'ตื่นขึ้น (ตัวนี้ยังไม่มี)':!d.awk?'ตื่นขึ้น':me.awk2?(d.v2?'สลับเป็นไนไก(มืด)':'ตื่นขึ้น v2'):'ตื่นขึ้นแล้ว',!me.awk||(d.awk&&!me.awk2))}`;
const bagUI=`<b>กระเป๋า 📜 ${S.books}</b><small>แตะไอเทมเพื่อใส่ให้ ${me.n} (เลือกตัวในปุ่มฮีโร่) · แต่ละประเภทใส่ได้ 1 ชิ้นต่อตัว</small><div class="row wrap">${S.inv.map((o,i)=>act2('put',i,itemName(o)+'<br>'+itemInfo(o),!d.eq.includes(null)||d.eq.some(q=>q&&q.t===o.t),'card')).join('')||'ยังไม่มีไอเทม หาได้จากคลื่น'}</div>`;
let body={play:`<b>เลือกโหมด</b>${raid?btn('wavemode','ออกจากเรด กลับโหมดคลื่น'):'<span>เรดบอส: มโหรากาฬ · เลือด 100,000</span>'+btn('raid','เริ่มเรดบอส')}`,bag:bagUI,hero:heroUI,
shop:`<b>ร้านค้า (มี 🔥 ${S.coin})</b>${btn('atk',`โจมตี +20 (🔥 ${c})`)}${btn('hp',`พลังชีวิต +300 (🔥 ${h})`)}`,
sum:`<b>อัญเชิญพร</b><span>สุ่มเพิ่มพลังโจมตีหรือพลังชีวิต 1 ขั้น</span>${btn('sum','อัญเชิญ (💎 50)')}`,
gift:`<b>รางวัล</b>${S.gift?'<span>รับไปแล้ว</span>':btn('gift','รับ 💎 100')}`,
set:`<b>ตั้งค่า</b>${btn('reset',armReset?'กดอีกครั้งเพื่อยืนยัน':'เริ่มเกมใหม่')+(window.gameLogout?btn('logout','ออกจากระบบ'):'')}`}[p]||'<span>ส่วนนี้ยังไม่เปิดให้เล่น</span>';
const left=$('hl')?$('hl').scrollLeft:0;o.innerHTML=body+btn('x','ปิด');if($('hl'))$('hl').scrollLeft=left;o.dataset.p=p}
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const{p,a}=b.dataset;
if(p)return pop(p);
if(a){if(a=='x')return pop('x');if(a=='logout')return gameLogout();const v=+b.dataset.v,d=S.hero[sel],me=ALL[sel],old=me.hp>0?hmax(me):0;
if(a=='raid'){startRaid();return pop('x')}if(a=='wavemode'){endRaid('กลับโหมดคลื่น');return pop('x')}
if(a=='sel')sel=v;if(a=='team'&&!raid){const id=sel,t=S.team;if(t.includes(id)){if(t.length>1)S.team=t.filter(x=>x!==id)}else if(t.length<5)S.team=[...t,id];applyTeam()}

if(a=='lvl'&&S.books>=d.lv){S.books-=d.lv;d.lv++;sfx('level')}
if(a=='put'){const j=d.eq.indexOf(null),it=S.inv[v];if(j>=0&&it&&!d.eq.some(q=>q&&q.t===it.t)){d.eq[j]=it;S.inv.splice(v,1)}}
if(a=='uneq'&&d.eq[v]&&S.inv.length<30){S.inv.push(d.eq[v]);d.eq[v]=null}
if(a=='awk'&&me.awk&&(!d.awk||me.awk2)){if(d.awk)d.v2=!d.v2;d.awk=true;applyAwk(me,true);refreshHero(me);say('ตื่นขึ้น!');sfx('level')}
if(old&&a!='sel')me.hp=Math.max(1,Math.min(hmax(me),me.hp+hmax(me)-old));const c=100+S.atk*60,h=100+S.hpu*60;
HS.forEach(h=>h.hp=Math.min(h.hp,hmax(h)));if(a=='atk'&&S.coin>=c){S.coin-=c;S.atk++}if(a=='hp'&&S.coin>=h){S.coin-=h;S.hpu++}
if(a=='sum'&&S.gem>=50){S.gem-=50;Math.random()<.5?S.atk++:S.hpu++}
if(a=='gift'){S.gift=1;S.gem+=100}
if(a=='reset'){if(!armReset){armReset=true;return pop('set')}armReset=false;try{localStorage.removeItem('wblade')}catch(e){}S=fresh();raid=false;sel=0;FX=[];VX=[];queue=[];lead=null;wait=0;gap=0;banner='';bt=0;ALL.forEach(h=>{if(h.awkOn){applyAwk(h,false);refreshHero(h)}});applyTeam();reset();spawn();save();return pop('set')}
save();return pop($('pop').dataset.p)}
if(b.id=='clr'){HS.forEach(o=>o.rec={dmg:0,heal:0,shield:0,taken:0});mt=0}

if(b.id=='spd'){spd=spd%3+1;b.textContent='» '+spd+'x'}
});
function fit(){const vv=window.visualViewport,w=Math.min(vv?vv.width*vv.scale:innerWidth,document.documentElement.clientWidth||innerWidth),h=Math.min(vv?vv.height*vv.scale:innerHeight,innerHeight);if(!w||!h)return;V=Math.round(Math.max(860,Math.min(1400,540*h/w)));G=V-250;const o=$('s'),k=Math.min(w/540,h/V);ox=Math.ceil(Math.max(0,w/k-540)/2);oy=Math.ceil(Math.max(0,h/k-V)/2);cv.width=540+2*ox;cv.height=V+2*oy;cv.style.left=-ox+'px';cv.style.top=-oy+'px';const wr=$('wrap');wr.style.width=w+'px';wr.style.height=h+'px';o.style.height=V+'px';o.style.transform=`translate(${(w-540*k)/2}px,${(h-V*k)/2}px) scale(${k})`;scrollTo(0,0);wr.scrollTop=wr.scrollLeft=0}
if(window.visualViewport)visualViewport.addEventListener('resize',fit);addEventListener('load',fit);setTimeout(fit,400);
addEventListener('resize',fit);fit();
let prev;function loop(n){const d=Math.min(.05,(n-(prev||n))/1000);prev=n;if(!paused)for(let i=0;i<spd;i++)update(d);draw();ui();requestAnimationFrame(loop)}
let loaded=0;img.onload=img2.onload=img3.onload=img4.onload=img5.onload=imgAwk.onload=imgYuji.onload=imgToji.onload=imgMiko.onload=imgDark.onload=imgV2.onload=imgSusu.onload=imgEmi.onload=imgKaku.onload=imgKira.onload=imgYA.onload=imgBoss.onload=()=>{if(++loaded<17)return;ALL.forEach((h,i)=>applyAwk(h,!!S.hero[i].awk));fitSprite($('face4'),ALL[4]);fitSprite($('face3'),ALL[3]);fitSprite($('face2'),ALL[2]);fitSprite($('face0'),ALL[0]);fitSprite($('face1'),ALL[1]);ALL.forEach((h,i)=>{const c=document.createElement('canvas');c.width=c.height=90;fitSprite(c,h,1,4);h.pic=c.toDataURL();
const D=c.getContext('2d').getImageData(0,0,90,90).data;let top=-1,sum=0,n=0;for(let y=0;y<90&&(top<0||y<top+24);y++)for(let X=0;X<90;X++)if(D[(y*90+X)*4+3]>128){if(top<0)top=y;sum+=X;n++}
const f=document.createElement('canvas');f.width=f.height=60;f.getContext('2d').drawImage(c,sum/n-15,top,30,30,0,0,60,60);h.head=f.toDataURL()});ALL.forEach((h,i)=>$('face'+i).parentElement.classList.add('r'+h.rank.replace('+','P')));ALL.forEach((h,i)=>{if(i>=5||S.hero[i].awk)refreshHero(h)});applyTeam();reset();spawn();requestAnimationFrame(loop)};
img5.src="5.png";
img4.src="4.png";
img3.src="3.png";
img2.src="2.png";
img.src="blade.png";
imgAwk.src="awk.webp";
imgToji.src="toji.webp";
imgMiko.src="miko.webp";
imgDark.src="dark.webp";
imgV2.src="v2.webp";
imgSusu.src="susu.webp";
imgKaku.src="kaku.png";
imgKira.src="kira.png";
imgYA.src="ya.png";
imgBoss.src="boss.png";
imgEmi.src="emi.webp";
imgYuji.src="yuji.webp";
