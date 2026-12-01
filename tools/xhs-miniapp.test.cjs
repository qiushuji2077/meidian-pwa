const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const base=path.resolve(__dirname,'../xhs-miniapp');
const L=require(path.join(base,'utils/logic'));
const date=(year,month,day,hour=0)=>new Date(year,month,day,hour).getTime();
const tea={...L.byId('tea'),qty:2};
const bbq={...L.byId('bbq'),qty:1};
assert.equal(L.items.length,120);
assert.equal(new Set(L.items.map(x=>x.id)).size,120);
for (const d of L.items) {
  assert.match(d.focal,/^\d+% \d+%$/);
  const webp=fs.readFileSync(path.join(base,L.art(d.id)));
  assert.equal(webp.toString('ascii',8,12),'WEBP');
  assert.ok(L.facts({items:[d]}).every(x=>x.length<=40));
}
assert.deepEqual(L.pricing([]),{total:0,promo:0,half:0});
assert.equal(L.pricing([tea]).total,24);
assert.equal(L.pricing([{...tea,qty:3}]).total,40);
assert.equal(L.pricing([tea,bbq]).total,60);
assert.equal(L.eta([tea,bbq],60,false,()=>.5),32);
assert.equal(L.eta([tea],24,true),1);
const april=new Date(2026,3,10);
const old={revealed:true,amount:100,items:[bbq],time:date(2026,2,31,23)};
const current={revealed:true,amount:149.99999999999997,items:[tea],time:date(2026,3,1,23)};
const empty=L.ledger([],april);
assert.equal(empty.title,'嘴馋新手');
assert.equal(empty.latest,null);
const ledger=L.ledger([current,{...current,revealed:false},old],april);
assert.deepEqual([ledger.kept,ledger.month,ledger.days,ledger.count,ledger.kcal,ledger.title],[250,150,2,2,1880,'深夜守门员']);
assert.equal(L.ledger([current,{...current}],april).days,1);
assert.match(L.archiveLines([current,old],ledger)[0],/夜里 21–24 点/);
assert.deepEqual(L.archiveLines([],empty),['还没有足够的记录。过几单再看。']);
const moodOrders=[{...current,mood:1,moodMinutes:1},{...old,mood:0,moodMinutes:11,lasting:true,followedAt:+april}];
assert.deepEqual(L.archiveLines(moodOrders,ledger,{drink:5000,grill:3001},april),[
  '你最常在夜里 21–24 点开这些单。','下单大约 6 分钟后，2 次里有 1 次好像过去了。',
  '你在「饮料」上停得最久。','这个月，有 1 件过了一夜还想要。','留下 ¥250 · 2 笔。'
]);
assert.equal(L.ledger([{...current,revealed:false,done:true}],april).count,1);
const f=L.fact(current,'',()=>0);
assert.notEqual(L.fact(current,f,()=>0),f);
assert.equal(L.fact({...current,fact:f},f,()=>.9),f);
assert.equal(L.facts({items:[{cat:'constructor'}]}).length,3);
assert.equal(L.progress({time:0,duration:60000},60000).stage,4);
const delivery={time:0,duration:120000,rider:0};
assert.equal(L.deliveryDelay(delivery,24000,()=>0),null);
assert.equal(L.deliveryDelay({...delivery,fast:true},25000,()=>0),null);
assert.deepEqual(L.deliveryDelay(delivery,120000,()=>0),{delayTried:true});
assert.deepEqual(L.deliveryDelay(delivery,25000,()=>0),{delayTried:true,delayEvent:true,duration:180000});
assert.equal(L.deliveryChat(delivery,0)[0],'我是刘师傅，这单我送');
assert.equal(L.deliveryChat({...delivery,delayEvent:true},4).length,6);
assert.deepEqual([0,.18,.4,.72,1].map(L.stageAt),[0,1,2,3,4]);
assert.deepEqual(L.mapPoint(0),{x:86/520*100,y:78/360*100});
assert.deepEqual(L.mapPoint(1),{x:428/520*100,y:292/360*100});
assert.ok(L.mapPoint(.7).x>L.mapPoint(.4).x);
assert.match(fs.readFileSync(path.join(base,'assets/delivery-map.svg'),'utf8'),/M 86 78 C .*428 292/);
console.log('PASS catalog, promos, route/stage/delay rules, ledger/dwell/mood insights and facts');
let registration;
global.App=app=>assert.ok(app);
global.Page=pg=>{registration=pg;};
let stored=null, contexts=0, album='', failExport=false, failAlbum=false, failPhoto=false;
const notices=[];
const drawings=[];
global.xhs={
  getStorageSync:()=>structuredClone(stored),
  setStorageSync:(_,s)=>{stored=structuredClone(s);},
  showToast:o=>notices.push(o.title),
  getImageInfo:o=>failPhoto?o.fail():o.success({path:o.src,width:390,height:520}),
  createCanvasContext:()=>{
    contexts++;
    const log={text:[],fills:[],photo:null,corners:0};
    drawings.push(log);
    let color,point;
    return {
      setFontSize(){},setFillStyle(value){color=value;},setTextBaseline(){},
      fillRect(...args){log.fills.push([...args,color]);},
      fillText(s){log.text.push([s,color,point]);},
      drawImage(...args){log.photo=args;},measureText(s){return {width:s.length*12};},
      save(){},restore(){},translate(...args){point=args;},scale(){},
      beginPath(){},moveTo(){},lineTo(){},quadraticCurveTo(){log.corners++;},closePath(){},fill(){},
      draw(_,callback){callback();}
    };
  },
  canvasToTempFilePath:o=>{
    assert.deepEqual([o.destWidth,o.destHeight,o.fileType],[1080,1440,'png']);
    if(failExport) o.fail(Error('export')); else o.success({tempFilePath:'mock://poster.png'});
  },
  saveImageToPhotosAlbum:o=>{
    if(failAlbum) o.fail(); else {album=o.filePath;o.success();}
  }
};
require(path.join(base,'app.js'));
const config=require(path.join(base,'app.json'));
assert.ok(config.pages.length);
const pages=[];
for(const p of config.pages) {
  registration=null;
  require(path.join(base,p+'.js'));
  assert.ok(registration,p);
  const pg={...registration,data:structuredClone(registration.data),setData(delta){Object.assign(this.data,delta);}};
  pages.push(pg);
  for(const ext of ['css','json','xhsml']) assert.ok(fs.statSync(path.join(base,p+'.'+ext)).size);
  const template=fs.readFileSync(path.join(base,p+'.xhsml'),'utf8');
  const stack=[];
  for(const tag of template.matchAll(/<(\/?)([\w-]+)(?:"[^"]*"|'[^']*'|[^'">])*>/g)) {
    const [full,close,name]=tag;
    if(close) {assert.equal(stack.pop()?.name,name,full);continue;}
    const loop=full.includes('xhs:for=');
    for(const bind of full.matchAll(/\b(?:bind|catch):?\w+="([\w]+)"/g)) assert.equal(typeof pg[bind[1]],'function',bind[1]);
    for(const expr of full.matchAll(/{{(.*?)}}/g)) {
      const code=expr[1].replace(/'[^']*'|"[^"]*"/g,'');
      for(const sym of code.matchAll(/\b[A-Za-z_]\w*/g)) {
        if(code[sym.index-1]==='.' || ['true','false','null'].includes(sym[0])) continue;
        if(['item','index'].includes(sym[0])) assert.ok(loop || stack.some(t=>t.loop),full);
        else assert.ok(Object.hasOwn(pg.data,sym[0]),sym[0]+' in '+full);
      }
    }
    if(!full.endsWith('/>')) stack.push({name,loop});
  }
  assert.deepEqual(stack,[]);
}
console.log('PASS native entry point, page files, template tag balance, handlers and data roots');
const [p]=pages;
const event=dataset=>({currentTarget:{dataset}});
const real={now:Date.now,setTimeout,clearTimeout,setInterval,clearInterval};
let clock=+new Date(2026,3,10,23), nextId=0;
const scheduled=new Map();
function schedule(fn,ms,repeat) {
  const id=++nextId;
  scheduled.set(id,{fn,at:clock+ms,repeat});
  return id;
}
function tick(ms) {
  const target=clock+ms;
  while (true) {
    const entry=[...scheduled].filter(([,item])=>item.at<=target).sort((a,b)=>a[1].at-b[1].at)[0];
    if (!entry) break;
    const [id,item]=entry;
    clock=item.at;
    if(item.repeat) item.at+=item.repeat; else scheduled.delete(id);
    item.fn();
  }
  clock=target;
}
async function run() {
  Date.now=()=>clock;
  Object.assign(global,{
    setTimeout:(fn,ms)=>schedule(fn,ms,0),setInterval:(fn,ms)=>schedule(fn,ms,ms),
    clearTimeout:id=>scheduled.delete(id),clearInterval:id=>scheduled.delete(id)
  });
  try {
    p.onLoad();p.onShow();
    assert.equal(p.data.screen,'feed');
    assert.equal(p.data.cartCount,0);
    await p.makePoster();
    assert.equal(p.data.poster,'');
    const shifted=p.data.dishes[6].id;
    p.swipe({detail:{source:'touch',current:6}});
    assert.equal(p.data.dishes[p.data.swiperIndex].id,shifted);
    assert.ok(p.data.swiperIndex<6);
    p.selectCategory(event({id:'drink'}));
    assert.ok(p.data.dishes.every(d=>d.cat==='drink'));
    tick(3500);
    p.onHide();tick(8000);p.onShow();
    assert.equal(p.model.stay.drink,3500);
    p.buy(event({id:'tea'}));
    assert.equal(p.data.fast,false);
    p.cancelCheckout();
    assert.equal(p.data.screen,'feed');
    assert.equal(p.data.category,'drink');
    p.add(event({id:'tea'}));p.add(event({id:'tea'}));
    p.openCart();p.checkCart();
    assert.equal(p.data.sum,'¥24');
    assert.equal(p.data.half,'¥8');
    p.cancelCheckout();assert.equal(p.data.screen,'cart');
    p.checkCart();p.deliverySpeed(event({speed:'fast'}));p.confirmOrder();
    assert.equal(p.data.screen,'delivery');
    assert.equal(p.model.orders[0].duration,60000);
    assert.equal(p.data.active.messages.length,1);
    const from=p.data.active.mapX;
    tick(11000);
    assert.equal(p.data.active.status,'餐品制作中');
    assert.ok(p.data.active.mapX>from);
    p.toggleChat();assert.ok(p.data.chatOpen);
    assert.equal(p.data.cartCount,0);
    p.backFeed();
    assert.equal(p.data.tracking,p.model.orders[0].id);
    p.model.orders[0].time-=60001;
    p.track(event({id:p.model.orders[0].id}));
    assert.equal(p.data.active.stage,4);
    assert.ok(p.data.active.messages.length>=4);
    tick(850);
    assert.ok(p.data.first);
    assert.equal(p.data.screen,'reveal');
    assert.equal(p.data.revealStep,1);
    await p.makePoster();assert.equal(p.data.poster,'');
    tick(800);assert.equal(p.data.revealStep,2);
    tick(1800);assert.equal(p.data.revealStep,3);
    tick(800);assert.equal(p.data.revealStep,4);
    p.onHide();tick(800);p.onShow();assert.equal(p.data.revealStep,5);
    tick(600);assert.equal(p.data.revealStep,6);
    tick(400);assert.equal(p.data.revealStep,7);
    assert.equal(p.data.orderCells[1].value,'¥0');
    await p.makePoster();p.savePoster();
    assert.equal(album,'mock://poster.png');
    const [revealPoster]=drawings;
    assert.deepEqual(revealPoster.fills[0],[0,0,540,720,'#f3f1ec']);
    assert.ok(revealPoster.text.some(a=>a[0]==='没点战报'));
    assert.ok(revealPoster.text.some(a=>a[0]==='冷知识 · '+p.model.orders[0].fact));
    assert.ok(revealPoster.text.some(a=>a[0]==='配图由 AI 生成'));
    assert.deepEqual(revealPoster.photo.slice(-4),[36,113,468,260]);
    assert.equal(revealPoster.corners,4);
    failAlbum=true;p.savePoster();failAlbum=false;
    assert.equal(notices.at(-1),'未能保存，请检查相册权限');
    p.closePoster();
    p.chooseMood(event({index:2}));assert.ok(p.model.orders[0].followAt);
    p.chooseMood(event({index:1}));assert.equal(p.model.orders[0].followAt,null);
    p.leaveReveal();
    p.selectTab(event({screen:'archive'}));
    assert.equal(p.data.total,'¥24');
    assert.ok(p.data.archiveLines.includes('你在「饮料」上停得最久。'));
    p.openAbout();assert.ok(p.data.about);p.closeAbout();
    failExport=true;await p.makePoster();
    assert.equal(p.data.posterBusy,false);
    assert.equal(notices.at(-1),'海报生成失败，请重试');
    failExport=false;failPhoto=true;
    await p.makePoster();
    assert.equal(p.data.poster,'mock://poster.png');p.closePoster();
    const archivePoster=drawings.at(-1);
    assert.deepEqual(archivePoster.fills[0],[0,0,540,720,'#0a0908']);
    assert.equal(archivePoster.photo,null);
    assert.ok(archivePoster.text.some(a=>a[0]==='省钱账本'));
    assert.ok(archivePoster.text.some(a=>a[0]==='点' && a[1]==='#ff5538'));
    assert.ok(archivePoster.text.some(a=>a[0]==='累计留下 ¥24 · 1 笔'));
    p.backFeed();p.buy(event({id:'tea'}));p.confirmOrder();
    assert.ok(p.model.orders[0].duration>=480000);
    p.model.orders[0].time-=3600000;
    p.onHide();p.onShow();
    tick(850);
    assert.ok(!p.data.first);
    assert.equal(p.data.revealStep,0);
    tick(200);assert.equal(p.data.revealStep,1);
    tick(500);assert.equal(p.data.revealStep,2);
    tick(600);assert.equal(p.data.revealStep,3);
    assert.notEqual(p.model.orders[0].fact,p.model.orders[1].fact);
    p.chooseMood(event({index:0}));
    p.model.orders[0].followAt=Date.now()-1;
    p.leaveReveal();assert.equal(p.data.screen,'follow');
    p.model.orders[1].followAt=Date.now();
    p.answerFollow(event({answer:'skip'}));
    assert.equal(p.data.screen,'follow');
    assert.equal(p.model.orders[0].followUpMood,null);
    p.answerFollow(event({answer:'still'}));
    assert.equal(p.data.screen,'feed');
    assert.ok(p.model.orders[1].lasting);
    assert.ok(stored.orders[0].followedAt);
    p.onHide();p.onShow();assert.equal(p.data.screen,'feed');
    assert.equal(contexts,3);
    assert.equal(p.onShareAppMessage().path,'/pages/home/index');
    console.log('PASS mocked flow: foreground dwell, promos, animated delivery state, timed first/repeat reveal, next-day follow-up, round7 poster commands, and error/permission paths');
  } finally {
    p.onUnload();
    Object.assign(global,{setTimeout:real.setTimeout,clearTimeout:real.clearTimeout,setInterval:real.setInterval,clearInterval:real.clearInterval});
    Date.now=real.now;
  }
}
run().catch(e=>{console.error(e);process.exitCode=1;});
