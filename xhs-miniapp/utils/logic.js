const { items, CAT_LABEL, FOOD_FACTS, GENERAL_FOOD_FACTS, RIDERS } = require('./catalog.js');
const byId = id => items.find(item => item.id === id);
const money = n => '¥' + Math.round(n * 100) / 100;
const orderKcal = o => (o.items || []).reduce((sum, row) => sum + (row.kcal || 0) * row.qty, 0);
const cuts = [0, .18, .4, .72, 1];
const tiers = [[1000,'夜宵绝缘体'],[500,'夜宵观察员'],[250,'深夜守门员'],[100,'钱包守夜人'],[0,'嘴馋新手']];
const stages = ['商家接单','正在备餐','骑手取餐','配送途中','已送达'];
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
  const past = orders.filter(o => o.revealed);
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
  const ratio = Math.max(0, Math.min(1, (now-o.time)/o.duration));
  const stage = cuts.reduce((result, cut, i) => ratio >= cut ? i : result, 0);
  return { ratio, stage, minutes: Math.max(0, Math.ceil((o.time+o.duration-now)/60000)) };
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
function archiveLines(orders, l) {
  if (!l.count) return ['还没有足够的记录。过几单再看。'];
  const bands = {};
  const answered = [];
  let lasting = 0;
  const now = new Date();
  for (const o of orders) {
    if (!o.revealed) continue;
    const slot = band(new Date(o.time).getHours());
    bands[slot] = (bands[slot] || 0) + 1;
    if (o.mood != null) answered.push(o);
    const d = new Date(o.followedAt || 0);
    if (o.lasting && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) lasting++;
  }
  const peak = Object.keys(bands).sort((a,b) => bands[b]-bands[a])[0];
  const lines = ['你最常在'+peak+'开这些单。'];
  if (answered.length >= 2) {
    const average = Math.round(answered.reduce((n,o) => n + o.moodMinutes,0)/answered.length);
    lines.push('下单大约 '+average+' 分钟后，'+answered.length+' 次里有 '+answered.filter(o=>o.mood===1).length+' 次好像过去了。');
  }
  if (lasting) lines.push('这个月，有 '+lasting+' 件过了一夜还想要。');
  lines.push('留下 '+money(l.kept)+' · '+l.count+' 笔。');
  return lines;
}
module.exports = { items,CAT_LABEL,RIDERS,byId,money,art,moods,pricing,ledger,facts,fact,eta,progress,stages,orderKcal,orderStats,ledgerStats,archiveLines };
