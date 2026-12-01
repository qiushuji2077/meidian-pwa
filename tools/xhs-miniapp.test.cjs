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
const f=L.fact(current,'',()=>0);
assert.notEqual(L.fact(current,f,()=>0),f);
assert.equal(L.fact({...current,fact:f},f,()=>.9),f);
assert.equal(L.facts({items:[{cat:'constructor'}]}).length,3);
assert.equal(L.progress({time:0,duration:60000},60000).stage,4);
console.log('PASS catalog (120 local WebPs), pricing, ETA stages, ledger dates/thresholds and facts');
let registration;
global.App=app=>assert.ok(app);
global.Page=pg=>{registration=pg;};
let stored=null, contexts=0, album='', failExport=false, failAlbum=false, failPhoto=false;
const notices=[];
global.xhs={
  getStorageSync:()=>structuredClone(stored),
  setStorageSync:(_,s)=>{stored=structuredClone(s);},
  showToast:o=>notices.push(o.title),
  getImageInfo:o=>failPhoto?o.fail():o.success({path:o.src,width:390,height:520}),
  createCanvasContext:()=>{
    contexts++;
    return {setFontSize(){},setFillStyle(){},fillRect(){},fillText(){},drawImage(){},draw(_,callback){callback();}};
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
async function run() {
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
    assert.equal(p.data.cartCount,0);
    p.backFeed();
    assert.equal(p.data.tracking,p.model.orders[0].id);
    p.model.orders[0].time-=60001;
    p.track(event({id:p.model.orders[0].id}));
    assert.ok(p.data.first);
    assert.equal(p.data.screen,'reveal');
    assert.equal(p.data.orderCells[1].value,'¥0');
    await p.makePoster();p.savePoster();
    assert.equal(album,'mock://poster.png');
    failAlbum=true;p.savePoster();failAlbum=false;
    assert.equal(notices.at(-1),'未能保存，请检查相册权限');
    p.closePoster();
    p.chooseMood(event({index:2}));assert.ok(p.model.orders[0].followAt);
    p.chooseMood(event({index:1}));assert.equal(p.model.orders[0].followAt,null);
    p.leaveReveal();
    p.selectTab(event({screen:'archive'}));
    assert.equal(p.data.total,'¥24');
    p.openAbout();assert.ok(p.data.about);p.closeAbout();
    failExport=true;await p.makePoster();
    assert.equal(p.data.posterBusy,false);
    assert.equal(notices.at(-1),'海报生成失败，请重试');
    failExport=false;failPhoto=true;
    await p.makePoster();
    assert.equal(p.data.poster,'mock://poster.png');p.closePoster();
    p.backFeed();p.buy(event({id:'tea'}));p.confirmOrder();
    assert.ok(p.model.orders[0].duration>=480000);
    p.model.orders[0].time-=3600000;
    p.onHide();p.onShow();
    assert.ok(!p.data.first && p.data.flipped);
    assert.notEqual(p.model.orders[0].fact,p.model.orders[1].fact);
    p.chooseMood(event({index:0}));
    p.model.orders[0].followAt=Date.now()-1;
    p.leaveReveal();assert.equal(p.data.screen,'follow');
    p.deferFollow();assert.equal(p.data.screen,'feed');
    p.model.orders[0].followAt=Date.now()-1;
    p.onShow();p.answerFollow(event({answer:'still'}));
    assert.ok(p.model.orders[0].lasting);
    assert.ok(stored.orders[0].followedAt);
    assert.equal(contexts,3);
    assert.equal(p.onShareAppMessage().path,'/pages/home/index');
    console.log('PASS mocked flow: swipe, category, cart/promo/cancel, two delivery speeds, first/repeat reveal, optional mood, follow-up, ledger, poster and error/permission paths');
  } finally {p.onUnload();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
