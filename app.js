const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => `¥${(+n).toFixed(2).replace(/\.?0+$/, '')}`;
const pick = a => a[Math.floor(Math.random() * a.length)];
const vibrate = ms => {
  if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(ms);
};
const img = id => `./images/${id}.webp`;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const DRIVERS = [
  { name: '刘师傅', plate: '沪A·**291', avatar: './images/riders/rider-01.webp',
    msgs: ['店里还在装袋，我在门口等', '前面红灯有点久', '已经到小区门口了'] },
  { name: '阿杰', plate: '粤B·**620', avatar: './images/riders/rider-02.webp',
    msgs: ['取到了，先绕开施工路段', '你这栋楼电梯有点慢', '放门口了，袋子我压了一下'] },
  { name: '周姐', plate: '京C·**183', avatar: './images/riders/rider-03.webp',
    msgs: ['出餐了，我骑过去', '小区门禁刷不上，稍等', '放到门口了，注意拿'] },
  { name: '老陈', plate: '浙A·**447', avatar: './images/riders/rider-04.webp',
    msgs: ['商家说还差两分钟', '这条路今晚车多', '到了，我按了门铃没人应'] },
  { name: '小南', plate: '苏A·**902', avatar: './images/riders/rider-05.webp',
    msgs: ['拿到了，汤没洒', '雨有点大，我开慢点', '到了，放在地毯边上'] },
  { name: '阿凯', plate: '川A·**118', avatar: './images/riders/rider-06.webp',
    msgs: ['刚出锅，有点烫手', '导航绕了一圈', '到门口了，我先不敲门'] },
  { name: '林哥', plate: '湘A·**773', avatar: './images/riders/rider-07.webp',
    msgs: ['接单了，他们还在炒', '过高架了', '到了，放门口右侧'] },
  { name: '阿敏', plate: '闽D·**556', avatar: './images/riders/rider-08.webp',
    msgs: ['我到店了，还在等', '前面堵了一下', '送到了，你看下'] },
  { name: '小何', plate: '鄂A·**330', avatar: './images/riders/rider-09.webp',
    msgs: ['好了，我出发', '风有点大', '到了哈'] },
  { name: '张叔', plate: '鲁B·**841', avatar: './images/riders/rider-10.webp',
    msgs: ['出餐慢了一点', '已经进小区了', '放门口了'] },
];

