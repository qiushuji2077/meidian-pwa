const L=require('./logic');
function generate(order,ledger,archive) {
  return new Promise((resolve,reject)=>{
    if (typeof xhs.createCanvasContext!=='function') { reject(Error('Canvas unavailable')); return; }
    const dish=order.items[0];
    const canvas='posterCanvas';
    const w=540,h=720;
    const color=archive?'#ffffff':'#161412';
    const bg=archive?'#0a0908':'#f3f1ec';
    const draw=photo=>{
      const c=xhs.createCanvasContext(canvas);
      const text=(s,x,y,n,ink=color)=>{
        c.setFontSize(n);
        c.setFillStyle(ink);
        c.fillText(s,x,y);
      };
      const string=(value,length)=>Array.from(value).length>length ? Array.from(value).slice(0,length-1).join('')+'…' : value;
      c.setFillStyle(bg);
      c.fillRect(0,0,w,h);
      text('没',36,45,26);
      text('点',64,45,26,archive?'#ff5538':color);
      text(archive?'省钱账本':'没点战报',36,86,34);
      text(archive?'最近一笔已完成订单':'本单',36,107,14);
      if (photo) {
        const [fx,fy]=(dish.focal || '50% 50%').split(' ').map(parseFloat).map(num=>num/100);
        const scale=Math.max(468/photo.width,254/photo.height);
        const sw=468/scale,sh=254/scale;
        c.drawImage(photo.path,(photo.width-sw)*fx,(photo.height-sh)*fy,sw,sh,36,122,468,254);
        text('配图由 AI 生成',36,394,12);
      } else {
        text('门口什么也没有。',64,250,28);
      }
      const name=dish ? dish.name+(dish.qty>1?' ×'+dish.qty:'')+(order.items.length>1?' 等 '+order.items.length+' 种':'') : '夜宵';
      text(string(name,28),36,421,18);
      function metrics(rows,y) {
        rows.forEach(([label,value],i)=>{
          const x=36+i*157;
          text(label,x,y,13);
          text(value,x,y+24,18);
        });
      }
      metrics(L.orderStats(order),453);
      const kcal=L.orderKcal(order);
      text('本单少吃约 '+kcal+' kcal · 约合慢跑 '+(kcal?Math.max(1,Math.round(kcal/10)):0)+' 分钟',36,503,15);
      text('累计留下 '+L.money(ledger.kept)+' · '+ledger.count+' 笔',36,541,21);
      text('本月留下 '+L.money(ledger.month),36,566,15);
      metrics(L.ledgerStats(ledger),596);
      text('冷知识 · '+L.fact(order),36,650,11);
      text('热量与运动换算仅为估算',36,685,12);
      c.draw(false,()=>xhs.canvasToTempFilePath({
        canvasId:canvas,x:0,y:0,width:w,height:h,destWidth:1080,destHeight:1440,fileType:'png',
        success:r=>resolve(r.tempFilePath),fail:reject
      }));
    };
    const safeDraw=photo=>{try { draw(photo); } catch (error) { reject(error); }};
    if (dish && typeof xhs.getImageInfo==='function') xhs.getImageInfo({src:L.art(dish.id),success:safeDraw,fail:()=>safeDraw(null)});
    else safeDraw(null);
  });
}
module.exports={generate};
