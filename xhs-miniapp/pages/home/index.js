const L = require('../../utils/logic');
const { generate } = require('../../utils/poster');
const KEY = 'meidian-xhs-v1';
const DAY = 86400000;
const cells = entries => entries.map(([label,value]) => ({label,value}));
const dishView = item => ({ ...item, image: L.art(item.id), priceText: L.money(item.price), originalText: L.money(item.orig) });
const bag = rows => ({ ...L.pricing(rows), rows: rows.map(dishView) });
const categories = [{id:'all',name:'全部'}, ...Object.keys(L.CAT_LABEL).map(id => ({id,name:L.CAT_LABEL[id]}))];
const initial = () => ({cart:[],orders:[],seen:false,lastFact:'',feed:{category:'all',position:0}});
function listing(category) { return L.items.filter(d => category==='all' || d.cat===category); }
function orderView(o, now) {
  const p = L.progress(o,now);
  const parts = o.items.map(row => row.name + (row.qty>1 ? ' ×'+row.qty : ''));
  const rider = L.RIDERS[o.rider] || L.RIDERS[0];
  return { ...o, ...p, name:parts.join('、'), price:L.money(o.amount), riderName:rider.name, status:L.stages[p.stage],
    stamp:new Date(o.time).toLocaleString('zh-CN'), messages:p.stage===0 ? [] : rider.msgs.slice(0,p.stage>=4?3:p.stage>=3?2:1),
    timeline:L.stages.map((label,i)=>({label,active:i<=p.stage})), mapX:12+p.ratio*75, mapY:72-p.ratio*48 };
}
Page({
  data: {
    screen:'feed', seen:false, categories, category:'all', swiperIndex:0, dishes:[], cartCount:0, cartPrice:'', rows:[], tracking:null,
    sum:'', promo:'', half:'', fast:false, active:null, orders:[], total:'', count:0, ledgerCells:[], hasLatest:false,
    orderCells:[], first:false, flipped:false, coldFact:'', moods:L.moods, mood:-1, moodAction:'', archiveLines:[],
    followName:'', about:false, poster:'', posterBusy:false
  },
  onLoad() {
    let record;
    try { record=xhs.getStorageSync(KEY); } catch (_) {}
    this.model=record && Array.isArray(record.orders) && Array.isArray(record.cart) ? record : initial();
    this.model.feed ||= initial().feed;
    this.refresh();
    this.syncFeed();
  },
  onShow() { if (this.model) this.routeDue(); },
  onHide() { this.stopTimers(); },
  onUnload() { this.stopTimers(); },
  stopTimers() {
    clearInterval(this.ticker);
    clearTimeout(this.flipTimer);
    this.ticker=null;
  },
  persist() {
    try { xhs.setStorageSync(KEY,this.model); } catch (_) {
      xhs.showToast({title:'本次记录未能保存',icon:'none'});
    }
  },
  refresh() {
    const l = L.ledger(this.model.orders);
    const now=Date.now();
    this.setData({
      seen:this.model.seen, cartCount:this.model.cart.reduce((n,r)=>n+r.qty,0), cartPrice:L.money(L.pricing(this.model.cart).total),
      orders:this.model.orders.map(o=>orderView(o,now)), total:L.money(l.kept),count:l.count,
      tracking:this.model.orders.find(o=>!o.revealed)?.id || null,
      ledgerCells:cells(L.ledgerStats(l)),hasLatest:!!l.latest,archiveLines:L.archiveLines(this.model.orders,l)
    });
  },
  show(screen) {
    if (screen!=='delivery') { clearInterval(this.ticker); this.ticker=null; }
    this.setData({screen});
    this.refresh();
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
  selectCategory(e) {
    const category=e.currentTarget.dataset.id;
    if (category===this.model.feed.category) return;
    this.model.feed={category,position:0};
    this.syncFeed();
    this.persist();
  },
  swipe(e) {
    if (e.detail.source !== 'touch') return;
    this.model.feed.position=this.windowOrigin+e.detail.current;
    if (e.detail.current===0 || e.detail.current===this.data.dishes.length-1) this.syncFeed();
    else this.setData({swiperIndex:e.detail.current});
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
    const o={id:now+'-'+Math.random().toString(36).slice(2,8),items:rows,amount,time:now,
      duration:L.eta(rows,amount,this.data.fast)*60000,rider:Math.floor(Math.random()*L.RIDERS.length),revealed:false};
    if (origin==='cart') this.model.cart=[];
    this.model.orders.unshift(o);
    this.persist();
    this.startDelivery(o);
  },
  routeDue() {
    if (this.data.screen==='reveal') { this.resumeFlip(); return; }
    if (['checkout','cart','follow'].includes(this.data.screen)) return;
    const now=Date.now();
    const due=this.model.orders.find(o=>!o.revealed && L.progress(o,now).stage===4);
    if (due) { this.reveal(due); return; }
    if (this.data.screen==='delivery' && this.tracked && !this.tracked.revealed) {
      this.startDelivery(this.tracked);
      return;
    }
    const next=this.model.orders.find(o=>o.revealed && !o.followedAt && o.followAt && o.followAt<=now);
    if (next) {
      this.following=next;
      this.setData({followName:orderView(next,now).name});
      this.show('follow');
    }
  },
  track(e) {
    const o=this.model.orders.find(row=>row.id===e.currentTarget.dataset.id);
    if (o && !o.revealed) this.startDelivery(o);
  },
  startDelivery(o) {
    clearInterval(this.ticker);
    this.tracked=o;
    this.show('delivery');
    const tick=()=>{
      const now=Date.now();
      const v=orderView(o,now);
      if (v.stage===4) this.reveal(o);
      else this.setData({active:v});
    };
    tick();
    if (this.data.screen==='delivery') this.ticker=setInterval(tick,1000);
  },
  reveal(o) {
    const first=!this.model.seen;
    o.fact=L.fact(o,this.model.lastFact);
    o.revealed=true;
    this.model.seen=true;
    this.model.lastFact=o.fact;
    this.currentReveal=o;
    this.persist();
    this.setData({first,flipped:!first,orderCells:cells(L.orderStats(o)),coldFact:o.fact,mood:-1,moodAction:''});
    this.show('reveal');
    this.resumeFlip();
  },
  resumeFlip() {
    if (this.data.flipped) return;
    clearTimeout(this.flipTimer);
    this.flipTimer=setTimeout(()=>this.setData({flipped:true}),900);
  },
  chooseMood(e) {
    const i=Number(e.currentTarget.dataset.index);
    const o=this.currentReveal;
    if (!o || !L.moods[i]) return;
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
  answerFollow(e) {
    if (!this.following) return;
    this.following.lasting=e.currentTarget.dataset.answer==='still';
    this.following.followedAt=Date.now();
    this.persist();
    this.following=null;
    this.backFeed();
  },
  deferFollow() {
    if (!this.following) return;
    this.following.followAt=Date.now()+DAY;
    this.persist();
    this.following=null;
    this.backFeed();
  },
  openAbout() { this.setData({about:true}); },
  closeAbout() { this.setData({about:false}); },
  onShareAppMessage() { return {title:'美点 · 深夜留给自己的五分钟',path:'/pages/home/index'}; },
  async makePoster() {
    const archive=this.data.screen==='archive';
    const l=L.ledger(this.model.orders);
    const o=archive?l.latest:this.currentReveal;
    if (!o || this.data.posterBusy) return;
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