const items = [
  { id: 'mala', name: '招牌麻辣烫 · 自由选', shop: '椒麻事务所', desc: '红油底料 · 芝麻酱 · 脆豆皮 · 宽粉加量', price: 42, kcal: 850, orig: 58, cat: 'spicy', focal: '50% 48%', rating: 4.8, monthly: 428, minutes: 25, dist: '1.1km', promo: false },
  { id: 'bbq', name: '炭烤羊肉串 ×12', shop: '夜航烧烤', desc: '现烤 · 孜然辣椒 · 送烤茄子', price: 36, kcal: 780, orig: 48, cat: 'grill', focal: '50% 62%', rating: 4.9, monthly: 1204, minutes: 28, dist: '0.8km', promo: true, deal: '夜宵榜' },
  { id: 'kaoqiezi', name: '蒜蓉烤茄子', shop: '茄火未眠', desc: '锡纸炭烤 · 蒜蓉 · 葱花红椒', price: 16.8, kcal: 280, orig: 22, cat: 'grill', focal: '50% 60%', rating: 4.7, monthly: 1360, minutes: 22, dist: '1.1km', promo: false },
  { id: 'jichi', name: '蜜汁烤鸡翅 ×6', shop: '翅尖夜炭', desc: '蜜汁刷酱 · 炭火焦边 · 六只一份', price: 32.8, kcal: 690, orig: 42, cat: 'grill', focal: '50% 55%', rating: 4.8, monthly: 2140, minutes: 26, dist: '1.4km', promo: false },
  { id: 'mianjin', name: '烤面筋', shop: '一签筋道', desc: '螺旋面筋 · 孜然辣粉 · 炭火刷酱', price: 18, kcal: 410, orig: 24, cat: 'grill', focal: '50% 55%', rating: 4.7, monthly: 1060, minutes: 19, dist: '0.9km', promo: false },
  { id: 'lobster', name: '蒜蓉小龙虾 中份', shop: '红壳夜市', desc: '约 4 斤 · 蒜蓉 / 麻辣可选', price: 88, kcal: 1100, orig: 128, cat: 'seafood', focal: '50% 52%', rating: 4.7, monthly: 356, minutes: 35, dist: '1.6km', promo: true, deal: '直降 40' },
  { id: 'luosifen', name: '柳州螺蛳粉加大', shop: '酸笋巷', desc: '酸笋 · 花生 · 腐竹 · 爆辣可选', price: 26, kcal: 900, orig: 35, cat: 'noodles', focal: '48% 50%', rating: 4.7, monthly: 890, minutes: 22, dist: '1.0km', promo: false },
  { id: 'fried', name: '脆皮炸鸡双拼桶', shop: '十二点半炸鸡', desc: '现炸脆皮 · 蜂蜜芥末 · 送冰可乐', price: 49.9, kcal: 1700, orig: 69, cat: 'fried', focal: '50% 44%', rating: 4.8, monthly: 892, minutes: 20, dist: '1.2km', promo: true, deal: '夜宵特惠' },
  { id: 'kchicken', name: '韩式芝士炸鸡', shop: '双层脆皮', desc: '双层脆皮 · 芝士酱 · 甜辣酱', price: 52, kcal: 1250, orig: 72, cat: 'fried', focal: '50% 46%', rating: 4.8, monthly: 560, minutes: 24, dist: '1.3km', promo: false },
  { id: 'burger', name: '双层芝士牛肉堡套餐', shop: '北巷堡', desc: '两层牛肉 · 融化芝士 · 薯条可乐', price: 38, kcal: 1350, orig: 52, cat: 'western', focal: '50% 42%', rating: 4.6, monthly: 412, minutes: 22, dist: '1.2km', promo: false },
  { id: 'burger2', name: '培根芝士厚牛堡', shop: '灯塔美式', desc: '厚切培根 · 双层芝士 · 秘制酱', price: 35, kcal: 850, orig: 48, cat: 'western', focal: '50% 49%', rating: 4.5, monthly: 312, minutes: 23, dist: '1.4km', promo: false },
  { id: 'pizza', name: '榴莲芝士披萨 9寸', shop: '薄边窑', desc: '金枕榴莲 · 马苏里拉 · 薄脆边', price: 58, kcal: 1500, orig: 78, cat: 'western', focal: '50% 58%', rating: 4.6, monthly: 278, minutes: 30, dist: '1.8km', promo: true, deal: '立减 20' },
  { id: 'pizza2', name: '意式番茄肉肠披萨', shop: '夜炉', desc: '萨拉米 · 罗勒 · 莫扎里拉', price: 48, kcal: 1700, orig: 68, cat: 'western', focal: '50% 48%', rating: 4.7, monthly: 241, minutes: 28, dist: '1.5km', promo: false },
  { id: 'ramen', name: '浓汤豚骨拉面加蛋', shop: '骨汤铺', desc: '12 小时熬汤 · 叉烧 · 溏心蛋', price: 45, kcal: 950, orig: 56, cat: 'noodles', focal: '50% 55%', rating: 4.8, monthly: 633, minutes: 25, dist: '0.9km', promo: false },
  { id: 'guoqiao', name: '过桥米线', shop: '桥头热汤', desc: '热汤米线 · 肉片 · 配菜分碟', price: 39.8, kcal: 740, orig: 48, cat: 'noodles', focal: '50% 52%', rating: 4.8, monthly: 1470, minutes: 29, dist: '1.7km', promo: false },
  { id: 'lamian', name: '兰州牛肉拉面', shop: '一勺清汤', desc: '清汤细面 · 牛肉薄片 · 白萝卜辣油', price: 26, kcal: 640, orig: 32, cat: 'noodles', focal: '50% 57%', rating: 4.8, monthly: 2630, minutes: 23, dist: '1.2km', promo: false },
  { id: 'reganmian', name: '武汉热干面', shop: '拌到夜深', desc: '芝麻酱拌面 · 葱花 · 辣油', price: 15.8, kcal: 560, orig: 20, cat: 'noodles', focal: '50% 58%', rating: 4.7, monthly: 1940, minutes: 18, dist: '0.8km', promo: false },
  { id: 'zhajiang', name: '老北京炸酱面', shop: '酱拌胡同', desc: '浓香炸酱 · 黄瓜丝 · 豆芽', price: 26.8, kcal: 690, orig: 34, cat: 'noodles', focal: '50% 58%', rating: 4.7, monthly: 1270, minutes: 22, dist: '1.3km', promo: false },
  { id: 'xiaomian', name: '重庆小面 · 红油豌杂', shop: '山城廿四', desc: '豌杂 · 花生碎 · 葱花 · 可调辣', price: 18, kcal: 750, orig: 25, cat: 'noodles', focal: '50% 50%', rating: 4.9, monthly: 2104, minutes: 18, dist: '0.7km', promo: false },
  { id: 'pho', name: '越南牛肉粉', shop: '南风粉店', desc: '清汤牛腱 · 香菜柠檬 · 河粉', price: 32, kcal: 550, orig: 42, cat: 'noodles', focal: '50% 48%', rating: 4.6, monthly: 198, minutes: 26, dist: '1.4km', promo: false },
  { id: 'noodles', name: '红油抄手宽面', shop: '红油栈', desc: '红油 · 抄手 · 宽面 · 花生碎', price: 28, kcal: 800, orig: 38, cat: 'spicy', focal: '50% 58%', rating: 4.7, monthly: 670, minutes: 21, dist: '1.1km', promo: false },
  { id: 'sushi', name: '三文鱼握寿司拼盘', shop: '潮汐握', desc: '冰鲜三文鱼 · 醋饭 · 芥末酱油', price: 68, kcal: 650, orig: 88, cat: 'seafood', focal: '50% 60%', rating: 4.8, monthly: 154, minutes: 32, dist: '2.0km', promo: false },
  { id: 'hotpot', name: '一人食牛油火锅', shop: '一锅夜', desc: '毛肚 · 鸭血 · 宽粉 · 配菜随心', price: 69, kcal: 1100, orig: 99, cat: 'spicy', focal: '50% 64%', rating: 4.7, monthly: 288, minutes: 34, dist: '1.7km', promo: true, deal: '限时 7 折' },
  { id: 'maocai', name: '冒菜豪华双人份', shop: '冒沿', desc: '午餐肉 · 宽粉 · 海鲜菇 · 毛肚', price: 55, kcal: 1600, orig: 78, cat: 'spicy', focal: '50% 50%', rating: 4.7, monthly: 421, minutes: 30, dist: '1.3km', promo: false },
  { id: 'bobo', name: '钵钵鸡冷吃套餐', shop: '冷锅巷', desc: '红油香料 · 鸡肉豆皮宽粉', price: 32, kcal: 750, orig: 45, cat: 'spicy', focal: '50% 48%', rating: 4.6, monthly: 390, minutes: 20, dist: '1.0km', promo: false },
  { id: 'grilledfish', name: '香辣烤鱼 中份', shop: '江边烤', desc: '草鱼 · 豆芽宽粉 · 可选微辣特辣', price: 98, kcal: 1500, orig: 138, cat: 'grill', focal: '50% 54%', rating: 4.8, monthly: 176, minutes: 40, dist: '2.2km', promo: true, deal: '直降 40' },
  { id: 'grilled', name: '炭烤鸡翅拼盘', shop: '夜航烧烤', desc: '蜜汁 / 香辣 · 现烤出炉', price: 39, kcal: 760, orig: 52, cat: 'grill', focal: '50% 58%', rating: 4.8, monthly: 744, minutes: 26, dist: '0.8km', promo: false },
  { id: 'claypot', name: '腊肠煲仔饭', shop: '焦饭档', desc: '腊肠 · 蛋 · 酱油焦饭', price: 34, kcal: 850, orig: 45, cat: 'rice', focal: '50% 50%', rating: 4.7, monthly: 512, minutes: 24, dist: '1.1km', promo: false },
  { id: 'huangmenji', name: '黄焖鸡米饭加大', shop: '砂锅巷', desc: '鸡肉土豆 · 青椒 · 香菇 · 米饭', price: 28, kcal: 950, orig: 36, cat: 'rice', focal: '50% 50%', rating: 4.6, monthly: 980, minutes: 22, dist: '0.9km', promo: false },
  { id: 'friedrice', name: '扬州炒饭加大', shop: '老灶炒饭', desc: '粒粒分明 · 虾仁火腿', price: 24, kcal: 850, orig: 32, cat: 'rice', focal: '50% 48%', rating: 4.5, monthly: 640, minutes: 18, dist: '0.8km', promo: false },
  { id: 'xiaolongbao', name: '鲜肉小笼包 12 个', shop: '汤皮铺', desc: '皮薄汤多 · 醋姜同送', price: 26, kcal: 750, orig: 35, cat: 'dimsum', focal: '50% 46%', rating: 4.8, monthly: 733, minutes: 20, dist: '1.2km', promo: false },
  { id: 'buns', name: '流沙奶黄包 6 个', shop: '早茶夜档', desc: '现蒸 · 流心奶黄', price: 28, kcal: 870, orig: 36, cat: 'dimsum', focal: '50% 48%', rating: 4.6, monthly: 210, minutes: 22, dist: '1.5km', promo: false },
  { id: 'roujiamo', name: '腊汁肉夹馍 ×2', shop: '白吉馍', desc: '酥脆白吉馍 · 腊汁猪肉 · 青椒丁', price: 22, kcal: 1000, orig: 30, cat: 'snack', focal: '50% 57%', rating: 4.7, monthly: 458, minutes: 19, dist: '1.0km', promo: false },
  { id: 'lvrou', name: '驴肉火烧 ×2', shop: '火烧夜铺', desc: '层层酥皮 · 驴肉馅 · 青椒', price: 34, kcal: 790, orig: 42, cat: 'snack', focal: '50% 57%', rating: 4.7, monthly: 820, minutes: 24, dist: '1.6km', promo: false },
  { id: 'takoyaki', name: '章鱼小丸子 8颗', shop: '丸灯小摊', desc: '章鱼丸 · 木鱼花 · 海苔和沙拉酱', price: 21.8, kcal: 480, orig: 28, cat: 'snack', focal: '50% 59%', rating: 4.8, monthly: 2190, minutes: 21, dist: '1.0km', promo: false },
  { id: 'jianbing', name: '鸡蛋煎饼果子', shop: '街口摊', desc: '薄脆 · 香菜 · 甜面酱 · 辣椒', price: 12, kcal: 480, orig: 16, cat: 'snack', focal: '50% 50%', rating: 4.6, monthly: 1102, minutes: 16, dist: '0.6km', promo: false },
  { id: 'colawings', name: '可乐鸡翅 8 只', shop: '家常夜厨', desc: '可乐卤香 · 软烂入味', price: 29, kcal: 780, orig: 39, cat: 'rice', focal: '50% 48%', rating: 4.5, monthly: 367, minutes: 24, dist: '1.3km', promo: true, deal: '今晚减 10' },
  { id: 'ducknack', name: '麻辣鸭脖礼盒', shop: '卤口', desc: '真空锁鲜 · 微辣 / 特辣', price: 35, kcal: 600, orig: 48, cat: 'snack', focal: '50% 50%', rating: 4.6, monthly: 529, minutes: 18, dist: '0.9km', promo: false },
  { id: 'stinkytofu', name: '油炸臭豆腐', shop: '南门口夜摊', desc: '外酥内嫩 · 特制浇汁', price: 15, kcal: 450, orig: 20, cat: 'snack', focal: '50% 50%', rating: 4.4, monthly: 808, minutes: 17, dist: '0.7km', promo: false },
  { id: 'chicken', name: '香辣鸡腿堡套餐', shop: '十二点半炸鸡', desc: '鸡腿堡 · 薯条 · 可乐', price: 29.9, kcal: 1050, orig: 42, cat: 'fried', focal: '50% 58%', rating: 4.5, monthly: 1208, minutes: 18, dist: '1.1km', promo: true, deal: '超值套餐' },
  { id: 'ribs', name: '蜜汁烤肋排', shop: '烟熏室', desc: '慢烤 4 小时 · 蜂蜜焦糖', price: 78, kcal: 1100, orig: 108, cat: 'grill', focal: '50% 52%', rating: 4.7, monthly: 143, minutes: 36, dist: '2.1km', promo: true, deal: '立减 30' },
  { id: 'steak', name: '黑椒菲力牛排', shop: '夜厨西餐', desc: '五分熟 · 黑椒汁 · 配时蔬', price: 68, kcal: 520, orig: 98, cat: 'western', focal: '50% 46%', rating: 4.6, monthly: 167, minutes: 32, dist: '1.9km', promo: false },
  { id: 'shrimp', name: '黄油蒜蓉虾', shop: '海风档', desc: '鲜虾 · 黄油蒜蓉 · 法棍', price: 58, kcal: 680, orig: 78, cat: 'seafood', focal: '50% 59%', rating: 4.7, monthly: 201, minutes: 28, dist: '1.6km', promo: false },
  { id: 'huajia', name: '辣炒花甲', shop: '浪尖小炒', desc: '带壳花甲 · 干辣椒 · 葱段', price: 32.8, kcal: 390, orig: 42, cat: 'seafood', focal: '50% 55%', rating: 4.8, monthly: 1850, minutes: 23, dist: '1.3km', promo: false },
  { id: 'pasta', name: '奶油培根意面', shop: '灯塔美式', desc: '厚切培根 · 帕玛森 · 黑胡椒', price: 42, kcal: 850, orig: 56, cat: 'western', focal: '50% 60%', rating: 4.6, monthly: 255, minutes: 24, dist: '1.4km', promo: false },
  { id: 'curry', name: '日式咖喱猪排饭', shop: '一番夜食', desc: '炸猪排 · 浓郁咖喱 · 福神渍', price: 36, kcal: 1000, orig: 48, cat: 'rice', focal: '50% 58%', rating: 4.6, monthly: 344, minutes: 23, dist: '1.2km', promo: false },
  { id: 'tacos', name: '炸鸡芝士塔可', shop: '北巷堡', desc: '脆壳 · 鸡柳 · 芝士酱', price: 29, kcal: 620, orig: 39, cat: 'western', focal: '50% 48%', rating: 4.4, monthly: 188, minutes: 21, dist: '1.3km', promo: false },
  { id: 'fries', name: '芝士炸薯条大份', shop: '灯塔美式', desc: '拉丝芝士 · 番茄酱蜂蜜芥末', price: 18, kcal: 620, orig: 25, cat: 'fried', focal: '50% 53%', rating: 4.5, monthly: 701, minutes: 16, dist: '1.2km', promo: false },
  { id: 'oden', name: '关东煮暖心套餐', shop: '二十四小时柜', desc: '萝卜 · 福袋 · 魔芋 · 鱼丸', price: 22, kcal: 330, orig: 28, cat: 'snack', focal: '50% 52%', rating: 4.6, monthly: 456, minutes: 15, dist: '0.5km', promo: false },
  { id: 'onigiri', name: '金枪鱼饭团 ×2', shop: '二十四小时柜', desc: '微波 30 秒 · 海苔香', price: 14, kcal: 420, orig: 18, cat: 'snack', focal: '50% 48%', rating: 4.4, monthly: 812, minutes: 14, dist: '0.5km', promo: false },
  { id: 'tea', name: '黑糖波波鲜奶 大杯', shop: '糖水铺', desc: '少冰 · 七分甜 · 双份波波', price: 16, kcal: 550, orig: 23, cat: 'drink', focal: '50% 82%', rating: 4.8, monthly: 1502, minutes: 15, dist: '0.6km', promo: true, deal: '第二杯半价', secondHalfPrice: true },
  { id: 'yuni', name: '芋泥波波奶茶', shop: '芋见月亮', desc: '芋泥挂壁 · 冰奶茶 · 黑糖波波', price: 22, kcal: 470, orig: 28, cat: 'drink', focal: '50% 65%', rating: 4.8, monthly: 2930, minutes: 18, dist: '0.9km', promo: false },
  { id: 'boba', name: '黑糖珍珠鲜奶', shop: '炒糖', desc: '手炒黑糖 · Q 弹珍珠', price: 18, kcal: 460, orig: 25, cat: 'drink', focal: '50% 42%', rating: 4.7, monthly: 966, minutes: 16, dist: '0.7km', promo: false },
  { id: 'matcha', name: '抹茶生椰拿铁', shop: '绿雾', desc: '宇治抹茶 · 厚椰乳 · 奶盖', price: 22, kcal: 320, orig: 29, cat: 'drink', focal: '50% 40%', rating: 4.6, monthly: 388, minutes: 17, dist: '0.8km', promo: false },
  { id: 'lemon', name: '手打柠檬茶', shop: '酸柠', desc: '鲜柠 · 香水柠檬 · 微糖', price: 15, kcal: 100, orig: 22, cat: 'drink', focal: '50% 42%', rating: 4.6, monthly: 720, minutes: 14, dist: '0.6km', promo: false },
  { id: 'coffee', name: '冰美式大杯', shop: '夜班咖啡', desc: '深度烘焙 · 少冰 · 可加糖', price: 9.9, kcal: 10, orig: 18, cat: 'drink', focal: '50% 47%', rating: 4.5, monthly: 2301, minutes: 12, dist: '0.4km', promo: true, deal: '咖啡补贴' },
  { id: 'cake', name: '海盐巧克力蛋糕', shop: '午夜烘焙', desc: '浓巧 · 海盐焦糖 · 冷藏更佳', price: 28, kcal: 420, orig: 39, cat: 'sweet', focal: '50% 48%', rating: 4.8, monthly: 214, minutes: 20, dist: '1.1km', promo: false },
  { id: 'cookie', name: '纽约软曲奇 ×3', shop: '烤箱刚出', desc: '巧克力流心 · 温热更好吃', price: 22, kcal: 660, orig: 30, cat: 'sweet', focal: '50% 50%', rating: 4.7, monthly: 301, minutes: 18, dist: '1.0km', promo: false },
  { id: 'ice', name: '香草脆筒冰淇淋', shop: '冰柜', desc: '香草软冰 · 脆筒 · 巧克力酱', price: 15, kcal: 240, orig: 22, cat: 'sweet', focal: '50% 3%', rating: 4.5, monthly: 544, minutes: 14, dist: '0.6km', promo: false },
  { id: 'dessert', name: '提拉米苏杯', shop: '甜品研究所', desc: '马斯卡彭 · 咖啡酒渍手指饼', price: 26, kcal: 380, orig: 36, cat: 'sweet', focal: '50% 51%', rating: 4.6, monthly: 177, minutes: 22, dist: '1.3km', promo: false },
  { id: 'chips', name: '蜂蜜黄油薯片大罐', shop: '二十四小时柜', desc: '进口 · 咔嚓停不下来', price: 12.9, kcal: 720, orig: 18, cat: 'snack', focal: '50% 50%', rating: 4.4, monthly: 1904, minutes: 13, dist: '0.5km', promo: false },
  { id: 'beer', name: '精酿 IPA 330ml ×2', shop: '酒花纪', desc: '果香型 · 冰镇更佳', price: 36, kcal: 330, orig: 48, cat: 'drink', focal: '50% 48%', rating: 4.5, monthly: 266, minutes: 16, dist: '0.7km', promo: false },
  { id: 'salad', name: '牛油果鸡胸沙拉', shop: '轻食计划', desc: '油醋汁 · 牛油果 · 鸡胸', price: 32, kcal: 480, orig: 42, cat: 'western', focal: '50% 48%', rating: 4.3, monthly: 149, minutes: 20, dist: '1.2km', promo: false },
  { id: 'brunch', name: '全套美式早午餐', shop: '夜厨西餐', desc: '炒蛋 · 培根 · 松饼 · 薯饼', price: 48, kcal: 950, orig: 68, cat: 'western', focal: '50% 46%', rating: 4.5, monthly: 132, minutes: 28, dist: '1.8km', promo: true, deal: '套餐立减' },
  { id: 'feast', name: '深夜大盘分享餐', shop: '派对外卖', desc: '炸物拼盘 · 蘸酱齐全', price: 128, kcal: 2000, orig: 168, cat: 'fried', focal: '50% 56%', rating: 4.6, monthly: 98, minutes: 38, dist: '2.0km', promo: true, deal: '直降 40' },

  { id: 'samswiss', name: '原味伯爵瑞士卷 16片', shop: '夜半大仓', desc: '动物奶油 · 原味 / 伯爵双拼 · 会员价', price: 59.8, kcal: 2750, orig: 79.8, cat: 'sweet', focal: '50% 58%', rating: 4.9, monthly: 8600, minutes: 42, dist: '5.2km', promo: true, deal: '会员价' },
  { id: 'samchicken', name: '招牌美式烤鸡', shop: '夜半大仓', desc: '约 3 斤 · 出炉即售 · 热食区排队王', price: 39.8, kcal: 2400, orig: 59.8, cat: 'grill', focal: '50% 59%', rating: 4.7, monthly: 4200, minutes: 38, dist: '5.2km', promo: true, deal: '会员价' },
  { id: 'samdurian', name: '苏丹王榴莲千层', shop: '夜半大仓', desc: '整只约 1kg · 榴莲果肉夹层 · 冷藏更好吃', price: 109, kcal: 3300, orig: 158, cat: 'sweet', focal: '50% 63%', rating: 4.8, monthly: 1860, minutes: 45, dist: '5.4km', promo: true, deal: '会员价' },
  { id: 'sammochi', name: '原味麻薯面包 24个', shop: '夜半大仓', desc: '一整盘带走 · 软糯 · 早餐下午茶都合适', price: 29.8, kcal: 2600, orig: 39.8, cat: 'dimsum', focal: '50% 62%', rating: 4.8, monthly: 5100, minutes: 40, dist: '5.1km', promo: true, deal: '会员价' },
  { id: 'sambagel', name: '蔓越莓贝果 6个', shop: '夜半大仓', desc: '空气炸锅复热 · 夹奶酪更好吃', price: 22.6, kcal: 1560, orig: 32.6, cat: 'snack', focal: '50% 62%', rating: 4.6, monthly: 2400, minutes: 40, dist: '5.3km', promo: false },
  { id: 'sambean', name: '生牛乳绿豆雪糕', shop: '夜半大仓', desc: '绵密奶味 · 整颗绿豆 · 冰柜断货王', price: 39.8, kcal: 1100, orig: 52, cat: 'sweet', focal: '50% 56%', rating: 4.9, monthly: 9200, minutes: 36, dist: '5.0km', promo: true, deal: '断货王' },
  { id: 'sampork', name: '三味肉松脆', shop: '夜半大仓', desc: '原味 / 扁桃仁 / 腰果 · 大袋分享', price: 59.9, kcal: 1800, orig: 79.9, cat: 'snack', focal: '50% 61%', rating: 4.8, monthly: 3300, minutes: 38, dist: '5.2km', promo: true, deal: '会员价' },
  { id: 'samoranges', name: '冻干脐橙巧克力', shop: '夜半大仓', desc: '真橙片裹巧克力 · 独立小包', price: 69.8, kcal: 1600, orig: 89.8, cat: 'snack', focal: '50% 63%', rating: 4.7, monthly: 1540, minutes: 40, dist: '5.4km', promo: false },
  { id: 'samlime', name: '小青柠汁 1.5L', shop: '夜半大仓', desc: '大瓶家庭装 · 冰镇更顺', price: 19.8, kcal: 650, orig: 28.8, cat: 'drink', focal: '50% 53%', rating: 4.6, monthly: 6100, minutes: 35, dist: '4.8km', promo: true, deal: '会员价' },
  { id: 'samcroissant', name: '黄油可颂 10个', shop: '夜半大仓', desc: '复烤更香 · 烘焙区常备', price: 33.8, kcal: 2250, orig: 45.8, cat: 'dimsum', focal: '50% 55%', rating: 4.7, monthly: 2800, minutes: 40, dist: '5.1km', promo: false },

  { id: 'dyduckpot', name: '螺蛳鸭脚煲', shop: '柳州夜煲', desc: '鸭脚软烂 · 酸笋田螺 · 直播间常客', price: 58, kcal: 950, orig: 88, cat: 'spicy', focal: '50% 64%', rating: 4.8, monthly: 62000, minutes: 32, dist: '1.4km', promo: true, deal: '直播爆款' },
  { id: 'dyburger', name: '中国汉堡套餐', shop: '卷风堡铺', desc: '香辣鸡腿堡 · 薯条可乐 · 9.9 起那套', price: 15.9, kcal: 1060, orig: 22.9, cat: 'western', focal: '50% 57%', rating: 4.5, monthly: 284000, minutes: 18, dist: '0.9km', promo: true, deal: '已售 28万' },
  { id: 'dyice', name: '柠檬水 + 香草冰淇淋', shop: '冰灯小站', desc: '少冰 · 正常糖 · 门口永远在排队', price: 8, kcal: 270, orig: 12, cat: 'drink', focal: '50% 55%', rating: 4.6, monthly: 510000, minutes: 14, dist: '0.5km', promo: true, deal: '直播爆款' },
  { id: 'dytea', name: '茉莉鲜奶茶', shop: '夜壶茶舍', desc: '原叶鲜奶茶 · 少冰七分糖 · 标准杯', price: 16, kcal: 300, orig: 22, cat: 'drink', focal: '50% 40%', rating: 4.7, monthly: 197000, minutes: 16, dist: '0.7km', promo: true, deal: '已售 19万' },
  { id: 'dyhotpot', name: '牛油火锅食材套餐', shop: '涮夜补给站', desc: '一人食 · 毛肚虾滑 · 回家自己煮', price: 49.9, kcal: 2100, orig: 79.9, cat: 'spicy', focal: '50% 66%', rating: 4.7, monthly: 98000, minutes: 28, dist: '1.2km', promo: true, deal: '直播爆款' },
  { id: 'maoxuewang', name: '毛血旺', shop: '沸夜红钵', desc: '鸭血 · 毛肚 · 豆芽红汤', price: 48, kcal: 850, orig: 62, cat: 'spicy', focal: '50% 57%', rating: 4.8, monthly: 1570, minutes: 29, dist: '1.5km', promo: false },
  { id: 'xiangguo', name: '麻辣香锅', shop: '火候正旺', desc: '干锅翻炒 · 虾 · 藕片和西兰花', price: 46.8, kcal: 920, orig: 58, cat: 'spicy', focal: '50% 60%', rating: 4.8, monthly: 2410, minutes: 26, dist: '1.2km', promo: false },
  { id: 'budae', name: '韩式部队锅', shop: '夜炉咕嘟', desc: '午餐肉香肠 · 泡菜 · 芝士泡面', price: 49.8, kcal: 1180, orig: 62, cat: 'spicy', focal: '50% 56%', rating: 4.7, monthly: 1020, minutes: 30, dist: '1.8km', promo: false },
  { id: 'dycasing', name: '脆皮淀粉肠 ×5', shop: '夜市淀粉肠', desc: '现炸 · 刷酱 · 半夜刷到就会下单', price: 12, kcal: 650, orig: 18, cat: 'snack', focal: '50% 44%', rating: 4.4, monthly: 331000, minutes: 16, dist: '0.6km', promo: true, deal: '已售 33万' },
  { id: 'dybeef', name: '酸汤肥牛米线', shop: '酸汤馆', desc: '金汤肥牛 · 米线 · 加一份牛肉', price: 32, kcal: 720, orig: 45, cat: 'noodles', focal: '50% 58%', rating: 4.7, monthly: 125000, minutes: 24, dist: '1.1km', promo: true, deal: '直播爆款' },
  { id: 'dyskewer', name: '炸串拼盘', shop: '路边炸串', desc: '鸡软骨年糕面筋 · 刷干料', price: 28, kcal: 1250, orig: 39, cat: 'fried', focal: '50% 52%', rating: 4.6, monthly: 220000, minutes: 20, dist: '0.8km', promo: true, deal: '已售 22万' },
  { id: 'dyneck', name: '锁鲜装鸭脖', shop: '夜卤鸭档', desc: '微辣 · 真空锁鲜 · 追剧必备', price: 29.9, kcal: 550, orig: 42, cat: 'snack', focal: '50% 62%', rating: 4.6, monthly: 156000, minutes: 18, dist: '0.9km', promo: false },
  { id: 'dydumpling', name: '鲜肉云吞 20只', shop: '云角饺铺', desc: '鲜肉馅 · 清汤葱花 · 一人食刚好', price: 22, kcal: 1050, orig: 32, cat: 'dimsum', focal: '50% 58%', rating: 4.7, monthly: 84000, minutes: 20, dist: '1.0km', promo: true, deal: '直播爆款' },
  { id: 'changfen', name: '鲜虾肠粉', shop: '白汽肠粉', desc: '薄透粉皮 · 整虾 · 甜豉汁', price: 24.8, kcal: 370, orig: 32, cat: 'dimsum', focal: '50% 54%', rating: 4.8, monthly: 2310, minutes: 21, dist: '0.8km', promo: false },
  { id: 'suancaijiaozi', name: '酸菜猪肉水饺', shop: '一笼夜话', desc: '酸菜猪肉馅 · 清水煮 · 蘸碟', price: 26, kcal: 650, orig: 32, cat: 'dimsum', focal: '50% 55%', rating: 4.7, monthly: 1030, minutes: 22, dist: '1.1km', promo: false },
  { id: 'shaomai', name: '糯米烧卖', shop: '糯香早到', desc: '薄皮收口 · 酱香糯米 · 竹笼蒸', price: 17.8, kcal: 520, orig: 23, cat: 'dimsum', focal: '50% 57%', rating: 4.7, monthly: 1560, minutes: 18, dist: '0.9km', promo: false },
  { id: 'dychop', name: '咔嚓鸡排', shop: '咔嚓鸡排', desc: '现炸大片 · 撒料 · 边走边吃', price: 13.9, kcal: 600, orig: 19.9, cat: 'fried', focal: '50% 54%', rating: 4.5, monthly: 412000, minutes: 16, dist: '0.7km', promo: true, deal: '已售 41万' },
  { id: 'dyshaxian', name: '鸭腿套餐', shop: '阿灯卤饭铺', desc: '卤鸭腿 · 蒸饺 · 米饭 · 深夜还开', price: 18, kcal: 850, orig: 25, cat: 'rice', focal: '50% 61%', rating: 4.4, monthly: 173000, minutes: 18, dist: '0.6km', promo: false },
  { id: 'dycold', name: '烤冷面', shop: '东北烤冷面', desc: '铁板现煎 · 甜面酱火腿肠 · 刷蛋', price: 12, kcal: 550, orig: 16, cat: 'snack', focal: '50% 62%', rating: 4.5, monthly: 119000, minutes: 17, dist: '0.8km', promo: true, deal: '直播爆款' },
  { id: 'dyfish', name: '香辣烤鱼 一条', shop: '起浪烤鱼', desc: '119 那条 · 豆芽宽粉 · 可微辣特辣', price: 99, kcal: 1800, orig: 139, cat: 'grill', focal: '50% 57%', rating: 4.7, monthly: 47000, minutes: 34, dist: '1.8km', promo: true, deal: '预售爆款' },
  { id: 'dyzibo', name: '小饼 + 羊肉串', shop: '小饼夜炉', desc: '小饼卷串 · 蘸料 · 夜市那一口', price: 48, kcal: 780, orig: 68, cat: 'grill', focal: '50% 62%', rating: 4.8, monthly: 71000, minutes: 28, dist: '1.5km', promo: true, deal: '直播爆款' },

  { id: 'gurut-bbq', name: '单人烤肉餐（五花 + 牛小排 + 包菜）', shop: '炭火小站', desc: '五花 · 牛小排 · 生菜包肉 · 泡菜碟', price: 59.9, kcal: 1050, orig: 89, cat: 'barbecue', focal: '50% 58%', rating: 4.8, monthly: 186000, minutes: 32, dist: '1.4km', promo: true, deal: '直播爆款' },
  { id: 'dahanhao-bbq', name: '朝鲜族五花烤肉双人份', shop: '长夜炭屋', desc: '厚切五花 · 蒜片葱花 · 苏子叶', price: 128, kcal: 2300, orig: 168, cat: 'barbecue', focal: '50% 55%', rating: 4.8, monthly: 54000, minutes: 35, dist: '1.6km', promo: true, deal: '夜宵双人' },
  { id: 'yinsanshun-bbq', name: '自助烤肉夜宵套餐', shop: '烤肉放映厅', desc: '五花牛小排 · 包菜泡菜 · 蛋黄土豆', price: 69.9, kcal: 1500, orig: 138, cat: 'barbecue', focal: '50% 58%', rating: 4.7, monthly: 92000, minutes: 34, dist: '1.5km', promo: true, deal: '膨胀券' },
  { id: 'shanzhong-seafood-frog', name: '海鲜大咖蛙蛙煲', shop: '蛙声夜煲', desc: '牛蛙腿 · 虾蟹鱿鱼 · 砂锅红油', price: 79.9, kcal: 1600, orig: 128, cat: 'frog', focal: '50% 52%', rating: 4.8, monthly: 210000, minutes: 36, dist: '1.7km', promo: true, deal: '直播爆款' },
  { id: 'shanzhong-claw-frog', name: '凤爪蛙蛙煲', shop: '蛙声夜煲', desc: '牛蛙腿 · 卤凤爪 · 一人 / 双人', price: 59.9, kcal: 1400, orig: 89, cat: 'frog', focal: '50% 52%', rating: 4.8, monthly: 248000, minutes: 34, dist: '1.7km', promo: true, deal: '已售 24万' },
  { id: 'beijing-kaoya', name: '北京烤鸭半只（饼丝甜面酱）', shop: '鸭炉胡同', desc: '半只切片 · 荷叶饼 · 黄瓜丝甜面酱', price: 98, kcal: 2100, orig: 138, cat: 'regional', focal: '50% 58%', rating: 4.7, monthly: 18600, minutes: 38, dist: '2.4km', promo: true, deal: '夜宵半只' },
  { id: 'fuzhou-fishball', name: '福州鱼丸汤', shop: '榕城丸铺', desc: '手打鱼丸 · 清汤紫菜 · 切开有馅', price: 26, kcal: 300, orig: 36, cat: 'regional', focal: '50% 52%', rating: 4.8, monthly: 42000, minutes: 22, dist: '1.2km', promo: true, deal: '地方菜热榜' },
  { id: 'dongpo-pork', name: '东坡肉盖饭', shop: '湖边焖饭铺', desc: '两块东坡肉 · 青菜米饭 · 外卖盒', price: 42, kcal: 920, orig: 58, cat: 'regional', focal: '50% 52%', rating: 4.7, monthly: 15800, minutes: 28, dist: '1.8km', promo: false },
  { id: 'xiaoguo-shengjian', name: '鲜肉生煎 8 只', shop: '锅底见生煎', desc: '铁板焦底 · 芝麻葱花 · 一口汤汁', price: 22, kcal: 590, orig: 32, cat: 'shengjian', focal: '50% 52%', rating: 4.7, monthly: 86000, minutes: 20, dist: '0.9km', promo: true, deal: '烟火榜' },
  { id: 'pork-guotie', name: '鲜肉锅贴 12 只', shop: '夜市锅贴', desc: '焦底鲜肉 · 红油醋碟 · 12 只一盘', price: 19.9, kcal: 770, orig: 28, cat: 'shengjian', focal: '50% 55%', rating: 4.6, monthly: 64000, minutes: 18, dist: '0.8km', promo: true, deal: '夜宵一人食' },
  { id: 'ziyan-chicken', name: '卤味套餐（鸡 + 凉菜）', shop: '卤灯小馆', desc: '卤鸡腿翅 · 拍黄瓜花生菠菜', price: 37, kcal: 750, orig: 58, cat: 'luwei', focal: '50% 58%', rating: 4.8, monthly: 174000, minutes: 22, dist: '1.0km', promo: true, deal: '37 元套餐' },
  { id: 'ziyan-liangcai', name: '夫妻肺片 / 口水鸡拼盘', shop: '卤灯小馆', desc: '肺片 · 口水鸡 · 花生碎花椒', price: 42, kcal: 850, orig: 62, cat: 'luwei', focal: '50% 55%', rating: 4.7, monthly: 98000, minutes: 20, dist: '1.0km', promo: true, deal: '直播爆款' },

  { id: 'congee', name: '砂锅海鲜粥', shop: '粥火未熄', desc: '砂锅米粥 · 带壳鲜虾 · 葱花', price: 29.9, kcal: 460, orig: 39, cat: 'rice', focal: '50% 63%', rating: 4.8, monthly: 1260, minutes: 26, dist: '1.2km', promo: false },
  { id: 'pidanzhou', name: '皮蛋瘦肉粥（配油条）', shop: '半夜粥灯', desc: '米粥慢熬 · 皮蛋瘦肉 · 配酥油条', price: 22.8, kcal: 540, orig: 29, cat: 'rice', focal: '50% 56%', rating: 4.8, monthly: 2430, minutes: 22, dist: '1.0km', promo: false },
  { id: 'gyudon', name: '日式牛丼（温泉蛋）', shop: '夕火丼屋', desc: '薄切牛肉 · 甜洋葱 · 温泉蛋和红姜', price: 36.8, kcal: 790, orig: 46, cat: 'rice', focal: '50% 54%', rating: 4.8, monthly: 1730, minutes: 23, dist: '1.3km', promo: false },
  { id: 'lurou', name: '台式卤肉饭（卤蛋）', shop: '灯下卤碗', desc: '酱香肉丁 · 卤蛋半颗 · 青菜', price: 28.8, kcal: 730, orig: 36, cat: 'rice', focal: '50% 56%', rating: 4.8, monthly: 2340, minutes: 20, dist: '1.1km', promo: false },
  { id: 'chuanchuan', name: '热锅串串', shop: '签签有火', desc: '麻辣红汤 · 莲藕片 · 菌菇蔬菜串', price: 36.9, kcal: 780, orig: 49, cat: 'spicy', focal: '50% 53%', rating: 4.7, monthly: 2150, minutes: 25, dist: '1.6km', promo: false },
  { id: 'oyster', name: '蒜蓉烤生蚝 ×7', shop: '六点蚝炉', desc: '炭火带壳烤 · 蒜蓉 · 葱花红椒', price: 39.9, kcal: 480, orig: 56, cat: 'seafood', focal: '50% 62%', rating: 4.8, monthly: 1830, minutes: 24, dist: '1.4km', promo: false },
  { id: 'chaohefen', name: '干炒牛河', shop: '锅边起雾', desc: '宽河粉 · 牛肉片 · 豆芽葱段', price: 27.9, kcal: 780, orig: 36, cat: 'noodles', focal: '50% 61%', rating: 4.7, monthly: 1480, minutes: 21, dist: '0.9km', promo: false },
  { id: 'tangshui', name: '杨枝甘露', shop: '月下甜盏', desc: '芒果块 · 西米 · 椰奶底', price: 19.9, kcal: 320, orig: 26, cat: 'sweet', focal: '50% 64%', rating: 4.8, monthly: 1960, minutes: 17, dist: '0.8km', promo: false },
  { id: 'jiuniang', name: '酒酿小圆子', shop: '糯月糖铺', desc: '米酒糟 · 糯米小圆子 · 枸杞桂花', price: 18.8, kcal: 320, orig: 25, cat: 'sweet', focal: '50% 55%', rating: 4.8, monthly: 1340, minutes: 20, dist: '0.9km', promo: false },
  { id: 'shuangpinai', name: '双皮奶（红豆）', shop: '奶皮小碗', desc: '嫩奶皮 · 蜜红豆 · 冷藏入口', price: 19.8, kcal: 330, orig: 26, cat: 'sweet', focal: '50% 58%', rating: 4.7, monthly: 1590, minutes: 19, dist: '1.0km', promo: false },
  { id: 'shuiguolao', name: '鲜切水果捞', shop: '果灯夜甜', desc: '芒果西瓜火龙果 · 鲜切拌奶底', price: 25.8, kcal: 360, orig: 34, cat: 'sweet', focal: '50% 58%', rating: 4.7, monthly: 1780, minutes: 23, dist: '1.2km', promo: false },
  { id: 'qingbuliang', name: '海南清补凉', shop: '椰影糖摊', desc: '椰奶碎冰 · 豆类 · 西瓜和芋圆', price: 22.8, kcal: 410, orig: 29, cat: 'sweet', focal: '50% 54%', rating: 4.8, monthly: 1640, minutes: 21, dist: '1.2km', promo: false },
];
items.forEach(x => { x.img = img(x.id); });

