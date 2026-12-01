const { items, CAT_LABEL, FOOD_FACTS, GENERAL_FOOD_FACTS, RIDERS } = require('./catalog.js');
const byId = id => items.find(item => item.id === id);
const money = n => '¥' + Math.round(n * 100) / 100;
const orderKcal = o => (o.items || []).reduce((sum, row) => sum + (row.kcal || 0) * row.qty, 0);
const cuts = [0, .18, .4, .72, 1];
const tiers = [[1000,'夜宵绝缘体'],[500,'夜宵观察员'],[250,'深夜守门员'],[100,'钱包守夜人'],[0,'嘴馋新手']];
const stages = ['商家已接单','餐品制作中','骑手已取餐','距离你约 800 米','已送达'];
const revealTimes = { first:[0,800,2600,3400,4200,4800,5200], repeat:[200,700,1300] };
const moods = ['还是很想吃','好像过去了','说不清'];
const art = id => '/assets/' + id + '.webp';
function pricing(rows) {
  let total = 0, original = 0, half = 0;
  for (const r of rows) {
    const unit = Math.round(r.price * 100);
    original += Math.round(r.orig * 100) * r.qty;
    half += r.secondHalfPrice ? Math.floor(r.qty / 2) * Math.round(unit / 2) : 0;
    total += unit * r.qty;
  }
  return { total: (total-half)/100, promo: (original-total+half)/100, half: half/100 };
}
function ledger(orders, now = new Date()) {
  const past = orders.filter(o => o.done || o.revealed);
  let cents = 0, month = 0, kcal = 0;
  const dates = new Set();
  for (const o of past) {
    const date = new Date(o.time);
    const value = Math.round(o.amount * 100);
    cents += value;
    kcal += orderKcal(o);
    if (!Number.isNaN(date.getTime())) dates.add(date.toDateString());
    if (date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()) month += value;
  }
  return { kept: cents/100, month: month/100, kcal, days: dates.size, count: past.length,
    title: tiers.find(t => cents >= t[0]*100)[1], latest: past[0] || null };
}
function facts(order) {
  const cat = (order.items || [])[0]?.cat;
  return Object.prototype.hasOwnProperty.call(FOOD_FACTS, cat) ? FOOD_FACTS[cat] : GENERAL_FOOD_FACTS;
}
function fact(order, last, random = Math.random) {
  const pool = facts(order);
  if (pool.includes(order.fact)) return order.fact;
  const options = pool.filter(s => s !== last);
  return options[Math.floor(random() * options.length)];
}
function eta(rows, amount, fast, random = Math.random) {
  if (fast) return 1;
  return Math.max(8, Math.max(...rows.map(r => r.minutes)) + Math.round(random()*4-2) + (amount>=100?10:amount>=60?4:0));
}
function progress(o, now) {
  const ratio = o.done || o.revealed ? 1 : Math.max(0, Math.min(1, (now-o.time)/o.duration));
  return { ratio, stage:stageAt(ratio), minutes: ratio===1 ? 0 : Math.max(1, Math.ceil((o.time+o.duration-now)/60000)) };
}
function stageAt(ratio) {
  return cuts.reduce((result, cut, i) => ratio >= cut ? i : result, 0);
}
function deliveryDelay(o, now, random=Math.random) {
  const elapsed=now-o.time;
  if (o.done || o.revealed || o.fast || o.delayTried || o.duration===60000 || elapsed<=o.duration*.2) return null;
  if (elapsed<o.duration && random()<.4) return {delayTried:true,delayEvent:true,duration:o.duration+(60+random()*90)*1000};
  return {delayTried:true};
}
function deliveryChat(order, stage) {
  const rider=RIDERS[order.rider] || RIDERS[0];
  const msgs=['我是'+rider.name+'，这单我送'];
  if (stage>=1) msgs.push(rider.msgs[0]);
  if (order.delayEvent) msgs.push('商家说还要一会儿，出餐稍慢');
  if (stage>=2 && order.delayEvent) msgs.push('商家出餐稍慢，我再等一下');
  if (stage>=3) msgs.push(rider.msgs[1]);
  if (stage>=4) msgs.push(rider.msgs[2]);
  return msgs;
}
const routeSegments = [
  [[86,78],[140,96],[168,150],[220,168]],
  [[220,168],[272,186],[300,188],[348,210]],
  [[348,210],[396,232],[400,250],[428,292]]
];
const routePoints=[{x:86,y:78,len:0}];
for (const [a,b,c,d] of routeSegments) {
  for (let i=1;i<=24;i++) {
    const t=i/24, u=1-t;
    const xy=j=>u**3*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t**3*d[j];
    const x=xy(0),y=xy(1),prev=routePoints[routePoints.length-1];
    routePoints.push({x,y,len:prev.len+Math.hypot(x-prev.x,y-prev.y)});
  }
}
function mapPoint(ratio) {
  const distance=Math.max(0,Math.min(1,ratio))*routePoints[routePoints.length-1].len;
  const index=routePoints.findIndex(p=>p.len>=distance);
  const end=routePoints[index],start=routePoints[Math.max(0,index-1)];
  const t=index ? (distance-start.len)/(end.len-start.len) : 0;
  return {x:(start.x+(end.x-start.x)*t)/520*100,y:(start.y+(end.y-start.y)*t)/360*100};
}
function orderStats(o) {
  return [['模拟订单',money(o.amount)],['实际支付','¥0'],['留下',money(o.amount)]];
}
function ledgerStats(l) {
  return [['累计少吃','约 '+l.kcal+' kcal'],['坚持天数',l.days+' 天'],['称号',l.title]];
}
function band(h) {
  return h<2?'凌晨 0–2 点':h<5?'凌晨 2–5 点':h<11?'上午':h<17?'下午':h<21?'晚上':'夜里 21–24 点';
}
function archiveLines(orders, l, stay={}, now=new Date()) {
  const bands = {};
  const answered = [];
  let lasting = 0;
  for (const o of orders) {
    if (!o.done && !o.revealed) continue;
    const slot = band(new Date(o.time).getHours());
    bands[slot] = (bands[slot] || 0) + 1;
    if (o.mood != null && Number.isFinite(o.moodMinutes)) answered.push(o);
    const d = new Date(o.followedAt || 0);
    if (o.lasting && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) lasting++;
  }
  const peak = Object.keys(bands).sort((a,b) => bands[b]-bands[a])[0];
  const lines = peak ? ['你最常在'+peak+'开这些单。'] : [];
  if (answered.length >= 2) {
    const average = Math.round(answered.reduce((n,o) => n + o.moodMinutes,0)/answered.length);
    lines.push('下单大约 '+average+' 分钟后，'+answered.length+' 次里有 '+answered.filter(o=>o.mood===1).length+' 次好像过去了。');
  }
  const dwell=Object.keys(stay).filter(cat=>CAT_LABEL[cat]).sort((a,b)=>stay[b]-stay[a])[0];
  if (dwell && stay[dwell]>3000) lines.push('你在「'+CAT_LABEL[dwell]+'」上停得最久。');
  if (lasting) lines.push('这个月，有 '+lasting+' 件过了一夜还想要。');
  if (l.count) lines.push('留下 '+money(l.kept)+' · '+l.count+' 笔。');
  return lines.length ? lines : ['还没有足够的记录。过几单再看。'];
}
module.exports = { items,CAT_LABEL,RIDERS,byId,money,art,moods,pricing,ledger,facts,fact,eta,progress,stages,stageAt,deliveryDelay,deliveryChat,mapPoint,revealTimes,orderKcal,orderStats,ledgerStats,archiveLines };
