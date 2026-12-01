const L=require('./logic');
function generate(order,ledger,archive) {
  return new Promise((resolve,reject)=>{
    if (typeof xhs.createCanvasContext!=='function') { reject(Error('Canvas unavailable')); return; }
    const dish=order.items[0];
    const canvas='posterCanvas';
    const w=540,h=720;
    const color=archive?'#ffffff':'#161412';
    const bg=archive?'#0a0908':'#f3f1ec';
    const muted=archive?'rgba(255,255,255,.62)':'#615b53';
    const rule=archive?'rgba(255,255,255,.1)':'rgba(22,20,18,.2)';
    const draw=photo=>{
      const c=xhs.createCanvasContext(canvas);
      const text=(s,x,y,n,ink=color,bold=false,max=468)=>{
        c.setFontSize(n);
        c.setFillStyle(ink);
        const width=c.measureText(s).width;
        c.save();
        c.translate(x,y);
        if (width>max) c.scale(max/width,1);
        c.fillText(s,0,0);
        if (bold) c.fillText(s,.45,0);
        c.restore();
      };
      const fill=(x,y,width,height,ink)=>{
        c.setFillStyle(ink);
        c.fillRect(x,y,width,height);
      };
      c.setTextBaseline('alphabetic');
      fill(0,0,w,h,bg);
      const markSize=archive?22:19.5;
      text('没',36,43,markSize,color,true);
      text('点',archive?58:59.5,43,markSize,archive?'#ff5538':color,true);
      text(archive?'省钱账本':'没点战报',36,85.5,35,color,true);
      text(archive?'最近一笔已完成订单':'本单',36,105.5,13,muted);
      const left=36,top=113,photoW=468,photoH=260,radius=18;
      fill(left,top,photoW,photoH,'#0a0908');
      if (photo) {
        const [fx,fy]=(dish.focal || '50% 50%').split(' ').map(num=>parseFloat(num)/100);
        const scale=Math.max(photoW/photo.width,photoH/photo.height);
        const sw=photoW/scale,sh=photoH/scale;
        c.drawImage(photo.path,(photo.width-sw)*fx,(photo.height-sh)*fy,sw,sh,left,top,photoW,photoH);
        fill(398,top+12,90,22,'rgba(10,9,8,.78)');
        text('配图由 AI 生成',404,top+27,11,'#f3f1ec');
      } else {
        text('门口什么也没有。',60,252.5,29,'#f3f1ec');
      }
      c.setFillStyle(bg);
      for (const [x,y,dx,dy] of [[left,top,1,1],[left+photoW,top,-1,1],
          [left,top+photoH,1,-1],[left+photoW,top+photoH,-1,-1]]) {
        c.beginPath();
        c.moveTo(x,y);
        c.lineTo(x+dx*radius,y);
        c.quadraticCurveTo(x,y,x,y+dy*radius);
        c.closePath();
        c.fill();
      }
      const name=dish ? dish.name+(dish.qty>1?' ×'+dish.qty:'')+(order.items.length>1?' 等 '+order.items.length+' 种':'') : '夜宵';
      text(name,36,405.5,20.5,color,true);
      function metrics(rows,y) {
        rows.forEach(([label,value],i)=>{
          const x=36+i*156;
          text(label,x,y,13,muted,false,147);
          text(value,x,y+22,18.5,color,true,147);
        });
      }
      metrics(L.orderStats(order),432.5);
      const kcal=L.orderKcal(order);
      text('本单少吃约 '+kcal+' kcal · 约合慢跑 '+(kcal?Math.max(1,Math.round(kcal/10)):0)+' 分钟',36,478.5,14,muted);
      fill(36,494.5,468,1,rule);
      text('累计留下 '+L.money(ledger.kept)+' · '+ledger.count+' 笔',36,522,20,color,true);
      text('本月留下 '+L.money(ledger.month),36,544.5,14,muted);
      metrics(L.ledgerStats(ledger),570);
      fill(36,608.5,2.5,25,archive?muted:'#9b9184');
      text('冷知识 · '+L.fact(order),47,624.5,11.5,color,false,457);
      fill(36,650,468,1,rule);
      text('小红书搜「没点」',36,673.5,16,color,true);
      text('热量与运动换算仅为估算',36,701.5,11.5,muted);
      c.draw(false,()=>xhs.canvasToTempFilePath({
        canvasId:canvas,x:0,y:0,width:w,height:h,destWidth:1080,destHeight:1440,fileType:'png',
        success:r=>resolve(r.tempFilePath),fail:reject
      }));
    };
    const safeDraw=photo=>{try { draw(photo?.path && photo.width>0 && photo.height>0 ? photo : null); } catch (error) { reject(error); }};
    if (dish && typeof xhs.getImageInfo==='function') xhs.getImageInfo({src:L.art(dish.id),success:safeDraw,fail:()=>safeDraw(null)});
    else safeDraw(null);
  });
}
module.exports={generate};