const WINDOW = 9;
const HALF = 4;

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null || raw === '') return fallback;
    return JSON.parse(raw);
  } catch (_) {
    return fallback;
  }
}

const state = {
  page: 'feed',
  cart: readStore('meidian-cart', []),
  orders: readStore('meidian-orders', []),
  activeOrder: readStore('meidian-active', null),
  moods: readStore('meidian-moods', []),
  wanted: readStore('meidian-wanted', []),
  hasRevealed: localStorage.getItem('meidian-revealed') === '1',
  lastFoodFact: readStore('meidian-last-food-fact', ''),
  category: '',
  categoryScroll: 0,
  playlist: [],
  seenRound: new Set(),
  round: 0,
  logical: 0,
  dwellCount: 0,
  stay: readStore('meidian-stay', {}),
  stayStart: 0,
  stayCat: null,
  shownCta: new Set(),
  dwellTimers: {},
  deliveryTimers: [],
  mapRaf: 0,
};

(function adoptActiveOrder() {
  const o = state.activeOrder;
  if (!o) return;
  const row = state.orders.find(x => x.id === o.id);
  if (row) {
    Object.assign(row, o);
    state.activeOrder = row;
  }
})();

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function byId(id) { return items.find(x => x.id === id); }
function itemName(item, fallback = '订单') {
  return byId(item?.id)?.name || item?.name || fallback;
}

