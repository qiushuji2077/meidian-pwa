const L = require('../../utils/logic');
const { generate } = require('../../utils/poster');
const KEY = 'meidian-xhs-v1';
const DAY = 86400000;
const cells = entries => entries.map(([label,value]) => ({label,value}));
const dishView = item => ({ ...item, image: L.art(item.id), priceText: L.money(item.price), originalText: L.money(item.orig) });
const bag = rows => ({ ...L.pricing(rows), rows: rows.map(dishView) });
const categories = [{id:'all',name:'全部'}, ...Object.keys(L.CAT_LABEL).map(id => ({id,name:L.CAT_LABEL[id]}))];
const initial = () => ({cart:[],orders:[],seen:false,lastFact:'',stay:{},feed:{category:'all',position:0}});
function listing(category) { return L.items.filter(d => category==='all' || d.cat===category); }
function orderView(o, now, held=0) {
  const p = L.progress(o,now);
  p.ratio = Math.max(held,p.ratio);
  p.stage = L.stageAt(p.ratio);
  const parts = o.items.map(row => row.name + (row.qty>1 ? ' ×'+row.qty : ''));
  const rider = L.RIDERS[o.rider] || L.RIDERS[0];
  const point=L.mapPoint(p.ratio);
  const riderIndex=L.RIDERS.indexOf(rider)+1;
  return { ...o, ...p, name:parts.join('、'), price:L.money(o.amount), riderName:rider.name, plate:rider.plate,
    avatar:'/assets/riders/rider-'+String(riderIndex).padStart(2,'0')+'.webp',
    status:L.stages[p.stage],stamp:new Date(o.time).toLocaleString('zh-CN'), messages:L.deliveryChat(o,p.stage),
    timeline:L.stages.map((label,i)=>({label,active:i<=p.stage})), mapX:point.x,mapY:point.y,
    cameraX:(50-point.x)*.3,cameraY:(50-point.y)*.22 };
}
Page({
  data: {
    screen:'feed', seen:false, categories, category:'all', swiperIndex:0, dishes:[], cartCount:0, cartPrice:'', rows:[], tracking:null,
    sum:'', promo:'', half:'', fast:false, active:null, orders:[], total:'', count:0, ledgerCells:[], hasLatest:false,
    orderCells:[], first:false, revealStep:0, coldFact:'', moods:L.moods, mood:-1, moodAction:'', archiveLines:[], chatOpen:false,
    followName:'', about:false, poster:'', posterBusy:false
  },
  onLoad() {
    let record;
    try { record=xhs.getStorageSync(KEY); } catch (_) {}
    this.model=record && Array.isArray(record.orders) && Array.isArray(record.cart) ? record : initial();
    this.model.feed ||= initial().feed;
    this.model.stay ||= {};
    this.refresh();
    this.syncFeed();
  },
  onShow() {
    if (!this.model) return;
    this.visible=true;
    this.routeDue();
    this.startDwell();
  },
  onHide() {
    this.visible=false;
    if (this.stopDwell()) this.persist();
    this.stopTimers();
  },
  onUnload() { this.onHide(); },
  stopTimers() {
    clearInterval(this.ticker);
    (this.revealTimers || []).forEach(clearTimeout);
    this.revealTimers=[];
    clearTimeout(this.arrivalTimer);
    this.arrivalTimer=null;
    this.ticker=null;
  },
  persist() {
    try { xhs.setStorageSync(KEY,this.model); } catch (_) {
      xhs.showToast({title:'本次记录未能保存',icon:'none'});
    }
  },
  refresh() {
    const now=Date.now();
    this.model.orders.forEach(o=>this.updateDelivery(o,now));
    const l = L.ledger(this.model.orders,new Date(now));
    this.setData({
      seen:this.model.seen, cartCount:this.model.cart.reduce((n,r)=>n+r.qty,0), cartPrice:L.money(L.pricing(this.model.cart).total),
      orders:this.model.orders.map(o=>orderView(o,now)), total:L.money(l.kept),count:l.count,
      tracking:this.model.orders.find(o=>!o.revealed)?.id || null,
      ledgerCells:cells(L.ledgerStats(l)),hasLatest:!!l.latest,archiveLines:L.archiveLines(this.model.orders,l,this.model.stay,new Date(now))
    });
  },
  show(screen) {
    if (screen!=='feed' && this.stopDwell()) this.persist();
    if (screen!=='delivery') this.stopTimers();
    this.setData({screen});
    this.refresh();
    this.startDwell();
  },
  selectTab(e) {
    const screen=e.currentTarget.dataset.screen;
    if (screen==='feed') this.syncFeed();
    this.show(screen);
  },
  syncFeed() {
    const {category,position}=this.model.feed;
    const list=listing(category);
    const idx=Math.min(position,list.length-1);
    const origin=Math.max(0,Math.min(idx-3,list.length-7));
    this.windowOrigin=origin;
    this.setData({category,dishes:list.slice(origin,origin+7).map(dishView),swiperIndex:idx-origin});
  },
  startDwell() {
    if (!this.visible || this.dwell || this.data.screen!=='feed') return;
    const item=this.data.dishes[this.data.swiperIndex];
    if (item) this.dwell={cat:item.cat,at:Date.now()};
  },
  stopDwell() {
    if (!this.dwell) return false;
    const {cat,at}=this.dwell;
    this.dwell=null;
    this.model.stay[cat]=(this.model.stay[cat] || 0)+Math.max(0,Date.now()-at);
    return true;
  },
  selectCategory(e) {
    const category=e.currentTarget.dataset.id;
    if (category===this.model.feed.category) return;
    this.stopDwell();
    this.model.feed={category,position:0};
    this.syncFeed();
    this.startDwell();
    this.persist();
  },
  swipe(e) {
    if (e.detail.source !== 'touch') return;
    this.stopDwell();
    this.model.feed.position=this.windowOrigin+e.detail.current;
    if (e.detail.current===0 || e.detail.current===this.data.dishes.length-1) this.syncFeed();
    else this.setData({swiperIndex:e.detail.current});
    this.startDwell();
    this.persist();
  },
  add(e) {
    this.adjust(e.currentTarget.dataset.id,1);
    xhs.showToast({title:'已加入购物车',icon:'none'});
  },
  adjust(id,delta) {
    const rows=this.model.cart;
    const index=rows.findIndex(x=>x.id===id);
    if (index>=0) {
      rows[index].qty+=delta;
      if (rows[index].qty<=0) rows.splice(index,1);
    } else if (delta>0 && L.byId(id)) rows.push({...L.byId(id),qty:1});
    this.persist();
    this.refresh();
  },
  modifyCart(e) {
    const {id,delta}=e.currentTarget.dataset;
    this.adjust(id,Number(delta));
    this.openCart();
  },
  openCart() {
    const b=bag(this.model.cart);
    this.setData({rows:b.rows,sum:L.money(b.total)});
    this.show('cart');
  },
  buy(e) {
    const item=L.byId(e.currentTarget.dataset.id);
    if (item) this.checkout([{...item,qty:1}],'feed');
  },
  checkCart() { this.checkout(this.model.cart,'cart'); },
  checkout(rows, origin) {
    if (!rows.length) return;
    const b=bag(rows);
    this.pending={rows:rows.map(r=>({...r})),origin,amount:b.total};
    this.setData({rows:b.rows,sum:L.money(b.total),promo:b.promo?L.money(b.promo):'',half:b.half?L.money(b.half):'',fast:false});
    this.show('checkout');
  },
  deliverySpeed(e) { this.setData({fast:e.currentTarget.dataset.speed==='fast'}); },
  cancelCheckout() {
    const origin=this.pending?.origin || 'feed';
    this.pending=null;
    if (origin==='cart') this.openCart();
    else { this.syncFeed(); this.show('feed'); }
  },
  backFeed() { this.syncFeed(); this.show('feed'); },
  confirmOrder() {
    if (!this.pending) return;
    const {rows,origin,amount}=this.pending;
    this.pending=null;
    const now=Date.now();
    const o={id:now+'-'+Math.random().toString(36).slice(2,8),items:rows,amount,time:now,fast:this.data.fast,
      duration:L.eta(rows,amount,this.data.fast)*60000,rider:Math.floor(Math.random()*L.RIDERS.length),revealed:false};
    if (origin==='cart') this.model.cart=[];
    this.model.orders.unshift(o);
    this.persist();
    this.startDelivery(o);
  },
  routeDue() {
    if (this.data.screen==='reveal') { this.resumeReveal(); return; }
    if (['checkout','cart','follow'].includes(this.data.screen)) return;
    const now=Date.now();
    for (const o of this.model.orders) this.updateDelivery(o,now);
    const due=this.model.orders.filter(o=>o.done && !o.revealed).sort((a,b)=>a.time-b.time)[0];
    if (this.data.screen==='delivery' && this.tracked && !this.tracked.revealed) {
      this.startDelivery(this.tracked);
      return;
    }
    if (due) { this.reveal(due); return; }
    this.showFollow(now);
  },
  showFollow(now=Date.now()) {
    const next=this.model.orders.filter(o=>o.revealed && !o.followedAt && o.followAt && o.followAt<=now)
      .sort((a,b)=>a.followAt-b.followAt)[0];
    if (next) {
      this.following=next;
      this.setData({followName:next.items[0]?.name || '那一单'});
      this.show('follow');
    }
  },
  updateDelivery(o,now) {
    const patch=L.deliveryDelay(o,now);
    if (patch) Object.assign(o,patch);
    const arrived=!o.done && !o.revealed && L.progress(o,now).stage===4;
    if (arrived) o.done=true;
    if (patch || arrived) this.persist();
  },
  toggleChat() { this.setData({chatOpen:!this.data.chatOpen}); },
  track(e) {
    const o=this.model.orders.find(row=>row.id===e.currentTarget.dataset.id);
    if (o && !o.revealed) this.startDelivery(o);
  },
  startDelivery(o) {
    this.stopTimers();
    if (this.tracked!==o || this.data.screen!=='delivery') {
      this.heldProgress=0;
      this.setData({chatOpen:false});
    }
    this.tracked=o;
    this.show('delivery');
    const tick=()=>{
      const now=Date.now();
      this.updateDelivery(o,now);
      const v=orderView(o,now,this.heldProgress);
      this.heldProgress=v.ratio;
      this.setData({active:v});
      if (v.stage===4) {
        clearInterval(this.ticker);
        this.ticker=null;
        this.arrivalTimer=setTimeout(()=>this.reveal(o),850);
        return false;
      }
      return true;
    };
    if (tick()) this.ticker=setInterval(tick,1000);
  },
  reveal(o) {
    const first=!this.model.seen;
    o.fact=L.fact(o,this.model.lastFact);
    o.done=true;
    this.model.lastFact=o.fact;
    this.currentReveal=o;
    this.persist();
    this.revealStarted=Date.now();
    this.setData({first,revealStep:0,orderCells:cells(L.orderStats(o)),coldFact:o.fact,mood:-1,moodAction:''});
    this.show('reveal');
    this.resumeReveal();
  },
  resumeReveal() {
    (this.revealTimers || []).forEach(clearTimeout);
    this.revealTimers=[];
    const times=L.revealTimes[this.data.first?'first':'repeat'];
    const elapsed=Date.now()-this.revealStarted;
    const advance=step=>{
      if (this.data.screen!=='reveal' || step<=this.data.revealStep) return;
      this.setData({revealStep:step});
      if (step===times.length) {
        this.model.seen=true;
        this.currentReveal.revealed=true;
        this.persist();
      }
    };
    times.forEach((offset,i)=>{
      if (i<this.data.revealStep) return;
      if (offset<=elapsed) advance(i+1);
      else this.revealTimers.push(setTimeout(()=>advance(i+1),offset-elapsed));
    });
  },
  chooseMood(e) {
    const i=Number(e.currentTarget.dataset.index);
    const o=this.currentReveal;
    if (!o?.revealed || !L.moods[i]) return;
    o.mood=i;
    o.moodMinutes=Math.round((Date.now()-o.time)/60000);
    o.followAt=i===1 ? null : Date.now()+DAY;
    this.setData({mood:i,moodAction:['那就是真的想要','那就到这里','先放一会儿'][i]});
    this.persist();
  },
  leaveReveal() {
    this.show(this.data.mood<0 || this.data.mood===2 ? 'feed' : 'orders');
    if (this.data.screen==='feed') this.syncFeed();
    this.routeDue();
  },
  keepBrowsing() { this.backFeed(); this.routeDue(); },
  answerFollow(e) {
    if (!this.following) return;
    const answer=e.currentTarget.dataset.answer;
    this.following.followUpMood=answer==='skip'?null:answer;
    this.following.lasting=answer==='still';
    this.following.followedAt=Date.now();
    this.persist();
    this.following=null;
    this.backFeed();
    this.routeDue();
  },
  openAbout() { this.setData({about:true}); },
  closeAbout() { this.setData({about:false}); },
  onShareAppMessage() { return {title:'美点 · 深夜留给自己的五分钟',path:'/pages/home/index'}; },
  async makePoster() {
    const archive=this.data.screen==='archive';
    const l=L.ledger(this.model.orders);
    const o=archive?l.latest:this.currentReveal;
    if (!o || (!archive && !o.revealed) || this.data.posterBusy) return;
    this.setData({posterBusy:true});
    try {
      const file=await generate(o,l,archive);
      this.setData({poster:file});
    } catch (_) { xhs.showToast({title:'海报生成失败，请重试',icon:'none'}); }
    finally { this.setData({posterBusy:false}); }
  },
  closePoster() { this.setData({poster:''}); },
  savePoster() {
    if (!this.data.poster) return;
    xhs.saveImageToPhotosAlbum({
      filePath:this.data.poster,
      success:()=>xhs.showToast({title:'已保存到相册'}),
      fail:()=>xhs.showToast({title:'未能保存，请检查相册权限',icon:'none'})
    });
  }
});