const OPENERS = ['mala', 'bbq', 'fried'];
function nextItemId() {
  if (!state.category && !state.playlist.length) {
    const id = pick(OPENERS);
    state.seenRound.add(id);
    return id;
  }
  const catalog = state.category ? items.filter(x => x.cat === state.category) : items;
  let pool = catalog.filter(x => !state.seenRound.has(x.id));
  if (!pool.length) {
    state.seenRound.clear();
    state.round++;
    const last = state.playlist[state.playlist.length - 1];
    pool = catalog.filter(x => x.id !== last);
    if (!pool.length) pool = catalog;
  }
  const id = pick(pool).id;
  state.seenRound.add(id);
  return id;
}

function ensureAhead() {
  const need = Math.max(state.logical + HALF + 2, Math.max(0, state.logical - HALF) + WINDOW);
  while (state.playlist.length < need) {
    state.playlist.push(nextItemId());
  }
}

function save() {
  try {
    localStorage.setItem('meidian-orders', JSON.stringify(state.orders));
    localStorage.setItem('meidian-active', JSON.stringify(state.activeOrder));
    localStorage.setItem('meidian-cart', JSON.stringify(state.cart.map(x => ({
      id: x.id, name: x.name, price: x.price, orig: x.orig, qty: x.qty, img: x.img, shop: x.shop,
      minutes: x.minutes, addedAt: x.addedAt,
    }))));
    localStorage.setItem('meidian-moods', JSON.stringify(state.moods));
    localStorage.setItem('meidian-wanted', JSON.stringify(state.wanted));
    localStorage.setItem('meidian-stay', JSON.stringify(state.stay));
    localStorage.setItem('meidian-last-food-fact', JSON.stringify(state.lastFoodFact));
    if (state.hasRevealed) localStorage.setItem('meidian-revealed', '1');
  } catch (_) { /* quota or private mode */ }
}

function cartCount() { return state.cart.reduce((s, x) => s + x.qty, 0); }
function linePricing(x) {
  const unit = Math.round(x.price * 100);
  const original = Math.round((x.orig ?? x.price) * 100) * x.qty;
  const halfPrice = byId(x.id)?.secondHalfPrice ? Math.floor(x.qty / 2) * Math.round(unit / 2) : 0;
  return { original, payable: unit * x.qty - halfPrice, halfPrice };
}

function basketPricing(list) {
  let payable = 0, original = 0, halfPrice = 0;
  for (const x of list) {
    const row = linePricing(x);
    payable += row.payable;
    original += row.original;
    halfPrice += row.halfPrice;
  }
  return { total: payable / 100, promo: (original - payable) / 100, halfPrice: halfPrice / 100 };
}

function orderAmount(o) { return o.orderAmount ?? o.total ?? 0; }
const KEPT_LEVELS = [
  [1000, '夜宵绝缘体'],
  [500, '夜宵观察员'],
  [250, '深夜守门员'],
  [100, '钱包守夜人'],
  [0, '嘴馋新手'],
];

function orderKcal(o) {
  return (o.items || []).reduce((sum, x) => sum + (x.kcal ?? byId(x.id)?.kcal ?? 0) * (x.qty ?? 1), 0);
}

function ledgerStats() {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const dates = new Set();
  let kept = 0, month = 0, kcal = 0, count = 0, latest;
  for (const o of state.orders) {
    if (!o.done) continue;
    kept += orderAmount(o);
    kcal += orderKcal(o);
    count++;
    latest ??= o;
    const date = new Date(o.time);
    if (!Number.isNaN(date.getTime())) dates.add(date.toDateString());
    if (date >= monthStart && date < nextMonth) month += orderAmount(o);
  }
  kept = Math.round(kept * 100) / 100;
  const title = KEPT_LEVELS.find(([min]) => kept >= min)[1];
  return { kept, month, kcal, count, days: dates.size, title, latest };
}

function ledgerMetrics({ kcal, days, title }) {
  return [['累计少吃', `约 ${kcal} kcal`], ['坚持天数', `${days} 天`], ['称号', title]];
}

function orderMetrics(amount) {
  return [['模拟订单', money(amount)], ['实际支付', '¥0'], ['留下', money(amount)]];
}

function metricCells(metrics) {
  return metrics.map(([label, value]) => `<div><span>${label}</span><b>${value}</b></div>`).join('');
}

function ledgerDetails(ledger) {
  return `<div class="tri-mini">${metricCells(ledgerMetrics(ledger))}</div>`;
}

function orderItemSummary(o) {
  const items = o.items || [];
  const dish = items[0];
  const qty = dish?.qty > 1 ? ` ×${dish.qty}` : '';
  return itemName(dish, '夜宵') + qty + (items.length > 1 ? ` 等 ${items.length} 种` : '');
}

function showToast(text) {
  const host = $('#toast-host');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  host.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

const STAGE_CUTS = [0, 0.18, 0.4, 0.72, 1];
const MOOD_CTA = {
  passed: '那就到这里',
  still: '那就是真的想要',
  unsure: '先放一会儿',
};
const PAPER = '#f3f1ec';
const NIGHT = '#0a0908';
const SHARE_FOOTER = '小红书搜「没点」';
const JOG_KCAL_PER_MIN = 10;

async function shareDishImage(dish) {
  if (!dish || !byId(dish.id)) return null;
  const src = img(dish.id);
  try {
    if (!navigator.onLine && !(await window.caches?.match(src))) return null;
    const photo = new Image();
    photo.src = src;
    await photo.decode();
    return photo;
  } catch (_) {
    return null;
  }
}

async function makeShareCard(o, ledger, fromArchive = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1440;
  const ctx = canvas.getContext('2d');
  const theme = getComputedStyle(document.body);
  const token = name => theme.getPropertyValue(name).trim();
  const bg = token(fromArchive ? '--bg' : '--paper');
  const ink = token(fromArchive ? '--ink' : '--paper-ink');
  const muted = token(fromArchive ? '--muted' : '--paper-muted');
  const line = token(fromArchive ? '--line' : '--paper-rule');
  const text = (value, x, y, size, color = ink, weight = 600, width = 936) => {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px ${theme.fontFamily}`;
    ctx.fillText(value, x, y, width);
  };
  const fill = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const dish = o.items?.[0];
  const photo = await shareDishImage(dish);
  const kcal = orderKcal(o);
  const jog = kcal ? Math.max(1, Math.round(kcal / JOG_KCAL_PER_MIN)) : 0;
  const metrics = (entries, y) => entries.forEach(([label, value], i) => {
    const x = 72 + 312 * i;
    text(label, x, y, 26, muted, 600, 294);
    text(value, x, y + 44, 37, ink, 800, 294);
  });

  fill(0, 0, 1080, 1440, bg);
  if (fromArchive) {
    text('没', 72, 86, 44, ink, 800);
    text('点', 116, 86, 44, token('--accent'), 800);
  } else {
    text('没', 72, 86, 39, ink, 700);
    text('点', 119, 86, 39, ink, 700);
  }
  text(fromArchive ? '省钱账本' : '没点战报', 72, 171, 70, ink, 800);
  text(fromArchive ? '最近一笔已完成订单' : '本单', 72, 211, 26, muted);
  const photoY = 226, photoW = 936, photoH = 520;
  const radius = parseFloat(token('--r12')) * 3;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(72 + radius, photoY);
  ctx.arcTo(72 + photoW, photoY, 72 + photoW, photoY + photoH, radius);
  ctx.arcTo(72 + photoW, photoY + photoH, 72, photoY + photoH, radius);
  ctx.arcTo(72, photoY + photoH, 72, photoY, radius);
  ctx.arcTo(72, photoY, 72 + photoW, photoY, radius);
  ctx.clip();
  fill(72, photoY, photoW, photoH, token('--bg'));
  if (photo) {
    const [fx, fy] = (byId(dish.id)?.focal || '50% 50%').split(' ').map(v => parseFloat(v) / 100);
    const scale = Math.max(photoW / photo.naturalWidth, photoH / photo.naturalHeight);
    const w = photoW / scale, h = photoH / scale;
    ctx.drawImage(photo, (photo.naturalWidth - w) * fx, (photo.naturalHeight - h) * fy,
      w, h, 72, photoY, photoW, photoH);
  } else {
    text('门口什么也没有。', 120, 505, 58, token('--paper'));
  }
  ctx.restore();
  text(orderItemSummary(o), 72, 811, 41, ink, 700);
  metrics(orderMetrics(orderAmount(o)), 865);
  text(`本单少吃约 ${kcal} kcal · 约合慢跑 ${jog} 分钟`, 72, 957, 28, muted);
  fill(72, 989, 936, 2, line);
  text(`累计留下 ${money(ledger.kept)} · ${ledger.count} 笔`, 72, 1044, 40, ink, 800);
  text(`本月留下 ${money(ledger.month)}`, 72, 1089, 28, muted);
  metrics(ledgerMetrics(ledger), 1140);
  fill(72, 1217, 5, 50, token(fromArchive ? '--muted' : '--fact-rule'));
  text('冷知识 · ' + foodFactFor(o), 94, 1249, 23, ink, 600, 914);
  fill(72, 1300, 936, 2, line);
  text(SHARE_FOOTER, 72, 1358, 32, ink, 700);
  text('热量与运动换算仅为估算', 72, 1403, 24, muted);
  return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
}

function bindShareCard(button, order, fromArchive = false) {
  if (!button || !order) return;
  button.onclick = async () => {
    button.disabled = true;
    try {
      const png = await makeShareCard(order, ledgerStats(), fromArchive);
      if (!png) throw new Error('PNG unavailable');
      if (button.isConnected) showShareCard(png, button);
    } catch (_) {
      showToast('战报没生成。再试一次。');
    } finally {
      button.disabled = false;
    }
  };
}

function showShareCard(png, trigger) {
  const filename = '没点战报.png';
  const url = URL.createObjectURL(png);
  const file = new File([png], filename, { type: 'image/png' });
  const data = { files: [file] };
  const nativeDialog = typeof window.HTMLDialogElement?.prototype.showModal === 'function';
  const dialog = document.createElement(nativeDialog ? 'dialog' : 'div');
  dialog.className = 'share-card';
  dialog.setAttribute('aria-labelledby', 'shareCardTitle');
  dialog.innerHTML = `<header>
    <h2 id="shareCardTitle">没点战报</h2>
    <button type="button" class="share-close">关闭</button>
  </header>
  <img alt="没点战报图片" src="${url}">
  <p role="status">长按图片保存。</p>
  <div class="share-actions">
    <button type="button" class="share-native" hidden>分享图片</button>
    <a href="${url}" download="${filename}">下载图片</a>
  </div>`;
  const closeButton = dialog.querySelector('.share-close');
  const overlay = nativeDialog ? null : document.createElement('div');
  const dismiss = () => {
    (overlay || dialog).remove();
    URL.revokeObjectURL(url);
    trigger.focus();
  };
  closeButton.onclick = nativeDialog ? () => dialog.close() : dismiss;
  const share = dialog.querySelector('.share-native');
  if (navigator.share && navigator.canShare?.(data)) {
    share.hidden = false;
    share.onclick = async () => {
      try {
        await navigator.share(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          dialog.querySelector('[role="status"]').textContent = '没能分享。也可以下载图片。';
        }
      }
    };
  }
  if (nativeDialog) {
    dialog.addEventListener('close', dismiss);
    document.body.append(dialog);
    dialog.showModal();
    return;
  }
  overlay.className = 'overlay share-overlay';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  const last = dialog.querySelector('a[download]');
  dialog.addEventListener('keydown', e => {
    if (e.key === 'Escape') dismiss();
    else if (e.key === 'Tab') {
      const edge = e.shiftKey ? closeButton : last;
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? last : closeButton).focus();
    }
  });
  overlay.append(dialog);
  document.body.append(overlay);
  closeButton.focus();
}
const DAY_MS = 24 * 60 * 60 * 1000;
const CAT_LABEL = {
  spicy: '麻辣', grill: '烧烤', fried: '炸物', seafood: '海鲜', noodles: '面食',
  western: '西式', rice: '米饭', dimsum: '点心', snack: '小吃', drink: '饮料', sweet: '甜品',
  barbecue: '烤肉', frog: '牛蛙', regional: '地方菜', shengjian: '生煎', luwei: '卤味',
};

const FOOD_FACTS = {
  spicy: ['辣椒素会激活感知热的受体，所以辣起来像在发烫。', '花椒的麻不是辣，它会让触觉神经发出类似振动的信号。', '辣椒素难溶于水，喝清水不容易带走口中的辣味来源。'],
  grill: ['烤串表面变褐时，氨基酸和糖的反应会产生许多香气。', '食物表面水分蒸发后，温度更容易升高，烤色也更容易出现。', '木炭上落下的油脂会冒烟，部分烟中物质会附在食物上。'],
  fried: ['下锅后冒出的小泡，大多来自食物里的水变成蒸汽。', '炸物放久会回软，内里的水分会慢慢移到酥壳上。', '裹粉炸出的酥壳常带小孔，水分蒸发时就会留下孔隙。'],
  seafood: ['虾加热变红，是因为原先与蛋白质结合的虾青素显露了颜色。', '花甲受热时，闭壳肌不再拉紧，两片壳便容易张开。', '鱿鱼受热时，肌肉蛋白会收缩，切开的表面也容易卷起。'],
  noodles: ['小麦面团里的面筋像一张网，让面条可以拉长而不断。', '米线主要靠米淀粉形成结构，不靠小麦面筋撑起。', '煮面水变浑，是因为有一部分淀粉从面条表面跑进了水里。'],
  western: ['咬开酥皮看到的层，多是水变成蒸汽后把面皮撑开的。', '奶酪能不能拉丝，和蛋白质网络、水分及酸度都有关系。', '面包烤出褐色外壳，并不全是糖焦化，也有美拉德反应。'],
  rice: ['米粒吸水加热后，淀粉颗粒膨胀，米饭才变得软糯。', '糯米的淀粉几乎都是支链淀粉，煮熟后特别黏。', '米饭冷却后，部分淀粉会重新排列，米粒因此变硬。'],
  dimsum: ['蒸笼里的蒸汽遇到较凉的点心会凝成水，同时传递热量。', '发面里的酵母会释放二氧化碳，蒸好的面点才有气孔。', '肠粉的米浆遇热会凝成薄皮，主要靠米淀粉吸水膨胀。'],
  snack: ['堵住鼻子时，还能尝到咸甜，却会少闻到很多食物香气。', '脆壳破裂时发出的声音，也会影响人对酥脆的判断。', '海苔的鲜味不只来自盐，它还含有天然的谷氨酸。'],
  drink: ['汽水开盖后压力降低，溶在里面的二氧化碳就更容易冒出来。', '茶里的咖啡因能暂时阻挡一部分传递困意的腺苷信号。', '奶茶里的珍珠有嚼劲，主要来自煮熟后形成凝胶的木薯淀粉。'],
  sweet: ['冰淇淋里的冰晶越小，通常越不容易吃出冰碴。', '酒酿发酵时，米里的淀粉先被分解成糖，酵母再利用其中一部分。', '鲜切苹果会变褐，是因为果肉里的酶接触了空气中的氧气。'],
  barbecue: ['肉还没烤到表面变褐，里面的肌肉蛋白就已经在受热变化。', '烤肉的油滴落到火上时，可能使火焰突然变大。', '薄肉片比厚肉块更快热透，因为热量到中心的路更短。'],
  frog: ['蛙腿肉受热会从半透明变得不透明，和肌肉蛋白变性有关。', '蛙腿关节周围有胶原蛋白，湿热炖煮时部分会变成明胶。', '蛙腿切成小块后更快热透，因为每块肉的中心离表面更近。'],
  regional: ['酸菜的酸味主要来自乳酸菌发酵时产生的乳酸。', '皮蛋制作时，碱使蛋白质发生变化，形成有弹性的凝胶。', '芝麻磨成酱时，细胞被磨破，原本藏在里面的油就释放出来。'],
  shengjian: ['锅里加水后盖上锅盖，蒸汽帮忙把生煎的上半部蒸熟。', '煎底变脆，靠的是锅底接触传热和水分散失。', '生煎里的皮冻遇热会融化，变成咬开时流出来的汤。'],
  luwei: ['卤汁冷却后能凝住，有时是肉里的胶原变成了明胶。', '八角闻起来偏甜，是香气带来的感觉，不等于加了糖。', '盐和部分水溶性调味成分能从卤汁慢慢扩散进食材。'],
};
const GENERAL_FOOD_FACTS = [
  '饥饿感会随作息和进餐习惯变化，并不只取决于胃里有没有食物。',
  '食物离开胃的速度并不固定，会受食物的形态和成分影响。',
  '想吃东西不一定是胃空了，气味和熟悉的场景也会勾起食欲。',
];

function orderFoodFacts(o) {
  const dish = o.items?.[0];
  const cat = byId(dish?.id)?.cat || dish?.cat;
  return Object.prototype.hasOwnProperty.call(FOOD_FACTS, cat) ? FOOD_FACTS[cat] : GENERAL_FOOD_FACTS;
}

function foodFactFor(o) {
  const facts = orderFoodFacts(o);
  return facts.includes(o.foodFact) ? o.foodFact : facts[0];
}

function orderEtaMinutes(list, total, fastDelivery) {
  if (fastDelivery) return 1;
  const base = Math.max(...list.map(x => +x.minutes || 20));
  const jitter = Math.round(Math.random() * 4 - 2);
  const bump = total >= 100 ? 10 : total >= 60 ? 4 : 0;
  return Math.max(8, base + jitter + bump);
}

async function ensureNotifyPermission() {
  if (!('Notification' in window)) return false;
  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') return false;
  try {
    return (await Notification.requestPermission()) === 'granted';
  } catch (_) {
    return false;
  }
}

function fireDeliveredNotice(o) {
  if (!o || o.notified || o.revealed) return;
  o.notified = true;
  save();
  if (document.visibilityState === 'visible') return;
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const payload = { type: 'notify-delivered', orderId: o.id };
  navigator.serviceWorker?.ready.then(reg => {
    if (reg.active) reg.active.postMessage(payload);
    else if (reg.showNotification) {
      return reg.showNotification('美点', {
        body: '您的订单已送达',
        icon: './icons/icon-192.png',
        tag: 'meidian-delivered-' + o.id,
        data: { url: './' },
      });
    }
  }).catch(() => {
    try { new Notification('美点', { body: '您的订单已送达', icon: './icons/icon-192.png' }); } catch (_) { /* ignore */ }
  });
}

function scheduleDeliveredNotice(o) {
  if (!o || o.notified || o.revealed) return;
  clearTimeout(o._notifyT);
  const wait = Math.max(0, orderDueAt(o) - Date.now());
  o._notifyT = setTimeout(() => {
    reconcileOrders();
    const row = state.orders.find(x => x.id === o.id) || o;
    if (row.done && !row.notified) fireDeliveredNotice(row);
  }, wait);
}

function orderEtaMs(o) {
  return o.etaMs || (o.eta || 0) * 60 * 1000;
}
function orderEtaOrig(o) {
  return o.etaMsOrig || o.etaMs || (o.eta || 0) * 60 * 1000;
}
function maybeApplyDelay(o) {
  if (!o || o.done || o.delayTried || o.fastDelivery) return false;
  const orig = orderEtaOrig(o);
  const elapsed = Date.now() - (o.startedAt || 0);
  if (elapsed <= orig * 0.2) return false;
  o.delayTried = true;
  if (elapsed >= orig) {
    save();
    return false;
  }
  if (Math.random() < 0.4) {
    o.delayEvent = true;
    o.etaMs = orig + (60 + Math.random() * 90) * 1000;
    syncListedOrder(o);
    save();
    scheduleDeliveredNotice(o);
    return true;
  }
  save();
  return false;
}
function orderProgress(o) {
  if (!o || o.done) return 1;
  maybeApplyDelay(o);
  const elapsed = Date.now() - (o.startedAt || 0);
  return Math.min(1, elapsed / Math.max(1, orderEtaMs(o)));
}
function stageFromProgress(p) {
  if (p >= STAGE_CUTS[4]) return 4;
  if (p >= STAGE_CUTS[3]) return 3;
  if (p >= STAGE_CUTS[2]) return 2;
  if (p >= STAGE_CUTS[1]) return 1;
  return 0;
}
function etaLeft(o) {
  if (!o || o.done) return 0;
  maybeApplyDelay(o);
  return Math.max(0, orderEtaMs(o) - (Date.now() - (o.startedAt || 0)));
}
function syncListedOrder(o) {
  if (!o) return;
  const row = state.orders.find(x => x.id === o.id);
  if (row && row !== o) Object.assign(row, o);
}
function orderDueAt(o) {
  const start = o.startedAt || Date.parse(o.time) || 0;
  return start + orderEtaMs(o);
}
function reconcileOrders() {
  let changed = false;
  for (const o of state.orders) {
    if (!o || o.done) continue;
    maybeApplyDelay(o);
    if (Date.now() >= orderDueAt(o)) {
      o.done = true;
      o.status = 4;
      changed = true;
    }
  }
  if (state.activeOrder) {
    const o = state.activeOrder;
    if (!o.done) {
      maybeApplyDelay(o);
      if (Date.now() >= orderDueAt(o)) {
        o.done = true;
        o.status = 4;
        changed = true;
      }
    }
    syncListedOrder(o);
  }
  if (changed) save();
}
function pendingRevealOrder() {
  reconcileOrders();
  return state.orders
    .filter(o => o.done && !o.revealed)
    .sort((a, b) => (a.startedAt || Date.parse(a.time) || 0) - (b.startedAt || Date.parse(b.time) || 0))[0] || null;
}
function liveOrder() {
  return state.orders.find(x => x && !x.done && !x.revealed) || null;
}
function rememberWanted(o, lasting = false) {
  const prev = state.wanted.find(w => w.orderId === o.id);
  const entry = {
    orderId: o.id,
    items: (o.items || []).map(x => ({ id: x.id, name: itemName(x), cat: x.cat, price: x.price })),
    amount: orderAmount(o),
    at: prev?.at || new Date().toISOString(),
    lasting: lasting || !!prev?.lasting,
  };
  state.wanted = state.wanted.filter(w => w.orderId !== o.id);
  state.wanted.unshift(entry);
  o.stillWanted = true;
}

function pendingFollowUp() {
  const now = Date.now();
  return state.orders
    .filter(o => o.revealed && o.followUpAt && !o.followUpDone && o.followUpAt <= now)
    .sort((a, b) => a.followUpAt - b.followUpAt)[0] || null;
}

function hourBand(h) {
  if (h < 2) return '凌晨 0–2 点';
  if (h < 5) return '凌晨 2–5 点';
  if (h < 11) return '上午';
  if (h < 17) return '下午';
  if (h < 21) return '晚上';
  return '夜里 21–24 点';
}

function archiveSentences({ kept, count }) {
  const lines = [];
  const moods = state.moods || [];
  const buckets = {};
  for (const o of state.orders) {
    if (!o.done) continue;
    const hour = new Date(o.time).getHours();
    if (Number.isNaN(hour)) continue;
    const band = hourBand(hour);
    buckets[band] = (buckets[band] || 0) + 1;
  }
  const peak = Object.entries(buckets).sort((a, b) => b[1] - a[1])[0];
  if (peak) lines.push(`你最常在${peak[0]}开这些单。`);
  const withMins = moods.filter(m => m.minutes != null);
  if (withMins.length >= 2) {
    const passed = withMins.filter(m => m.mood === 'passed').length;
    const avg = Math.round(withMins.reduce((s, m) => s + m.minutes, 0) / withMins.length);
    lines.push(`下单大约 ${avg} 分钟后，${withMins.length} 次里有 ${passed} 次好像过去了。`);
  }
  const stayEntries = Object.entries(state.stay || {}).sort((a, b) => b[1] - a[1]);
  if (stayEntries.length && stayEntries[0][1] > 3000) {
    const cat = CAT_LABEL[stayEntries[0][0]] || stayEntries[0][0];
    lines.push(`你在「${cat}」上停得最久。`);
  }
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const lasting = (state.wanted || []).filter(w => w.lasting && new Date(w.at) >= monthStart);
  if (lasting.length) lines.push(`这个月，有 ${lasting.length} 件过了一夜还想要。`);
  if (count) lines.push(`留下 ${money(kept)} · ${count} 笔。`);
  if (!lines.length) lines.push('还没有足够的记录。过几单再看。');
  return lines;
}

function cartDays(x) {
  if (!x.addedAt) return 0;
  return Math.floor((Date.now() - x.addedAt) / DAY_MS);
}

function revealShow(el, extra) {
  if (!el) return;
  el.classList.add('on');
  if (extra) extra.split(' ').forEach(c => el.classList.add(c));
  el.removeAttribute('aria-hidden');
}
function syncActiveOrder() {
  reconcileOrders();
  return state.activeOrder;
}
function setBrandChrome() {
  document.title = state.hasRevealed ? '没点' : '美点';
}
function setRevealChrome(paper) {
  const theme = document.querySelector('meta[name="theme-color"]');
  const bar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
  document.body.classList.toggle('reveal-paper', !!paper);
  document.documentElement.style.background = paper ? PAPER : '';
  theme?.setAttribute('content', paper ? PAPER : NIGHT);
  bar?.setAttribute('content', paper ? 'default' : 'black-translucent');
}

function islandHTML() {
  const o = state.activeOrder;
  if (!o || o.revealed) return '';
  const done = o.done || orderProgress(o) >= 1;
  const mins = Math.max(1, Math.ceil(etaLeft(o) / 60000));
  return `<button class="island ${done ? 'done' : ''}" id="islandBtn" type="button">
    <img src="${o.driver.avatar}" alt="${o.driver.name}">
    <span>${done ? '已送达' : `${o.driver.name}还有 <b class="eta" id="islandEta">${mins}</b> 分钟`}</span>
  </button>`;
}

function topbar() {
  const brand = state.hasRevealed ? '没<em>点</em>' : '美<em>点</em>';
  const island = state.page === 'feed' ? islandHTML() : '';
  return `<div class="topbar">
    <div class="topbar-main">
      <div class="brand">${brand}</div>
      <div class="tabs">
        <button data-page="feed" class="${state.page === 'feed' ? 'on' : ''}">推荐</button>
        <button data-page="orders" class="${state.page === 'orders' ? 'on' : ''}">订单</button>
        ${state.hasRevealed ? `<button data-page="archive" class="${state.page === 'archive' ? 'on' : ''}">档案</button>` : ''}
      </div>
    </div>
    ${island ? `<div class="tracking-row">${island}</div>` : ''}
    ${state.page === 'feed' ? categoryChips() : ''}
  </div>`;
}

function categoryChips() {
  const options = [['', '全部'], ...Object.entries(CAT_LABEL)];
  return `<nav class="category-chips" aria-label="菜品分类">${options.map(([cat, label]) =>
    `<button type="button" data-category="${cat}" aria-pressed="${state.category === cat}">${label}</button>`
  ).join('')}</nav>`;
}

function itemMeta(item) {
  return `★ ${item.rating} · 月售 ${item.monthly} · ${item.minutes}分钟 · ${item.dist} · 配送¥0`;
}

function slideHTML(item, idx) {
  return `<section class="slide" data-id="${item.id}" data-idx="${idx}">
    <div class="pic-ph"></div>
    <img class="bg" src="${item.img}" alt="${item.name}" style="object-position:${item.focal || '50% 50%'}"
      loading="${Math.abs(idx - state.logical) <= 1 ? 'eager' : 'lazy'}" decoding="async"
      onload="this.classList.add('ready')" onerror="this.classList.add('err')">
    <div class="veil"></div>
    ${idx === 0 ? '<div class="hint-swipe" id="swipeHint">上滑看更多</div>' : ''}
    <div class="slide-body">
      <div class="shop"><span class="live"></span>${item.shop} · ${item.minutes}分钟</div>
      <h2 class="name">${item.name}</h2>
      <p class="desc">${item.desc}</p>
      <div class="cta" id="cta-${idx}">
        <div class="price-row">
          <span class="price-now"><small>¥</small>${item.price % 1 ? item.price.toFixed(1) : item.price}</span>
          ${item.orig > item.price ? `<span class="price-old">${money(item.orig)}</span>` : ''}
          ${item.promo && item.deal ? `<span class="deal">${item.deal}</span>` : ''}
        </div>
        <div class="meta-line">${itemMeta(item)}</div>
        <div class="cta-btns">
          <button class="btn-cart" data-cart="${item.id}">加入购物车</button>
          <button class="btn-buy" data-buy="${item.id}">立即购买</button>
        </div>
      </div>
    </div>
  </section>`;
}

function cartBarHTML() {
  if (!state.cart.length || state.page !== 'feed') return '';
  const last = state.cart[state.cart.length - 1];
  const n = cartCount();
  return `<div class="cartbar" id="cartbar">
    <img src="${last.img}" alt="${itemName(last)}">
    <div class="sum">${money(basketPricing(state.cart).total)}<small>${n} 件 · 去结算</small></div>
    <button type="button" id="openCart">去结算</button>
  </div>`;
}

function dwellMs() {
  if (reduce()) return 0;
  if (state.dwellCount === 0) return 1200;
  return Math.max(500, 1050 - state.dwellCount * 90);
}

function observeFeed() {
  const feed = $('#feed');
  if (!feed) return;
  state._feedIO?.disconnect();
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const slide = entry.target;
      const idx = slide.dataset.idx;
      const id = slide.dataset.id;
      if (!id) return;
      if (entry.isIntersecting && entry.intersectionRatio > 0.65) {
        if (state.shownCta.has(idx)) {
          $(`#cta-${idx}`)?.classList.add('show');
          return;
        }
        clearTimeout(state.dwellTimers[idx]);
        state.dwellTimers[idx] = setTimeout(() => {
          const cta = $(`#cta-${idx}`);
          if (cta) {
            cta.classList.add('show');
            state.shownCta.add(idx);
            state.dwellCount++;
            vibrate(8);
          }
          $('#swipeHint')?.classList.add('hide');
        }, dwellMs());
        const item = byId(id);
        if (state.stayCat && state.stayStart) {
          const dt = Date.now() - state.stayStart;
          state.stay[state.stayCat] = (state.stay[state.stayCat] || 0) + dt;
          save();
        }
        state.stayCat = item?.cat;
        state.stayStart = Date.now();
      } else {
        clearTimeout(state.dwellTimers[idx]);
      }
    });
  }, { root: feed, threshold: [0.65, 0.85] });

  $$('.slide').forEach(s => io.observe(s));
  state._feedIO = io;

  let t = 0;
  feed.onscroll = () => {
    clearTimeout(t);
    t = setTimeout(() => { if (feed.isConnected) onFeedSnap(); }, 80);
  };
}

function updateSlideLazy() {
  $$('.slide img.bg').forEach(imgEl => {
    const idx = +imgEl.closest('.slide')?.dataset.idx;
    if (Number.isFinite(idx) && Math.abs(idx - state.logical) <= 1) imgEl.loading = 'eager';
  });
}

function onFeedSnap() {
  const feed = $('#feed');
  if (!feed) return;
  const h = feed.clientHeight || 1;
  const vis = Math.round(feed.scrollTop / h);
  const start = Number(feed.firstElementChild?.dataset.idx ?? 0);
  const next = start + vis;
  if (next !== state.logical) {
    state.logical = Math.max(0, next);
    ensureAhead();
    if ((vis <= 1 || vis >= WINDOW - 2) && Math.max(0, next - HALF) !== start) paintFeedWindow();
    else updateSlideLazy();
  }
}

function feedWindow(start) {
  ensureAhead();
  return state.playlist.slice(start, start + WINDOW).map((id, i) => slideHTML(byId(id), start + i)).join('');
}

function paintFeedWindow() {
  const feed = $('#feed');
  const start = Math.max(0, state.logical - HALF);
  clearDwell();
  feed.onscroll = null;
  feed.innerHTML = feedWindow(start);
  feed.scrollTop = (state.logical - start) * feed.clientHeight;
  bindFeedBtns();
  observeFeed();
}

function bindFeedCategories() {
  const chips = $('.category-chips');
  chips.scrollLeft = state.categoryScroll;
  chips.onscroll = () => { state.categoryScroll = chips.scrollLeft; };
  $$('[data-category]').forEach(b => b.onclick = () => {
    const category = b.dataset.category;
    if (category === state.category) return;
    state.category = category;
    state.playlist = [];
    state.seenRound.clear();
    state.shownCta.clear();
    state.logical = 0;
    $$('[data-category]').forEach(chip => chip.setAttribute('aria-pressed', String(chip === b)));
    paintFeedWindow();
  });
}

function ordersPage() {
  const ledger = ledgerStats();
  const banner = state.hasRevealed ? `
    <div class="kept-banner">
      <div class="label">留下</div>
      <div class="num">${money(ledger.kept)}</div>
      <div class="tri-mini">
        <div><span>模拟订单</span><b>${money(ledger.kept)}</b></div>
        <div><span>实际支付</span><b>¥0</b></div>
        <div><span>完成</span><b>${ledger.count} 笔</b></div>
      </div>
      ${ledgerDetails(ledger)}
    </div>` : `<div class="orders-head">订单</div>`;
  return `${topbar()}<div class="page">
    ${banner}
    <div class="orders">${state.orders.length ? state.orders.map(o => {
      const amt = orderAmount(o);
      const status = o.done ? '已送达' : '配送中';
      return `<div class="order-card">
        <div class="topline">
          <b>${orderItemSummary(o)}</b>
          <b>${money(amt)}</b>
        </div>
        <div class="tiny" style="margin-top:7px">
          ${new Date(o.time).toLocaleString('zh-CN')} · ${status}
          ${state.hasRevealed ? ` · 模拟 ${money(amt)} · 实际支付 ¥0` : ''}
        </div>
        ${!o.done ? `<button class="track-order" data-track="${o.id}" type="button">查看配送</button>` : ''}
      </div>`;
    }).join('') : `<div class="empty"><b>暂无订单</b>上滑挑点好吃的吧</div>`}
    </div>
  </div>`;
}

function addToCart(id) {
  const x = byId(id);
  if (!x) return;
  const c = state.cart.find(i => i.id === id);
  if (c) c.qty++;
  else state.cart.push({ ...x, qty: 1, addedAt: Date.now() });
  save();
  vibrate(15);
  showToast(`已加入购物车 · ${x.name}`);
  refreshCartBar();
}

function bindSheet(overlay, close = () => overlay.remove()) {
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  const sheet = overlay.querySelector('.sheet');
  if (!sheet) return;
  const ac = new AbortController();
  const sig = { signal: ac.signal };
  let startY = 0, lastT = 0, dy = 0, dragging = false;
  const handle = sheet.querySelector('.handle') || sheet;
  const onDown = e => {
    dragging = true;
    startY = (e.touches ? e.touches[0].clientY : e.clientY);
    lastT = Date.now(); dy = 0;
    sheet.style.transition = 'none';
  };
  const onMove = e => {
    if (!dragging) return;
    const y = (e.touches ? e.touches[0].clientY : e.clientY);
    dy = Math.max(0, y - startY);
    lastT = Date.now();
    sheet.style.transform = `translateY(${dy}px)`;
  };
  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    const vel = dy / Math.max(1, Date.now() - lastT + 16);
    sheet.style.transition = 'transform .28s cubic-bezier(.2,.9,.2,1)';
    if (dy > 110 || vel > 0.55) {
      sheet.style.transform = 'translateY(110%)';
      setTimeout(() => { if (overlay.isConnected) close(); }, 260);
    } else {
      sheet.style.transform = 'translateY(0)';
    }
  };
  handle.addEventListener('touchstart', onDown, { passive: true, ...sig });
  handle.addEventListener('mousedown', onDown, sig);
  window.addEventListener('touchmove', onMove, { passive: true, ...sig });
  window.addEventListener('mousemove', onMove, sig);
  window.addEventListener('touchend', onUp, sig);
  window.addEventListener('mouseup', onUp, sig);
  const mo = new MutationObserver(() => {
    if (!document.body.contains(overlay)) { ac.abort(); mo.disconnect(); }
  });
  mo.observe(document.body, { childList: true, subtree: true });
}

function openCart() {
  if (!state.cart.length) { showToast('购物车还是空的'); return; }
  $('#toast-host').replaceChildren();
  $('#overlay')?.remove();
  const { total, promo } = basketPricing(state.cart);
  document.body.insertAdjacentHTML('beforeend', `
    <div class="overlay" id="overlay">
      <section class="sheet">
        <div class="handle"></div>
        <h3>购物车</h3>
        <div class="sub">共 ${cartCount()} 件${promo ? ` · 已优惠 ${money(promo)}` : ''}</div>
        ${state.cart.map(x => {
          const days = cartDays(x);
          const age = days >= 1
            ? `<div class="cart-age">
                <span>已放 ${days} 天 · 现在还想要吗？</span>
                <button type="button" data-keep="${x.id}">还要</button>
                <button type="button" data-drop="${x.id}">拿走</button>
              </div>`
            : '';
          return `<div class="cart-row">
            <img src="${x.img}" alt="${itemName(x)}" loading="lazy">
            <div class="meta"><b>${itemName(x)}</b><span>${money(x.price)}${linePricing(x).halfPrice ? ' · 第二杯半价' : ''}</span>${age}</div>
            <div class="cart-qty">
              <button type="button" data-dec="${x.id}">−</button>
              <b>${x.qty}</b>
              <button type="button" data-inc="${x.id}">＋</button>
            </div>
          </div>`;
        }).join('')}
        <div class="lineitem" style="border:0;margin-top:6px"><b>合计</b><b style="color:var(--accent);font-size:18px">${money(total)}</b></div>
        <button class="primary" id="cartCheckout">去结算 · ${money(total)}</button>
        <button class="ghost" id="clearCart">清空购物车</button>
        <button class="ghost" id="close">继续逛逛</button>
      </section>
    </div>`);
  bindSheet($('#overlay'));
  $$('[data-inc]').forEach(b => b.onclick = () => {
    const c = state.cart.find(i => i.id === b.dataset.inc);
    if (c) { c.qty++; save(); openCart(); refreshCartBar(); }
  });
  $$('[data-dec]').forEach(b => b.onclick = () => {
    const c = state.cart.find(i => i.id === b.dataset.dec);
    if (!c) return;
    c.qty--;
    if (c.qty <= 0) state.cart = state.cart.filter(i => i.id !== c.id);
    save();
    if (!state.cart.length) { $('#overlay')?.remove(); refreshCartBar(); return; }
    openCart(); refreshCartBar();
  });
  $('#close').onclick = () => $('#overlay').remove();
  $('#clearCart').onclick = () => {
    state.cart = []; save(); $('#overlay').remove(); refreshCartBar();
  };
  $('#cartCheckout').onclick = () => { $('#overlay').remove(); openCheckout(); };
  $$('[data-keep]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const c = state.cart.find(i => i.id === b.dataset.keep);
    if (c) c.addedAt = Date.now();
    save();
    openCart();
  });
  $$('[data-drop]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    state.cart = state.cart.filter(i => i.id !== b.dataset.drop);
    save();
    if (!state.cart.length) { $('#overlay')?.remove(); refreshCartBar(); return; }
    openCart();
    refreshCartBar();
  });
}

function openCheckout(presetId) {
  let list = [...state.cart];
  if (presetId) {
    const x = byId(presetId);
    if (x) list = [{ ...x, qty: 1 }];
  }
  if (!list.length) return;
  const { total, promo, halfPrice } = basketPricing(list);
  document.body.insertAdjacentHTML('beforeend', `
    <div class="overlay" id="overlay">
      <section class="sheet">
        <div class="handle"></div>
        <h3>确认订单</h3>
        <div class="sub">请核对商品与配送信息</div>
        <div class="address"><b>送到 · 家门口</b><span class="tiny">备注：放门口，勿敲门</span></div>
        ${list.map(x => `<div class="lineitem"><span>${itemName(x)} × ${x.qty}</span><b>${money(linePricing(x).original / 100)}</b></div>`).join('')}
        <fieldset class="delivery-choice">
          <legend>配送方式</legend>
          <label><input type="radio" name="deliverySpeed" value="normal" checked>标准配送</label>
          <label><input type="radio" name="deliverySpeed" value="fast">极速达 · 约 1 分钟</label>
        </fieldset>
        <div class="lineitem"><span>配送费</span><span style="color:var(--good)">已减免</span></div>
        ${promo > halfPrice ? `<div class="lineitem"><span>优惠</span><span style="color:var(--accent)">−${money(promo - halfPrice)}</span></div>` : ''}
        ${halfPrice ? `<div class="lineitem"><span>第二杯半价</span><span style="color:var(--accent)">−${money(halfPrice)}</span></div>` : ''}
        <div class="lineitem"><b>实付</b><b style="color:var(--accent);font-size:18px">${money(total)}</b></div>
        <button class="primary" id="pay">确认支付 · ${money(total)}</button>
        <button class="ghost" id="close">取消</button>
      </section>
    </div>`);
  const overlay = $('#overlay');
  const close = () => {
    overlay.remove();
    if (!presetId) openCart();
  };
  bindSheet(overlay, close);
  $('#close').onclick = close;
  $('#pay').onclick = () => {
    const fastDelivery = overlay.querySelector('[name="deliverySpeed"]:checked').value === 'fast';
    overlay.remove();
    showPaySuccess(list, total, promo, !presetId, fastDelivery);
  };
}

function showPaySuccess(list, total, promo, clearCart, fastDelivery) {
  document.body.insertAdjacentHTML('beforeend', `
    <div class="overlay" id="overlay">
      <section class="sheet">
        <div class="pay-success">
          <div class="ok">✓</div>
          <h3>支付成功</h3>
          <p>实付 ${money(total)}${promo ? ` · 优惠 ${money(promo)}` : ''}</p>
          <p class="tiny">商家已接单，正在准备中</p>
        </div>
        <button class="primary" id="track">查看配送</button>
        <button class="ghost" id="keepBrowse">继续逛逛</button>
      </section>
    </div>`);
  vibrate(24);
  const etaMin = orderEtaMinutes(list, total, fastDelivery);
  const order = {
    id: Date.now(),
    time: new Date().toISOString(),
    items: list.map(x => ({
      id: x.id, name: itemName(x), price: x.price, qty: x.qty, orig: x.orig, cat: byId(x.id)?.cat ?? x.cat,
      kcal: byId(x.id)?.kcal,
      minutes: x.minutes || byId(x.id)?.minutes,
    })),
    orderAmount: total,
    promoSaved: promo,
    actualPaid: 0,
    kept: total,
    total,
    saved: promo,
    driver: pick(DRIVERS),
    fastDelivery,
    eta: etaMin,
    etaMs: etaMin * 60 * 1000,
    etaMsOrig: etaMin * 60 * 1000,
    startedAt: Date.now(),
    done: false,
    revealed: false,
    status: -1,
    delayEvent: false,
    delayTried: false,
    notified: false,
  };
  if (state.hasRevealed) ensureNotifyPermission();
  const goTrack = () => {
    if (clearCart) state.cart = [];
    state.orders.unshift(order);
    state.activeOrder = order;
    save();
    scheduleDeliveredNotice(order);
    $('#overlay').remove();
    renderOrder(order);
  };
  $('#track').onclick = goTrack;
  $('#keepBrowse').onclick = () => {
    if (clearCart) state.cart = [];
    state.orders.unshift(order);
    state.activeOrder = order;
    save();
    scheduleDeliveredNotice(order);
    $('#overlay').remove();
    state.page = 'feed';
    render();
  };
}

function mapSVG() {
  return `<svg viewBox="0 0 520 360" aria-hidden="true">
    <rect width="520" height="360" fill="#121614"/>
    <g fill="#1a221c">
      <rect x="24" y="20" width="88" height="70" rx="4"/>
      <rect x="128" y="16" width="110" height="86" rx="4"/>
      <rect x="260" y="24" width="96" height="64" rx="4"/>
      <rect x="372" y="18" width="120" height="92" rx="4"/>
      <rect x="18" y="130" width="100" height="80" rx="4"/>
      <rect x="150" y="148" width="78" height="58" rx="4"/>
      <rect x="250" y="132" width="120" height="72" rx="4"/>
      <rect x="390" y="140" width="108" height="88" rx="4"/>
      <rect x="30" y="248" width="92" height="86" rx="4"/>
      <rect x="140" y="256" width="130" height="78" rx="4"/>
      <rect x="290" y="250" width="86" height="84" rx="4"/>
      <rect x="400" y="262" width="96" height="70" rx="4"/>
    </g>
    <g stroke="#2c3830" stroke-width="14" fill="none">
      <path d="M0 110 H520"/>
      <path d="M0 230 H520"/>
      <path d="M118 0 V360"/>
      <path d="M246 0 V360"/>
      <path d="M378 0 V360"/>
      <path d="M0 300 H200"/>
      <path d="M70 0 V360"/>
    </g>
    <g fill="#6f7c72" font-size="9" font-family="sans-serif">
      <text x="132" y="106">夜航路</text>
      <text x="260" y="226">山城街</text>
      <text x="20" y="124">廿四巷</text>
      <text x="390" y="124">江边路</text>
      <text x="152" y="294">门口里</text>
    </g>
    <path id="route" d="M 86 78 C 140 96, 168 150, 220 168 S 300 188, 348 210 S 400 250, 428 292"
      fill="none" stroke="#FF5538" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>
    <g id="storePin" transform="translate(86,78)">
      <circle r="10" fill="#1c1916" stroke="#FF5538" stroke-width="1.5"/>
      <text x="-6" y="4" fill="#fff" font-size="9">店</text>
    </g>
    <g id="homePin" transform="translate(428,292)">
      <circle r="10" fill="#1c1916" stroke="#fff" stroke-width="1.2"/>
      <text x="-6" y="4" fill="#fff" font-size="9">家</text>
    </g>
    <g id="riderDot" class="rider-dot" transform="translate(86,78)">
      <circle r="7" fill="#FF5538"/>
      <circle r="12" fill="#FF5538" opacity=".22"/>
    </g>
  </svg>`;
}

function renderOrder(o) {
  clearDeliveryTimers();
  cancelAnimationFrame(state.mapRaf);
  state.page = 'delivery';
  state.activeOrder = o;
  syncActiveOrder();
  if ((o.done || orderProgress(o) >= 1) && !o.revealed) {
    startReveal(o);
    return;
  }
  $('#app').innerHTML = `${topbar()}<div class="page delivery-page">
    <div class="order-head">
      <h2 id="headTitle">${o.done ? '订单已送达' : o.fastDelivery ? '极速达' : '订单配送'}</h2>
      <div class="order-status">
        <p id="statusText" role="status">商家正在出餐</p>
        ${o.done ? '' : `<div class="eta-pill" id="etaBox">预计 <b id="etaMin">${Math.max(1, Math.ceil(etaLeft(o) / 60000))}</b> 分钟送达</div>`}
      </div>
    </div>
    <div class="driver-row">
      <img src="${o.driver.avatar}" alt="${o.driver.name}">
      <div class="driver-info">
        <b>${o.driver.name}</b>
        <span>${o.driver.plate}</span>
        <div class="bubble" id="chat" role="log" hidden></div>
        <details class="chat-history" id="chatHistory" hidden>
          <summary>之前的消息</summary>
          <div id="chatHistoryMessages"></div>
        </details>
      </div>
    </div>
    <div class="map" id="mapView"><div class="map-stage" id="mapStage">${mapSVG()}</div></div>
    <div class="timeline" id="timeline"></div>
  </div>`;
  bindTop();
  if (o.done) {
    paintSteps(o, 4);
    setMapProgress(1);
  } else {
    progress(o);
  }
}

function addChat(text) {
  const chat = $('#chat');
  if (!chat) return;
  if (!chat.hidden) {
    const msg = document.createElement('div');
    msg.className = 'bubble';
    msg.textContent = chat.textContent;
    $('#chatHistoryMessages').append(msg);
    $('#chatHistory').hidden = false;
  }
  chat.textContent = text;
  chat.hidden = false;
}

function paintSteps(o, idx) {
  const steps = ['商家已接单', '餐品制作中', '骑手已取餐', '距离你约 800 米', '已送达'];
  const tl = $('#timeline');
  if (tl) {
    tl.innerHTML = steps.map((s, i) =>
      `<div class="step ${i <= idx ? 'on' : ''}"><span class="dot"></span><span>${s}</span></div>`).join('');
  }
  const st = $('#statusText');
  if (st) st.textContent = steps[idx];
  o.status = idx;
  save();
}

function setMapProgress(p) {
  const path = $('#route');
  const rider = $('#riderDot');
  const stage = $('#mapStage');
  if (!path || !rider) return;
  const len = path.getTotalLength();
  const pt = path.getPointAtLength(Math.max(0, Math.min(1, p)) * len);
  rider.setAttribute('transform', `translate(${pt.x},${pt.y})`);
  if (stage && !reduce()) {
    const x = 160 - pt.x * 0.55;
    const y = 90 - pt.y * 0.4;
    stage.style.transform = `translate(${x}px, ${y}px)`;
  }
}

function replayChats(o, idx) {
  addChat(`我是${o.driver.name}，这单我送`);
  if (idx >= 1) addChat(o.driver.msgs[0]);
  if (idx >= 1 && o.delayEvent) addChat('商家说还要一会儿，出餐稍慢');
  if (idx >= 2 && o.delayEvent) addChat('商家出餐稍慢，我再等一下');
  if (idx >= 3) addChat(o.driver.msgs[1]);
  if (idx >= 4) addChat(o.driver.msgs[2]);
}

function stageChat(o, s) {
  if (s === 1) addChat(o.driver.msgs[0]);
  if (s === 2 && o.delayEvent) addChat('商家出餐稍慢，我再等一下');
  if (s === 3) addChat(o.driver.msgs[1]);
  if (s === 4) addChat(o.driver.msgs[2]);
}

function progress(o) {
  maybeApplyDelay(o);
  let pHold = orderProgress(o);
  let idx = stageFromProgress(pHold);
  let lastMap = 0;
  paintSteps(o, idx);
  replayChats(o, idx);
  setMapProgress(pHold);

  const loop = () => {
    if (state.page !== 'delivery' || !state.activeOrder || state.activeOrder.id !== o.id) return;
    const hadDelay = o.delayEvent;
    const pNow = orderProgress(o);
    if (o.delayEvent && !hadDelay) addChat('商家说还要一会儿，出餐稍慢');
    if (pNow >= pHold) pHold = pNow;
    const now = Date.now();
    if (now - lastMap >= 1000 || (o.delayEvent && !hadDelay)) {
      lastMap = now;
      setMapProgress(pHold);
    }
    const next = stageFromProgress(pHold);
    if (next > idx) {
      for (let s = idx + 1; s <= next; s++) {
        paintSteps(o, s);
        vibrate(12);
        stageChat(o, s);
      }
      idx = next;
    }
    const el = $('#etaMin');
    if (el && !o.done) {
      const mins = String(Math.max(1, Math.ceil(etaLeft(o) / 60000)));
      if (el.textContent !== mins) el.textContent = mins;
    }
    if (pNow >= 1) {
      markDelivered(o);
      return;
    }
    state.mapRaf = requestAnimationFrame(loop);
  };
  state.mapRaf = requestAnimationFrame(loop);
}

function markDelivered(o) {
  o.done = true;
  o.status = 4;
  syncListedOrder(o);
  save();
  if (document.visibilityState !== 'visible') fireDeliveredNotice(o);
  else { o.notified = true; save(); }
  if (state.page === 'delivery') startReveal(o);
}

function moodBlock(fact) {
  return `<div class="food-fact" id="rFact" aria-hidden="true">
    <b>冷知识</b><p>${fact}</p>
  </div>
  <div class="mood" id="rMood" aria-hidden="true">
    <label>现在还想吃吗？</label>
    <div class="mood-btns">
      <button type="button" data-mood="still">还是很想吃</button>
      <button type="button" data-mood="passed">好像过去了</button>
      <button type="button" data-mood="unsure">说不清</button>
    </div>
    <p class="mood-note" id="rNote"></p>
  </div>
  <div class="reveal-nav" id="rNav" aria-hidden="true">
    <div id="revealExit" hidden>
      <button class="primary" id="primaryCta" type="button"></button>
      <button class="ghost" id="keepBrowse" type="button">继续逛逛</button>
    </div>
    <button class="ghost" id="skipMood" type="button">跳过</button>
    <button class="ghost share-trigger" id="revealShare" type="button">生成战报</button>
  </div>`;
}

function showRevealChoices(o) {
  revealShow($('#rFact'));
  state.lastFoodFact = o.foodFact;
  syncListedOrder(o);
  save();
  revealShow($('#rMood'));
  revealShow($('#rNav'));
}

function bindRevealActions(o, amt) {
  bindShareCard($('#revealShare'), o);
  $$('[data-mood]').forEach(b => b.onclick = () => {
    $$('[data-mood]').forEach(x => x.classList.remove('sel'));
    b.classList.add('sel');
    const mins = Math.round((Date.now() - new Date(o.time).getTime()) / 60000);
    state.moods = state.moods.filter(m => m.orderId !== o.id);
    state.moods.push({
      orderId: o.id,
      mood: b.dataset.mood,
      cats: (o.items || []).map(x => x.cat),
      minutes: mins,
      amount: amt,
      at: new Date().toISOString(),
    });
    o.mood = b.dataset.mood;
    o.revealed = true;
    state.hasRevealed = true;
    if (o.mood === 'still') {
      rememberWanted(o);
    } else {
      delete o.stillWanted;
      state.wanted = state.wanted.filter(w => w.orderId !== o.id || w.lasting);
    }
    if (o.mood === 'passed') delete o.followUpAt;
    else o.followUpAt = Date.now() + DAY_MS;
    save();
    setBrandChrome();
    const note = $('#rNote');
    if (note) {
      if (b.dataset.mood === 'still') {
        note.textContent = '这次不算冲动了。';
        note.classList.add('on');
      } else {
        note.textContent = '';
        note.classList.remove('on');
      }
    }
    const cta = $('#primaryCta');
    if (cta) cta.textContent = MOOD_CTA[b.dataset.mood] || '那就到这里';
    $('#revealExit').hidden = false;
    $('#skipMood').hidden = true;
  });
  $('#primaryCta').onclick = () => {
    const mood = o.mood;
    save();
    finishReveal(o, mood === 'unsure' ? 'feed' : 'orders');
  };
  $('#keepBrowse').onclick = () => finishReveal(o, 'feed');
  $('#skipMood').onclick = () => finishReveal(o, 'feed');
}

function finishReveal(o, page) {
  o.revealed = true;
  state.hasRevealed = true;
  save();
  setBrandChrome();
  const next = pendingRevealOrder();
  if (next && next.id !== o.id) {
    state.activeOrder = next;
    startReveal(next);
    return;
  }
  const fu = pendingFollowUp();
  if (fu) {
    state.activeOrder = liveOrder() || o;
    save();
    startFollowUp(fu);
    return;
  }
  state.activeOrder = liveOrder() || o;
  save();
  setRevealChrome(false);
  state.page = page;
  render();
}

function startFollowUp(o) {
  if (!o) {
    setRevealChrome(false);
    state.page = 'feed';
    render();
    return;
  }
  clearDeliveryTimers();
  state.page = 'followup';
  state._followUp = o;
  setRevealChrome(true);
  const name = itemName(o.items?.[0], '那一单');
  $('#app').innerHTML = `<div class="reveal-screen paper" id="revealScreen">
    <p class="reveal-line on" id="r1">隔了一天。</p>
    <p class="reveal-line on" id="r2">${name}</p>
    <p class="reveal-line on" id="r3">现在还想吃吗？</p>
    <div class="mood on">
      <div class="mood-btns">
        <button type="button" data-fu="still">还是想吃</button>
        <button type="button" data-fu="passed">好像过去了</button>
      </div>
    </div>
    <button class="ghost" type="button" data-fu="skip">跳过</button>
  </div>`;
  $$('[data-fu]').forEach(b => b.onclick = () => {
    o.followUpDone = true;
    if (b.dataset.fu !== 'skip') o.followUpMood = b.dataset.fu;
    if (b.dataset.fu === 'still') rememberWanted(o, true);
    save();
    const next = pendingFollowUp();
    if (next) { startFollowUp(next); return; }
    state._followUp = null;
    setRevealChrome(false);
    state.activeOrder = liveOrder() || o;
    state.page = 'feed';
    render();
  });
}

function archivePage(ledger) {
  return `${topbar()}<div class="page">
    <div class="kept-banner archive-ledger">
      <div class="label">省钱账本</div>
      <div class="num">${money(ledger.kept)}</div>
      ${ledgerDetails(ledger)}
      ${ledger.latest ? '<button class="primary share-trigger" id="archiveShare" type="button">生成战报</button>' : ''}
    </div>
    <div class="archive">${archiveSentences(ledger).map(s => `<p>${s}</p>`).join('')}</div>
  </div>`;
}

function startReveal(o) {
  clearDeliveryTimers();
  cancelAnimationFrame(state.mapRaf);
  state.page = 'reveal';
  const amt = orderAmount(o);
  const facts = orderFoodFacts(o);
  if (!facts.includes(o.foodFact)) o.foodFact = pick(facts.filter(fact => fact !== state.lastFoodFact));
  const first = !state.hasRevealed;
  const slow = reduce();
  const t = (fn, ms) => schedule(fn, slow ? 0 : ms);

  if (first) {
    setRevealChrome(false);
    $('#app').innerHTML = `<div class="reveal-screen" id="revealScreen">
      <p class="reveal-line" id="r1" aria-hidden="true">已送达。</p>
      <p class="reveal-line" id="r2" aria-hidden="true">门口什么也没有。</p>
      <p class="reveal-line money" id="r3" aria-hidden="true">${money(amt)} 也没有离开你。</p>
      <div class="brand-flip" id="rBrand" aria-hidden="true"><span class="word word-a">美点</span><span class="word word-b" aria-hidden="true">没点</span></div>
      <div class="tri" id="rTri" aria-hidden="true">
        ${metricCells(orderMetrics(amt))}
      </div>
      ${moodBlock(o.foodFact)}
    </div>`;
    bindRevealActions(o, amt);
    const cutToPaper = () => {
      $('#r1')?.classList.remove('on', 'cut');
      $('#r1')?.classList.add('cut-away');
      $('#r1')?.setAttribute('aria-hidden', 'true');
      $('#revealScreen')?.classList.add('paper');
      setRevealChrome(true);
      revealShow($('#r2'), 'cut');
    };
    const lockBrand = () => {
      state.hasRevealed = true;
      save();
      setBrandChrome();
      $('#rBrand .word-a')?.setAttribute('aria-hidden', 'true');
      $('#rBrand .word-b')?.removeAttribute('aria-hidden');
    };
    if (slow) {
      cutToPaper();
      revealShow($('#r3'));
      revealShow($('#rBrand'), 'gone');
      revealShow($('#rTri'));
      showRevealChoices(o);
      lockBrand();
    } else {
      revealShow($('#r1'), 'cut');
      t(cutToPaper, 800);
      t(() => revealShow($('#r3')), 2600);
      t(() => revealShow($('#rBrand')), 3400);
      t(() => { $('#rBrand')?.classList.add('gone'); lockBrand(); }, 4200);
      t(() => revealShow($('#rTri')), 4800);
      t(() => showRevealChoices(o), 5200);
    }
    return;
  }

  setRevealChrome(true);
  $('#app').innerHTML = `<div class="reveal-screen paper" id="revealScreen">
    <p class="reveal-line" id="r1" aria-hidden="true">又一单，没有真的发生。</p>
    <p class="reveal-line" id="r2" aria-hidden="true">${money(amt)} 留下了。</p>
    <div class="tri" id="rTri" aria-hidden="true">${metricCells(orderMetrics(amt))}</div>
    ${moodBlock(o.foodFact)}
  </div>`;
  bindRevealActions(o, amt);
  if (slow) {
    revealShow($('#r1'));
    revealShow($('#r2'));
    revealShow($('#rTri'));
    showRevealChoices(o);
  } else {
    t(() => revealShow($('#r1')), 200);
    t(() => revealShow($('#r2')), 700);
    t(() => { revealShow($('#rTri')); showRevealChoices(o); }, 1300);
  }
}

function clearDeliveryTimers() {
  state.deliveryTimers.forEach(clearTimeout);
  state.deliveryTimers = [];
}
function schedule(fn, ms) {
  const t = setTimeout(fn, ms);
  state.deliveryTimers.push(t);
  return t;
}

function clearDwell() {
  Object.values(state.dwellTimers).forEach(clearTimeout);
  state.dwellTimers = {};
}

function refreshCartBar() {
  const hint = $('#installHint');
  if (hint) hint.hidden = state.cart.length > 0;
  const old = $('#cartbar');
  if (old) old.remove();
  if (state.page !== 'feed' || !state.cart.length) return;
  $('#app')?.insertAdjacentHTML('beforeend', cartBarHTML());
  $('#openCart') && ($('#openCart').onclick = openCart);
  $('#cartbar') && ($('#cartbar').onclick = e => {
    if (e.target.id === 'openCart') return;
    openCart();
  });
}

function bindFeedBtns() {
  $$('[data-cart]').forEach(b => {
    b.onclick = e => { e.stopPropagation(); addToCart(b.dataset.cart); };
  });
  $$('[data-buy]').forEach(b => {
    b.onclick = e => { e.stopPropagation(); openCheckout(b.dataset.buy); };
  });
}

function bindTop() {
  $$('[data-page]').forEach(b => {
    b.onclick = () => { state.page = b.dataset.page; render(); };
  });
  $('#islandBtn')?.addEventListener('click', () => {
    if (!state.activeOrder) return;
    syncActiveOrder();
    if (state.activeOrder.done && !state.activeOrder.revealed) startReveal(state.activeOrder);
    else { state.page = 'delivery'; render(); }
  });
}

function maybeInstallHint() {
  let visits = +localStorage.getItem('meidian-visits') || 0;
  if (!sessionStorage.getItem('meidian-visit-tick')) {
    visits++;
    localStorage.setItem('meidian-visits', String(visits));
    sessionStorage.setItem('meidian-visit-tick', '1');
  }
  if (visits < 3 || localStorage.getItem('meidian-install-dismiss')) return;
  if ($('#installHint')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="install-hint" id="installHint">
      <span>添加到主屏幕，半夜打开更快</span>
      <button type="button" id="dismissInstall">好</button>
    </div>`);
  $('#dismissInstall').onclick = () => {
    localStorage.setItem('meidian-install-dismiss', '1');
    $('#installHint')?.remove();
  };
}

function render() {
  clearDwell();
  clearDeliveryTimers();
  cancelAnimationFrame(state.mapRaf);
  if (state.page !== 'reveal' && state.page !== 'followup') setRevealChrome(false);
  const o = syncActiveOrder();
  const app = $('#app');
  if (state.page === 'orders') {
    app.innerHTML = ordersPage();
    bindTop();
    $$('[data-track]').forEach(b => b.onclick = () => {
      const order = state.orders.find(o => String(o.id) === b.dataset.track);
      if (order) renderOrder(order);
    });
    return;
  }
  if (state.page === 'archive') {
    const ledger = ledgerStats();
    app.innerHTML = archivePage(ledger);
    bindTop();
    bindShareCard($('#archiveShare'), ledger.latest, true);
    return;
  }
  if (state.page === 'followup') {
    startFollowUp(state._followUp || pendingFollowUp());
    return;
  }
  if (state.page === 'reveal' && o) {
    startReveal(o);
    return;
  }
  if (state.page === 'delivery' && o) {
    renderOrder(o);
    return;
  }
  state.page = 'feed';
  app.innerHTML = `${topbar()}<div class="feed" id="feed"></div>`;
  bindTop();
  bindFeedCategories();
  paintFeedWindow();
  maybeInstallHint();
  refreshCartBar();
  tickIsland();
}

function tickIsland() {
  const o = state.activeOrder;
  if (state.page !== 'feed' || !o || o.revealed) return;
  schedule(() => {
    if (state.page !== 'feed' || !state.activeOrder) return;
    syncActiveOrder();
    const cur = state.activeOrder;
    if (cur.done) {
      const island = $('#islandBtn span');
      if (island) {
        island.textContent = '已送达';
        $('#islandBtn')?.classList.add('done');
      }
      return;
    }
    const el = $('#islandEta');
    if (el) el.textContent = Math.max(1, Math.ceil(etaLeft(cur) / 60000));
    tickIsland();
  }, 15000);
}

if ('serviceWorker' in navigator) {
  let armed = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!armed) {
      armed = true;
      return;
    }
    if (sessionStorage.getItem('meidian-sw-reload')) return;
    sessionStorage.setItem('meidian-sw-reload', '1');
    location.reload();
  });

  const watch = async () => {
    sessionStorage.removeItem('meidian-sw-reload');
    try {
      const reg = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
      const poke = () => reg.update().catch(() => {});
      poke();
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') poke();
      });
      window.addEventListener('focus', poke);
    } catch (_) { /* ignore */ }
  };
  if (document.readyState === 'complete') watch();
  else window.addEventListener('load', watch);
}

reconcileOrders();
state.orders.filter(o => !o.revealed && !o.notified).forEach(o => {
  if (o.done) fireDeliveredNotice(o);
  else scheduleDeliveredNotice(o);
});
{
  const pending = pendingRevealOrder();
  if (pending) {
    state.activeOrder = pending;
    state.page = 'reveal';
  } else {
    const fu = pendingFollowUp();
    if (fu) {
      state._followUp = fu;
      state.page = 'followup';
    }
  }
}
document.addEventListener('visibilitychange', () => {
  if (state.stayCat && state.stayStart) {
    state.stay[state.stayCat] = (state.stay[state.stayCat] || 0) + (Date.now() - state.stayStart);
    state.stayStart = Date.now();
  }
  localStorage.setItem('meidian-stay', JSON.stringify(state.stay || {}));
});
setBrandChrome();
render();
