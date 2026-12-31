const restoreEarlyQuery=document.getElementById('promptSearch').value;
// Deck data contract: { id, category, suit, rank, title, prompt, author }.
// Replace these arrays with crawler/API data without changing the interaction layer.
const starterDeck=[
 {id:'A-001',category:'文生图',suit:'hearts',rank:'A',title:'把日常拍成一帧电影',prompt:'将「[日常场景]」重构为一帧具有叙事感的电影剧照。保留真实人物和空间关系，使用 35mm 胶片颗粒、暖金色逆光、深酒红阴影与细腻景深。构图有呼吸感，人物神情自然，画面像故事刚刚开始的瞬间。避免过度磨皮、塑料质感和无意义文字。',author:'林间造梦师'},
 {id:'A-002',category:'代码',suit:'spades',rank:'K',title:'资深工程师的代码审查',prompt:'请像一位友善但严谨的资深工程师审查以下代码。优先找出会造成错误、安全问题或维护困难的问题。每条发现请提供：严重级别、文件与行号、触发条件、影响和最小修复建议。不要臆测未提供的上下文；如果没有发现问题，请说明检查范围和盲区。\n\n代码：在此粘贴',author:'Byte 同学'},
 {id:'A-003',category:'文案',suit:'diamonds',rank:'Q',title:'三秒读懂的活动标题',prompt:'你是一位熟悉校园文化的创意编辑。根据我提供的活动信息，写出 8 个一眼能读懂、带有具体利益点的标题。每个标题不超过 18 个汉字，避免夸张承诺和空洞口号。分别标注标题的吸引点，并选出最适合海报的一条。\n\n活动信息：在此填写',author:'一颗橙子'},
 {id:'A-004',category:'学习',suit:'clubs',rank:'J',title:'用费曼法拆解陌生概念',prompt:'请带我用费曼学习法理解「[概念]」。先用 12 岁学生也能听懂的语言解释，并给一个日常类比；再指出类比不准确的地方；最后用 3 个递进问题检查我是否真正理解。一次只问一个问题，等我回答后再继续。',author:'慢慢学会'},
 {id:'A-005',category:'文生图',suit:'hearts',rank:'10',title:'有呼吸感的复古海报',prompt:'为「[主题]」设计一张复古剧院风格的活动海报。构图使用明确网格、大面积奶油白留白和深酒红主色，辅以细金线、雕版花纹与轻微纸张磨损。主视觉简洁有力，标题区域干净可读。避免乱码、过多装饰和现代塑料感。',author:'Momo 视觉簿'},
 {id:'A-006',category:'代码',suit:'spades',rank:'9',title:'把模糊想法变成可执行清单',prompt:'把以下需求整理成可执行的开发清单。先用一句话复述目标，再列出用户流程、输入输出、边界情况和验收标准。按依赖顺序拆分成不超过 7 个任务，每项描述预期结果。遇到会影响实现方向的关键歧义时，先提出最重要的问题。\n\n需求：在此粘贴',author:'build.with.care'},
 {id:'A-007',category:'视频',suit:'joker',rank:'8',title:'15 秒产品叙事分镜',prompt:'把「[产品/活动]」构思成一条 15 秒的竖屏短片。输出 4 个镜头的分镜表，每镜写清：时长、画面主体、景别与运镜、字幕、转场和声音提示。节奏遵循“钩子 → 冲突 → 解决 → 行动”，第 1 秒必须有明确视觉抓力；避免空镜堆砌、无意义快切和与主题无关的音乐。',author:'Frame 小组'},
 {id:'A-008',category:'文生图',suit:'hearts',rank:'K',title:'角色一致性三视图',prompt:'为「[角色设定]」生成标准角色设定图：同一角色并排呈现正面、四分之三侧面和背面。保持脸型、发型、服装结构、配色与标志性配饰完全一致，使用统一柔光、中性浅灰背景和全身构图。线条清晰，骨骼比例真实，不要改变左右方向或添加未指定的道具。',author:'角色研究社'},
 {id:'A-009',category:'代码',suit:'spades',rank:'Q',title:'像测试同学一样找漏洞',prompt:'把下面的功能当作即将上线的版本进行测试设计。分别覆盖正常路径、边界值、异常输入、并发/重复操作和权限场景。以表格输出：用例编号、前置条件、操作步骤、预期结果、实际结果。优先列出最可能造成数据损失或用户误解的风险，不要凭空假设未定义的产品规则。\n\n功能说明：在此粘贴',author:'QA 小队长'},
 {id:'A-010',category:'文案',suit:'diamonds',rank:'J',title:'把功能翻译成用户收益',prompt:'将以下功能描述改写成面向「[目标用户]」的利益表达。先输出一句 20 字内的核心卖点，再给 3 组对照文案：功能是什么 → 用户获得什么 → 具体证据。语气自然，不使用“赋能、颠覆、领先”等空泛词，也不承诺无法量化的结果。\n\n功能描述：在此粘贴',author:'一句准'},
 {id:'A-011',category:'学习',suit:'clubs',rank:'10',title:'把笔记变成主动回忆题',prompt:'根据我提供的笔记，设计 8 道由浅入深的主动回忆题：3 道概念辨认、3 道场景应用、2 道易混辨析。先只出题，不要显示答案；等我回答后，逐题指出遗漏、解释原因，并用一句话补充记忆锚点。最后生成一张 5 分钟复习清单。\n\n笔记：在此粘贴',author:'复盘研究所'},
 {id:'A-012',category:'视频',suit:'joker',rank:'7',title:'让静态海报自然动起来',prompt:'以我提供的海报为第一帧，设计一段 6 秒、适合社交平台循环播放的轻动效。只允许发生：纸张纤维缓慢浮动、细金线沿局部路径生长、牌面轻微前后景视差、少量尘埃在光束中漂移。整体动作克制、有重量感，关键文字始终保持可读；不要变形人物、扭曲文字或制造剧烈镜头运动。\n\n海报主题：在此填写',author:'Motion 社团'}
];
const STORAGE={contributions:'lyt-round-a-deck-deck-v1',favorites:'lyt-round-a-deck-favorites-v1'};
const suits={spades:{symbol:'♠',category:'代码',ink:'black'},hearts:{symbol:'♥',category:'文生图',ink:'red'},diamonds:{symbol:'♦',category:'文案',ink:'red'},clubs:{symbol:'♣',category:'学习',ink:'black'},joker:{symbol:'✦',category:'视频',ink:'red'}};
function readStorage(key,fallback){try{const value=JSON.parse(localStorage.getItem(key)||'null');return value??fallback}catch{return fallback}}
let contributions=readStorage(STORAGE.contributions,[]);if(!Array.isArray(contributions))contributions=[];
let sharedCards=[];let runtimeStatus={server:false,syncing:false,aiConfigured:false,aiModel:'',lastSync:null};
const storedFavorites=readStorage(STORAGE.favorites,[]);let favorites=new Set(Array.isArray(storedFavorites)?storedFavorites:[]);
const PROFILE_KEY='lyt-round-a-deck-member-demo-profile-v1';let memberProfile=readStorage(PROFILE_KEY,null);if(!memberProfile||typeof memberProfile.displayId!=='string')memberProfile=null;
let activeDeck='main',activeCategory='全部',currentIndex=0,selectedSuit='spades',searchQuery='',transitionLocked=false,magicTimer;
const $=id=>document.getElementById(id),slot=$('cardSlot'),stage=$('deckStage');let toastTimer;
const allCards=()=>[...starterDeck,...githubDeck,...sharedCards,...contributions];
const deckCounts=()=>({main:allCards().length,contributions:sharedCards.length+contributions.length,favorites:favorites.size});
function deckCards(){if(activeDeck==='contributions')return [...sharedCards,...contributions];if(activeDeck==='favorites')return allCards().filter(card=>favorites.has(card.id));return allCards()}
// Relate everyday requests to the kinds of work in this portfolio.
// Numbers are stable source row IDs. A-* entries refer to the original local set.
const lenses=[
 [/店铺|网店|线上卖|小店|卖出去|出单|没人(买|下单)|卖[几不多]|下单|转化低|促销|带货|卖货|开店|我的店|小铺|销量|生意|转化率|成交|跨境|电商|etsy|网购|爆品/,[500,587,742,1129,486,1898,1160,12],'店里没订单 想吸引买家提高销量 电商运营'],
 [/选品|卖什么|商机|卖哪|找货源|市场空白|什么好卖|挑.*产品|市场机会/,[500,587,1858,880,1659],'选什么商品才能赚钱 细分市场需求调研'],
 [/上架|listing|商品详情|描述商品|商品介绍|产品介绍|介绍.*产品|描述.*产品|产品文案|商品文案|卖点|种草/,[486,'A-010',742,1129,572,199,2063],'网店上新 产品独特之处怎么写 商品详情页'],
 [/主图|质感|实物图|产品图|白底|封面图|商品图|拍(个|得|摄|出来|好看|一张|产品|商品)|商品照|棚拍|照片.*(卖|店|产品|商品|专业)|精修|图.*高级|产品.*图|高级感|卖相/,[279,584,1888,505,810,1269,299],'产品图片怎么拍更漂亮 有光泽的实物照片 布光'],
 [/小红书|自媒体|种草|涨粉|红书|抖音|引流|视频.*(火|流量|播放|赞|爆|看)|粉丝|没人看|流量|点击率|爆款视频|短视频|tiktok|热门内容/,[378,522,800,85,79,'A-007',175],'社交媒体发布什么内容才能吸引更多人观看点赞'],
 [/视频脚本|运镜|剪辑|拍片|镜头|分镜|短片|剪视频|拍视频|拍个片|视频创作|转场|片子/,[1710,1708,717,'A-007',1089,2018,521],'制作短片 动画 拍摄构图剪辑安排与镜头切换'],
 [/宣传片|产品视频|展示视频|带货|卖货|宣传视频|广告片/,[522,'A-007',1884,1945,1891,800],'怎么拍出能卖货的广告视频'],
 [/玩偶|毛线|钩织|编织|钩针|毛绒|布偶|立体小人|毛茸茸|手工|手作/,[1131,871,279,1904,500],'手工针织的可爱布娃娃玩具'],
 [/简历|求职|职位|实习|岗位|校招|投递|工作经历|投了|招聘软件|没回音|没有回音|找工作|找份工作|求职信|履历/,[669,1555,1035,908,152,1601,1122],'申请实习改简历 提升面试回复率 找工作'],
 [/面试|面谈|跟人事|人事部|自我介绍|初试|复试|招聘|应聘|hr\b|入职|公司.{0,5}聊/,[4,1962,1601,96,831,536,669],'公司要面谈 怎么回答招聘官的问题'],
 [/客户沟通|询盘|开发信|外贸|询价|商务信|买家来信|客诉|售后|给客户|给买家|联系客户/,[357,1878,1214,1855,572,831,568,627],'给顾客写封邮件 沟通 回复售后消息'],
 [/发音|听力|英文(?!.*(?:写|翻译|邮件|信件|书信|校对|润色|语法))|口语|开口|外教|雅思|托福|讲英语|英语|说不出|英语角|外国人/,[8,1091,857,652,7,126],'陪我练习日常英语对话 纠正发音'],
 [/备考|考试|要考|考前|考纲|期末|卷子|刷题|往年题|复习|复盘知识|挂科|冲刺|好难背|背不|记不住|记忆力|[就又总老全都]忘|看完忘|背书|背单词/,[725,442,'A-011',198,1750,164,126],'要考了来不及 如何快速复习重点 做模拟练习题'],
 [/背不|记不住|记忆力|[就又总老全都]忘|看完忘|老忘|背书|记牢|背单词|记忆法/ ,['A-011',725,126,164,1750],'老是忘掉学过的知识 如何记牢知识点'],
 [/导数|求导|积分|微分|微积分|高数|函数|等比|数列|极限|做题|讲题|数学|算不|公式|几何/,[29,832,'A-004',116,216,63],'数学不好 给我分步讲清楚这道题'],
 [/一堂课|一节课|课后|家教|备课|教案|给学生|讲课|课堂|授课|教学|辅导|教材/,[82,65,467,294,832,563],'我要给学生上课 怎么设计教案和作业'],
 [/孩子.*(表现|学)|反馈|跟家长|教得怎么样|学情|家长|评语/,[467,65,82,164,1669],'课后反馈 整理学生表现和改进意见'],
 [/小学生|听不懂|没听懂|太复杂|听懂|看不懂|搞不懂|完全不懂|零基础|入门|讲清楚|讲明白|通俗|大白话|解释|简单点|打比方/ ,['A-004',216,1750,81,65],'把知识讲得简单易懂 用日常例子解释难懂的概念'],
 [/做网站|建站|独立站|网页|落地页|首页|商城|产品页|着陆页|建个站|网站|前端/,[45,473,31,409,132,1516,448],'搭建网站 怎么设计首页和购买流程'],
 [/网站.*(乱|丑)|界面|配色|ui\b|ux\b|交互|排版|布局|美化|视觉层级|页面.*(乱|丑|杂)|按钮/,[1516,409,31,374,244,134,45],'设计不统一 页面好乱 帮我排版和优化交互'],
 [/报错|卡死|出错|有错|崩了|打不开|闪退|跑不|失败|代码.*错|bug|调试|排查|无响应/,['A-002',178,513,127,'A-009',173],'程序跑不了 排查错误 修改代码'],
 [/作业|论文|文献|学术|论点|研究空白|开题|综述/,[879,404,938,424,407,1439,77],'写论文 做文献综述和选题'],
 [/消费者|调研|问卷|访谈|正大杯|用户研究|市场调查|市场研究|竞品|需求分析/,[1858,880,500,1659,1341,1265,433],'调查顾客需求 研究产品有没有市场'],
 [/开会|纪要|记录|录音|整理.*笔记|课堂笔记|做笔记|笔记整理|对话.*整理/,[627,164,1921,665,428],'我有一堆笔记和会议录音想整理'],
 [/ppt|上台|汇报|答辩|幻灯|演示|路演|演讲|发言|讲稿|讲给大家|presentation/,[563,459,612,96,86,26],'制作幻灯片 如果上台讲方案该怎么说'],
 [/海报|招新|展板|宣传图|宣传画|传单|社团招|招贴/ ,['A-005',818,1908,1315,2124,'A-003',323],'我要做一张好看的活动宣传海报'],
 [/取名|起名|标题|名字|命名|文章题目/,['A-003',62,146,69],'想一个引人注意的名字和文章标题'],
 [/表格|统计|excel|图表|可视化|数据分析|看数据|工作表|透视表/,[569,87,433,434,63,1265],'怎么把数据做成表格 用图表示趋势'],
 [/精简|改写|太长|太啰嗦|简洁|润色|更自然|口语化|不通顺|校对|缩短|废话|措辞/,[283,156,404,3,30,428],'帮忙修改文字 表达清楚一点 让文章简短'],
 [/时间管理|拖延|效率|任务太多|日程|时间不够|待办|规划|ddl|安排.*时间|没时间|计划表/,[198,725,1750,148,869,882],'事情太多怎么分配时间 规划学习和工作'],
 [/脑暴|脑洞|点子|灵感|想法|构思|头脑风暴|创造力/,[869,1056,306,196,880],'打开脑洞 寻找创意 想新点子'],
 [/logo|标志|品牌形象|品牌设计|品牌视觉|商标|品牌定位|品牌名/,[196,282,1466,69,1860,1269],'品牌标志设计视觉识别'],
 [/海洋|防晒|潜水|水下|大海|海边|冲浪|夏日/,[1064,583,1565,279,584],'阳光海边的画面 水下摄影'],
 [/故事|写作|情节|经历.*写|写.*经历|开头|开篇|叙事|散文|小说|随笔|讲述|情节|记叙|写一篇文章/,[224,13,826,30,1104,483],'写一篇引人入胜的文章 我该怎样讲好自己的故事'],
 [/邮件|email|e-mail|发信|写信|催进度|催款|发一封|发封信|写一封|回信|催回复|跟进客户/,[495,1753,496,1758,1214,857,1236],'给客户发一封正式信件 礼貌催促对方回复'],
 [/翻译|英译|汉译|中译|译成|译为|翻成|改成英文|英语怎么说|英文怎么|英文.*(写作|措辞|润色|翻译|怎么说)|英文信件翻译/,[3,1236,1739,857,495],'请帮我翻译成商务英语 润色英文措辞'],
 [/错题|做错|[道做解]题|题[又总讲]错|讲解.*题|讲.*题|题不会|题.*不懂|题.*(错|会做)|解题|分析.*错误原因|出几道|举一反三/,[1664,1750,'A-011',1852,29,832,65],'这道题不会做 反复做错了 讲解步骤和类似题'],
 [/个人主页|主页|个人网|作品集|简历网|个人站点|个人站|展示我的作品|个人博客|portfolio/,[1044,45,31,473,383,1516],'想为自己搭个个人作品展示网站'],
 [/记住.*店|记.*品牌|品牌故事|忘不了|留下.*印象|品牌.*记忆|记住.*产品|记住.*牌子|辨识度|品牌宣传|做品牌/,[196,12,69,1860,1466,1269],'如何提升品牌辨识度 让人记得住自己的店铺'],
 [/竞争|竞品|同行|对手|对家|市场份额|用户画像|竞店|了解市场|市场分析|市场调研/,[1772,500,1858,880,1973,587],'调查其他商家的畅销产品 了解竞争对手分析市场份额'],
 [/海外|国外|跨境|出海|外国市场|出口|国际市场|全球市场|卖到.*国/,[742,1772,500,12,1129,1878],'做跨境生意 如何把商品推广到海外市场'],
 [/下单|销量|卖出去|成交|提高.*转化|没人买|转化率|促销|卖得|说服客户|客户.*买|打动.*买家|买家.*买|促进购买|卖不动|购买欲/,[139,'A-010',742,1514,1898,1160,486],'打动消费者 说服顾客购买产品 下单成交'],
 [/商品照|拍张|拍几张|拍照|拍产品|拍商品|卖家秀|产品.*拍|主图|图片.*专业/,[279,584,1269,505,299],'摄影怎么布光让商品看起来更有质感'],
 [/差评|投诉|退换货|退货|抱怨|发错货|顾客生气|售后|客诉|退款/,[1788,357,1753,495],'回复不满意的顾客 如何解决售后纠纷'],
 [/该怎么开始|分解|拆成|任务拆|安排一下|理出头绪|怎么入手|列个清单|执行计划|行动计划|拆解目标|执行步骤|无从下手/ ,['A-006',198,1750,869],'不知道从哪里开始 把任务拆成行动步骤'],
 [/去哪里玩|去旅行|出游|旅游|旅行|行程|出门玩|度假/,[314,9,167],'制定出游行程 规划旅游线路'],
 [/练习题|测试我|考我|小测|给我出题|随堂练习|单元测验|测验|出几道|考考/,[1852,'A-011',255,1664],'帮我设计小测试 检查学会没有'],
 [/角色设计|人物一致|同一个人|人设|三视图|主角|角色.*一致|角色.*视角|画人物/ ,['A-008',1131,1269],'画出同一人物的不同角度 保持角色的形象一致'],
 [/广告投放|投广告|做广告|投放.*广告|投流|预算.*分配|广告预算|谷歌广告|google ads/,[12,1129,801,742,1898],'做一场广告活动 如何分配推广预算'],
 [/分镜|脚本.*视频|拍一个.*片|拍个.*片|影片|电影|拍一个.*视频|拍个.*视频|短剧/,[1089,20,'A-007',1710,1708,'A-001'],'写剧本 把想法变成可以拍摄的短片 分成多个镜头']
];
function tuned(key,sim){
 const boost=new Map(); 
 const requestPhoto=/拍照|拍张|拍几张|拍一张|主图|摄影|棚拍|布光/.test(key);
 const requestMail=/邮件|email|e-mail|发信|回信|英文信/.test(key)&&!/翻译|润色|校对|改写/.test(key);

 const groups=lenses.map(([pattern,ids],i)=>({ids,exact:pattern.test(key),intent:sim?.[library.length+i]||0}));
 const best=Math.max(...groups.map(g=>g.intent));
 const explicit=groups.some(g=>g.exact);
 for(const {ids,exact,intent} of groups){
   const relative=intent-best;
   if(!exact&&(explicit||intent<.555||relative<-.03))continue;
   const weight=exact?(intent?Math.max(.48,1+1.85*relative):1):Math.min(.78,.45+1.8*(intent-.555));
   ids.forEach((id,k)=>{
     const code=typeof id==='string'?id:'GH-'+String(id).padStart(4,'0');
     const action=(requestPhoto&&ids[0]===279)||(requestMail&&ids[0]===495);
     const contribution=(action?Math.max(1.42,weight):weight)*Math.max(6,31-4*k);
     const prior=boost.get(code)||0;
     boost.set(code,Math.max(contribution,prior)+.27*Math.min(contribution,prior));
   });
 }
 return boost
}

const normalized=s=>String(s??'').normalize('NFKC').toLocaleLowerCase().trim();
let selectedFromDirectory=false;
const library=[...starterDeck,...githubDeck];
const searchRecords=new WeakMap(),similarities=new Map();
let semanticWorker=null,phase='idle',queryTimer=0,waitingQuery='',currentJob='';
function searchRecord(c){
 if(!searchRecords.has(c)){
   searchRecords.set(c,{key:normalized(c.id),title:normalized(c.title),tag:normalized([c.category,c.sourceTitle,c.originalTitle,c.keywords].join(' ')),body:normalized([c.prompt,c.author,c.sourceTitle?'GitHub CC0':''].join(' ')),index:library.indexOf(c)});
 }
 return searchRecords.get(c)
}
const contexts=[
 [/带货|卖货|卖出去|卖得|卖不动|没人买|店铺|网店|出单|上架|选品|店里|跨境|etsy|销量|电商|独立站/,/电商|产品推广|店铺|选品|商品|营销|etsy|卖货|销售|跨境|产品图|广告|数字产品/],
 [/拍出来|不好看|商品照|质感|主图|白底|棚拍|产品照|拍好看|拍得|高级感|产品图|拍产品|产品摄影|商品图/,/产品摄影|商品主图|商品图|产品照|镜面产品|美食棚拍|品牌宣传摄影|产品图片|产品展示|摄影棚|静物|电商商品|棚拍/],
 [/考前|快考|期末|备考|复习|要考试|挂科|考不过|记不住|背不下|背书|记忆力|明天考|知识点|忘光|考纲/,/复习|考试|学习计划|往年试卷|学习教练|回忆题|课堂笔记|填空练习|闪卡|知识点/],
 [/求导|导数|积分|微分|高数|函数|微积分|数学|极限|等比数列|几何|算数/,/数学|微积分|统计学|函数|算术|数学家/],
 [/口语|英文(?!.*(?:邮件|信件|书信))|英语(?!.*(?:邮件|信件|书信))|雅思|托福|跟老外|跟外国人|开口说|外教|听力|发音/,/口语|英语|英文翻译|英译|雅思|托福|发音|英语教师/],
 [/应聘|校招|实习|找工作|投递|求职|简历|面试|自我介绍|领英|实习生|hr\b/,/简历|面试|求职|领英|招聘|个人简介|职业机会|linkedin/],
 [/视频|短片|拍片|镜头|运镜|脚本|分镜|剪辑|剪片|带货|剪出|拍个|vlog/,/视频|运镜|短片|分镜|镜头说明|剪辑|影评|编剧|导演/],
 [/小红书|公众号|抖音|爆款|种草|涨粉|发帖|社媒|社交媒体|吸粉|引流|tiktok/,/社交媒体|小红书|文案创作|抖音|短视频|社媒|新媒体|爆款|标题|公众号|instagram/],
 [/网页|网站|独立站|界面|前端|落地页|导览|排版|交互|按钮|布局|ui\b|ux\b/,/网页|网站|移动端体验|交互|设计系统|组件|侧栏|无障碍|界面|前端|落地页|ui设计|ui\/ux|ux\/ui/],
 [/海报|传单|招新|传单|广告图|招贴|宣传画|展板/,/海报|品牌视觉|宣传设计|图标|宣传图|字体排印/],
 [/钩织|毛绒|编织|玩偶|布偶|毛线|手工|毛茸茸|手作|钩针/,/毛绒|玩具|手工|编织|手艺|玩偶|钩织|纸艺|手作/],
 [/报错|bug|修复|跑不起来|出错|调试|卡死|闪退|运行不了/,/调试|代码审查|优化代码|排查|错误处理|代码优化|测试用例|故障/],
 [/论文|调研|文献|正大杯|问卷|访谈|调查|消费者|研究报告/,/调查|调研|研究|问卷|访谈|数据分析|文献|学术|论文|用户体验/],
 [/讲课|教案|家教|上课|老师|学生|备课|讲给|给小朋友|讲明白|听不懂|通俗|没听懂/,/课堂|教师|教学|课程|讲解|课后|辅导|反馈|家教|导师|教育|类比|费曼/],
 [/太啰嗦|太长|简洁|精简|缩短|口语化|润色|优化表达|改写|不通顺|更自然/,/精简|润色|改写|修改|校对|文章摘要|写作陪练/],
 [/汇报|答辩|演示|幻灯|演讲|ppt|提案/,/演讲|演示|答辩|ppt|幻灯|汇报|提案/],
 [/想法|选题|脑暴|点子|没灵感|头脑风暴/,/创意|灵感|迭代|头脑风暴|构思|思维导图/]
];
function matchCards(q){
 const key=normalized(q),pool=deckCards().filter(c=>activeCategory==='全部'||c.category===activeCategory);
 if(!key)return pool;
 if(/^[a-z0-9]{1,3}$/.test(key)&&!contexts.some(g=>g[0].test(key)))return pool.filter(c=>searchRecord(c).title.includes(key)||searchRecord(c).tag.includes(key)||searchRecord(c).body.includes(key));
 const lookup=/^(gh|a|l)-\d+$/i.test(key);
 if(lookup)return pool.filter(c=>searchRecord(c).key.startsWith(key));
 const terms=key.split(/[\s，。！？,.?!、]+/).filter(Boolean),groups=contexts.filter(g=>g[0].test(key));
 const sim=similarities.get(key),targets=tuned(key,sim);
 const parts=[...new Set((key.match(/[一-鿿]{2,}|[a-z0-9+#]{2,}/g)||[]).flatMap(x=>/^[一-鿿]/.test(x)?[...x].slice(1).map((_,j)=>x.slice(j,j+2)):[x]))].filter(t=>!['一个','一段','一篇','一种','我的','我是','我想','想要','一下','这个','个人','东西','什么','怎么','可以','好看','帮我','给我','一些','一点','想做','想把','了的','别人','有没有','自己','知道','如何','做一','有点','一点','需要','想让','好的','看了','想给'].includes(t)).slice(0,38);
 const hits=[],related=[];let peak=-1;
 for(const c of pool){
   const r=searchRecord(c),label=r.title+' '+r.tag;
   const matched=terms.map(t=>r.title===t?10:r.title.includes(t)?7:r.tag.includes(t)?4:r.key.includes(t)?3:r.body.includes(t)?1:0);
   const exact=terms.length&&matched.every(Boolean),high=matched.reduce((a,b)=>a+b,0)/Math.max(1,terms.length);
   const context=groups.filter(g=>g[1].test(label)).length;
   let overlap=0;
   for(const t of parts)if(label.includes(t))overlap+=1;else if(r.body.includes(t))overlap+=.22;
   const cosine=sim&&r.index>=0?sim[r.index]:0;
   peak=Math.max(peak,cosine);
   const boost=targets.get(c.id)||0;const score=boost+(r.title===key?150:0)+high*4+context*8+Math.min(8,overlap*3)+(cosine?Math.max(0,cosine-.33)*48:0)+(r.index>=0&&r.index<220&&context?1:0);
   const entry={c,score,cosine,context,overlap,boost};
   if(exact)hits.push(entry);
   else if(boost||context||overlap>=.65||cosine>.4)related.push(entry);
 }
 const rank=(a,b)=>b.score-a.score;
 if(/^(github|cc0|文案|代码|学习|视频|文生图)$/.test(key))return hits.sort(rank).map(x=>x.c);
 const extra=related.filter(x=>x.boost||x.context||x.overlap>=.95||(!targets.size&&x.cosine>=Math.max(.52,peak-.055))||x.cosine>=Math.max(.69,peak-.045)).sort(rank);
 const top=hits.slice().sort(rank);
 const out=top.length&&key.length<=5?top.concat(extra.slice(0,Math.max(0,14-top.length))):top.concat(extra.slice(0,20)).sort(rank);
 return out.map(x=>x.c);
}
function visibleCards(){return matchCards(searchQuery)}
function searchUI(){
 const modal=$('browseDeck').open;
 const q=normalized((modal?$('catalogFind'):$('promptSearch')).value);
 const hint=modal?$('catalogScope'):document.querySelector('.index-hint');
 const scope=modal?decks.find(d=>d.id===activeDeck).title+' / '+activeCategory+'  ·  ':'';
 if(!q)hint.textContent=modal?scope.split('  ·  ')[0]:'搜标题，也可以描述想做的事';
 else hint.textContent=scope+(similarities.has(q)?'按相关度排列':phase==='unavailable'?'本地关联词匹配':/^(gh|a|l)-\d+$/i.test(q)?'编号匹配':'相关结果 · 正在优化排序');
}
function limitTasks(){
 if(phase!=='ready'||!waitingQuery||currentJob)return;
 currentJob=waitingQuery;waitingQuery='';
 semanticWorker.postMessage({q:currentJob});
}
function queueSearch(){
 const input=$('browseDeck').open?$('catalogFind'):$('promptSearch'),q=normalized(input.value);
 clearTimeout(queryTimer);waitingQuery='';searchUI();
 if(!q||similarities.has(q)||/^(gh|a|l)-\d+$/i.test(q))return;
 queryTimer=setTimeout(()=>{waitingQuery=q;bootSearch();limitTasks()},145);
}
function bootSearch(){
 if(phase!=='idle')return;
 phase='loading';
 function failure(e){phase='unavailable';semanticWorker?.terminate();searchUI()}
 const fetchScript=name=>new Promise((ok,fail)=>{let s=document.createElement('script');s.src='./js/'+name+'.js';s.onload=()=>{s.remove();ok()};s.onerror=fail;document.head.appendChild(s)});
 const localBinary=async name=>{const res=await fetch('../assets/ace-deck/'+name);if(!res.ok)throw Error(res.status);return res.arrayBuffer()};
 Promise.all([localBinary('zh-model.onnx'),localBinary('runtime.wasm'),...['local-engine','vectors','zh-vocab'].map(fetchScript)]).then(([model,wasm])=>{
  const uri=URL.createObjectURL(new Blob([self.workerSource],{type:'text/javascript'}));
  semanticWorker=new Worker(uri);URL.revokeObjectURL(uri);
  semanticWorker.onerror=failure;
  semanticWorker.onmessage=({data:d})=>{
   if(d.failed){console.warn(d.failed);failure();return}
   if(d.ready){phase='ready';limitTasks();return}
   if(similarities.size>=24)similarities.delete(similarities.keys().next().value);
   const anchored=selectedFromDirectory&&!$('browseDeck').open?currentCard():null;
   similarities.set(d.q,d.scores);currentJob='';
   const modal=$('browseDeck').open;
   if(d.q===normalized(modal?$('catalogFind').value:searchQuery)){
    if(modal)$('browseDeck').dispatchEvent(new Event('rerank'));
    else{currentIndex=anchored?Math.max(0,visibleCards().indexOf(anchored)):0;$('resultCount').textContent=visibleCards().length;renderCard()}
    searchUI();
   }
   limitTasks()
  };
  semanticWorker.postMessage({model,wasm,vec:self.aceVectors,lang:self.zhVocab},[model,wasm]);
  self.bgeBytes=self.wasmBytes=self.aceVectors=self.zhVocab=self.workerSource=null;
 }).catch(failure)
}


function esc(value=''){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
const decks=[{id:'main',icon:'♠',title:'灵感库',sub:'社团精选 · 主卡堆',desc:'MAIN DECK'},{id:'contributions',icon:'✦',title:'贡献库',sub:'社员共创 · 新牌入库',desc:'CONTRIBUTION DECK'},{id:'favorites',icon:'♥',title:'收藏库',sub:'私人珍藏 · 随时回顾',desc:'FAVORITES DECK'}];
function renderDeckTabs(){const counts=deckCounts();$('deckSwitcher').innerHTML=decks.map(deck=>`<button class="deck-tab ${activeDeck===deck.id?'active':''}" data-deck="${deck.id}" aria-pressed="${activeDeck===deck.id}"><span class="deck-icon">${deck.icon}</span><span class="deck-copy"><span class="deck-name">${deck.title}</span><span class="deck-desc">${deck.sub}</span></span><span class="deck-count">${String(counts[deck.id]).padStart(2,'0')}</span></button>`).join('');$('deckSwitcher').querySelectorAll('.deck-tab').forEach(button=>button.addEventListener('click',()=>{activeDeck=button.dataset.deck;activeCategory='全部';currentIndex=0;renderAll()}));$('deckTotal').textContent=String(counts[activeDeck]).padStart(2,'0');$('collectionTitle').textContent=`${decks.find(deck=>deck.id===activeDeck).desc} · ${decks.find(deck=>deck.id===activeDeck).sub}`;$('communityBar').classList.toggle('visible',activeDeck==='contributions');renderCommunityState()}
function renderFilters(){const categories=['全部','文生图','代码','文案','学习','视频'],symbols={'全部':'✦','文生图':'♥','代码':'♠','文案':'♦','学习':'♣','视频':'✦'};$('filters').innerHTML='<span class="filter-label">SUIT</span>'+categories.map(category=>{const amount=category==='全部'?deckCards().length:deckCards().filter(card=>card.category===category).length;return `<button type="button" class="filter ${activeCategory===category?'active':''}" data-category="${category}"><span class="suit">${symbols[category]}</span>${category}<span class="num">${String(amount).padStart(2,'0')}</span></button>`}).join('');$('filters').querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{activeCategory=button.dataset.category;currentIndex=0;renderFilters();$('resultCount').textContent=String(visibleCards().length).padStart(2,'0');renderCard()}))}
function cardMarkup(card,index,total,animated=false){const suit=suits[card.suit]||suits.joker;const color=suit.ink==='red'?'is-red':'is-black';return `<article class="playing-card ${card.flipped?'is-flipped':''} ${animated?'arrive':''}" data-id="${esc(card.id)}" tabindex="0" role="button" aria-label="${esc(card.title)}，按回车翻牌"><div class="face face-front"><div class="corner tl ${color}">${esc(card.rank||'A')}<small>${suit.symbol}</small></div><div class="corner br ${color}">${esc(card.rank||'A')}<small>${suit.symbol}</small></div><div class="face-topline"><span>王牌灵感局 · AIGC</span><span class="edition">PROMPT / ${esc(card.category)}</span></div><span class="suit-stamp ${color}">${suit.symbol}</span><div class="card-main"><h2 class="card-title">${esc(card.title)}</h2><div class="card-meta">${esc(card.category)} · 灵感提示词</div><div class="card-prompt"><div class="prompt-label">PROMPT INSCRIPTION</div>${esc(card.prompt)}</div><div class="card-author"><span>${card.sourceTitle?'来源':'贡献者'}&nbsp; <span class="author-name">${esc(card.author||'社团成员')}</span></span><span class="serial">${esc(card.id)}</span></div></div><span class="card-ornament">✦</span></div><div class="face face-back"><div class="back-frame"></div><div class="back-inner"></div><div class="back-medallion">♠</div><div class="back-label">AIGC · IDEA DECK · NO. ${String(index+1).padStart(2,'0')}</div></div><span class="card-index">${String(index+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}</span></article>`}
function emptyMarkup(){if(searchQuery)return `<div class="empty search-empty"><div class="empty-mark">⌕</div><div class="empty-title">没有找到这组灵感</div><div class="empty-copy">试试标题、分类或提示词里的其他关键词。</div><button class="empty-action" data-clear-search>清空搜索</button></div>`;if(activeDeck==='contributions')return `<div class="empty"><div class="empty-mark">✦</div><div class="empty-title">你的贡献库还没有牌</div><div class="empty-copy">把灵感变成一张牌，和社团伙伴一起扩充牌堆。</div><button class="empty-action" data-open-contribute>＋ 贡献新王牌</button></div>`;if(activeDeck==='favorites')return `<div class="empty"><div class="empty-mark">♡</div><div class="empty-title">收藏夹还空着</div><div class="empty-copy">在灵感库里点亮红心，喜欢的提示词就会收进这里。</div><button class="empty-action" data-go-main>去灵感库看看</button></div>`;return `<div class="empty"><div class="empty-mark">♠</div><div class="empty-title">这个分类暂时没有卡片</div><div class="empty-copy">换个花色，继续寻找下一张灵感王牌。</div></div>`}
function syncActionButtons(card){const fav=$('favoriteCard'),favorited=!!card&&favorites.has(card.id);fav.disabled=!card;fav.classList.toggle('favorited',favorited);fav.setAttribute('aria-pressed',String(favorited));fav.setAttribute('aria-label',favorited?'取消收藏这张牌':'收藏这张牌');fav.querySelector('span:last-child').textContent=favorited?'已收藏':'收藏';$('copyCard').disabled=$('flipCard').disabled=$('remixCard').disabled=$('exportCard').disabled=!card}
function renderCard(animate=false){const cards=visibleCards();$('prevCard').disabled=$('nextCard').disabled=cards.length<2;if(!cards.length){slot.innerHTML=emptyMarkup();slot.querySelector('[data-open-contribute]')?.addEventListener('click',openDrawer);slot.querySelector('[data-go-main]')?.addEventListener('click',()=>{activeDeck='main';activeCategory='全部';currentIndex=0;renderAll()});slot.querySelector('[data-clear-search]')?.addEventListener('click',()=>{$('promptSearch').value='';searchQuery='';currentIndex=0;renderAll()});syncActionButtons(null);return}currentIndex=(currentIndex+cards.length)%cards.length;const card=cards[currentIndex];slot.innerHTML=cardMarkup(card,currentIndex,cards.length,animate);const current=slot.querySelector('.playing-card');const flip=()=>{current.classList.toggle('is-flipped');card.flipped=current.classList.contains('is-flipped')};current.addEventListener('click',event=>{if(event.target.closest('.card-prompt'))return;flip()});current.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();flip()}});syncActionButtons(card)}
function renderAll(){renderDeckTabs();renderFilters();$('resultCount').textContent=String(visibleCards().length).padStart(2,'0');renderCard()}
function toast(message){const element=$('toast');element.textContent=message;element.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>element.classList.remove('show'),1900)}
function updateMemberBadge(){const button=$('openLogin');const logged=!!memberProfile;button.classList.toggle('logged',logged);button.setAttribute('aria-label',logged?'查看或退出社员身份':'社员登录');$('memberLabel').innerHTML=logged?`社员 <span class="profile-id">#${esc(memberProfile.displayId)}</span>`:'社员登录';$('memberState').textContent=logged?'IDENTITY CARD ACTIVE':'MEMBER ACCESS';$('logoutButton').classList.toggle('visible',logged)}
function openLogin(){ $('loginBackdrop').classList.add('open');setTimeout(()=>$(memberProfile?'logoutButton':'accessNow').focus(),80)}
function closeLogin(){ $('loginBackdrop').classList.remove('open') }
function saveDemoMember(studentId){memberProfile={displayId:studentId.slice(-4)};try{localStorage.setItem(PROFILE_KEY,JSON.stringify(memberProfile))}catch{}updateMemberBadge();closeLogin();$('loginForm').reset();toast('社员身份牌已点亮 · #'+memberProfile.displayId)}
function logoutDemoMember(){memberProfile=null;try{localStorage.removeItem(PROFILE_KEY)}catch{}updateMemberBadge();closeLogin();toast('已退出演示社员身份')}
updateMemberBadge();$('openLogin').addEventListener('click',openLogin);$('closeLogin').addEventListener('click',closeLogin);$('logoutButton').addEventListener('click',logoutDemoMember);$('loginBackdrop').addEventListener('click',event=>{if(event.target===$('loginBackdrop'))closeLogin()});$('loginForm').addEventListener('submit',event=>event.preventDefault());
const assistantTips=[['欢迎来到王牌灵感局。抽一张牌，让灵感先替你开场。','✦ 点击我，换一条灵感小贴士'],['试试搜索一个情绪词，例如“电影感”或“松弛”，从牌堆里找一张合拍的提示词。','♠ 搜索也是一种抽牌'],['遇到喜欢的灵感就点亮红心，它会安静地收进你的收藏库。','♥ 好点子值得留一手'],['灵感可以先从一个好问题开始；点“贡献新王牌”，把你的咒语加入社团牌堆。','♦ 把灵感分享出去']];let assistantTipIndex=0;function showAssistantTip(index){assistantTipIndex=(index+assistantTips.length)%assistantTips.length;$('assistantCopy').textContent=assistantTips[assistantTipIndex][0];$('assistantTip').textContent=assistantTips[assistantTipIndex][1]}$('assistantTrigger').addEventListener('click',()=>showAssistantTip(assistantTipIndex+1));$('assistantTrigger').addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')showAssistantTip(assistantTipIndex+1)});
$('promptSearch').addEventListener('input',event=>{searchQuery=event.target.value.trim().toLocaleLowerCase();currentIndex=0;$('resultCount').textContent=String(visibleCards().length).padStart(2,'0');renderCard()});$('clearSearch').addEventListener('click',()=>{$('promptSearch').value='';searchQuery='';currentIndex=0;renderAll();$('promptSearch').focus()});
function moveCard(direction){const cards=visibleCards();if(transitionLocked||cards.length<2)return;transitionLocked=true;const face=slot.querySelector('.playing-card');if(face){face.classList.remove('is-flipped');face.classList.add(direction>0?'throw-next':'throw-prev')}setTimeout(()=>{const count=visibleCards().length;currentIndex=count?(currentIndex+direction+count)%count:0;renderCard(true);transitionLocked=false},230)}
function magicalDeal(){const cards=visibleCards();if(transitionLocked||!cards.length)return;transitionLocked=true;document.body.classList.add('magic-dealing');$('assistantMascot').classList.add('is-casting');$('drawCard').disabled=true;$('magicScene').classList.add('active');const flight=$('magicScene').querySelector('.flight-card');flight.style.animation='none';void flight.offsetWidth;flight.style.animation='';if(cards.length>1){let pick;do{pick=Math.floor(Math.random()*cards.length)}while(pick===currentIndex);currentIndex=pick}clearTimeout(magicTimer);magicTimer=setTimeout(()=>{document.body.classList.remove('magic-dealing');$('assistantMascot').classList.remove('is-casting');$('magicScene').classList.remove('active');renderCard(true);$('drawCard').disabled=false;transitionLocked=false},1320)}
$('prevCard').addEventListener('click',()=>moveCard(-1));$('nextCard').addEventListener('click',()=>moveCard(1));$('drawCard').addEventListener('click',magicalDeal);$('deckStack').addEventListener('click',magicalDeal);$('deckStack').addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();magicalDeal()}});
$('flipCard').addEventListener('click',()=>{const face=slot.querySelector('.playing-card');if(face){face.classList.toggle('is-flipped');const card=visibleCards()[currentIndex];if(card)card.flipped=face.classList.contains('is-flipped')}});
$('favoriteCard').addEventListener('click',()=>{const card=visibleCards()[currentIndex];if(!card)return;if(favorites.has(card.id))favorites.delete(card.id);else favorites.add(card.id);try{localStorage.setItem(STORAGE.favorites,JSON.stringify([...favorites]))}catch{}renderAll();if(activeDeck==='favorites'&&!favorites.has(card.id))toast('已从收藏库移除')});
$('copyCard').addEventListener('click',async event=>{const card=visibleCards()[currentIndex];if(!card)return;const button=event.currentTarget;try{await navigator.clipboard.writeText(card.prompt)}catch{const temp=document.createElement('textarea');temp.value=card.prompt;temp.style.cssText='position:fixed;opacity:0';document.body.append(temp);temp.select();document.execCommand('copy');temp.remove()}button.classList.remove('copied');void button.offsetWidth;button.classList.add('copied');button.querySelector('span:last-child').textContent='已复制 ✓';toast('灵感已经收入剪贴板');setTimeout(()=>{button.querySelector('span:last-child').textContent='复制提示词';button.classList.remove('copied')},1300)});
let dragStart=null;stage.addEventListener('pointerdown',event=>{if(event.target.closest('button')||event.target.closest('.deck-stack'))return;dragStart={x:event.clientX,y:event.clientY}});stage.addEventListener('pointerup',event=>{if(!dragStart)return;const dx=event.clientX-dragStart.x,dy=event.clientY-dragStart.y;if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.2)moveCard(dx<0?1:-1);dragStart=null});stage.addEventListener('pointercancel',()=>dragStart=null);
document.addEventListener('keydown',event=>{if($('browseDeck').open)return;if($('labBackdrop').classList.contains('open')){if(event.key==='Escape')closeLab();return}if($('drawer').classList.contains('open')){if(event.key==='Escape')closeDrawer();return}if($('loginBackdrop').classList.contains('open')){if(event.key==='Escape')closeLogin();return}const typing=event.target.matches('input,textarea,select,[contenteditable="true"]');if(typing)return;if(event.key==='/'){event.preventDefault();$('promptSearch').focus();return}if(event.key.toLowerCase()==='l'){event.preventDefault();openLab();return}if(event.key==='Escape')setAssistantOpen(false);if(event.key==='ArrowRight')moveCard(1);if(event.key==='ArrowLeft')moveCard(-1);if(event.key.toLowerCase()==='f')$('flipCard').click();if(event.key.toLowerCase()==='d')magicalDeal()});
function openDrawer(){$('drawer').classList.add('open');$('drawerScrim').classList.add('open');$('drawer').setAttribute('aria-hidden','false');setTimeout(()=>$('newTitle').focus(),240)}function closeDrawer(){$('drawer').classList.remove('open');$('drawerScrim').classList.remove('open');$('drawer').setAttribute('aria-hidden','true')}$('openDrawer').addEventListener('click',openDrawer);$('closeDrawer').addEventListener('click',closeDrawer);$('drawerScrim').addEventListener('click',closeDrawer);









function renderCommunityState(){
  const bar=$('communityBar'),dotText=$('communitySyncText'),refresh=$('refreshCommunity'),pending=contributions.length;
  bar.classList.toggle('online',runtimeStatus.server&&!runtimeStatus.syncing);
  bar.classList.toggle('offline',!runtimeStatus.server&&!runtimeStatus.syncing);
  refresh.disabled=false;refresh.textContent="导出牌组";dotText.textContent="离线体验 · 收藏与贡献仅本机";return;
}













































function resetContributionForm(form){
  form.reset();selectedSuit='spades';$('suitChoices').querySelectorAll('.suit-choice').forEach(choice=>choice.classList.toggle('selected',choice.dataset.suit==='spades'));$('newCategory').value='代码';
}



$('suitChoices').querySelectorAll('.suit-choice').forEach(button=>button.addEventListener('click',()=>{selectedSuit=button.dataset.suit;$('suitChoices').querySelectorAll('.suit-choice').forEach(choice=>choice.classList.toggle('selected',choice===button));$('newCategory').value=suits[selectedSuit].category}));
$('contributeForm').addEventListener('submit',async event=>{
  event.preventDefault();
  const form=event.currentTarget;if(!form.reportValidity())return;
  const submit=$('contributeSubmit'),originalLabel=submit.textContent;
  const data=new FormData(form),author=String(data.get('author')||'').trim()||(memberProfile?`社员#${memberProfile.displayId}`:'社团成员');
  const payload={category:String(data.get('category')),suit:selectedSuit,title:String(data.get('title')).trim(),prompt:String(data.get('prompt')).trim(),author,memberId:memberProfile?.displayId||null};
  submit.disabled=true;submit.textContent='正 在 洗 入 牌 库…';
  let shared=false;





    const localCard={...payload,id:`L-${Date.now()}`,rank:'★',createdAt:new Date().toISOString()};
    contributions=[localCard,...contributions];
    try{localStorage.setItem(STORAGE.contributions,JSON.stringify(contributions))}catch{}
    toast('已加入本机贡献库');submit.disabled=false;submit.textContent=originalLabel;



  activeDeck='contributions';activeCategory='全部';currentIndex=0;renderAll();resetContributionForm(form);closeDrawer();
  if(shared)toast('新王牌已同步到社团共享牌库');
});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const field=$('sparkleField');for(let i=0;i<46;i++){const particle=document.createElement('i');particle.className='sparkle';particle.style.left=(Math.random()*100)+'%';particle.style.setProperty('--size',(Math.random()*2.2+1)+'px');particle.style.setProperty('--duration',(Math.random()*13+10)+'s');particle.style.setProperty('--delay',(-Math.random()*22)+'s');particle.style.setProperty('--drift',((Math.random()-.5)*130)+'px');particle.style.setProperty('--alpha',(Math.random()*.36+.15).toFixed(2));particle.style.setProperty('--spark',Math.random()>.33?'#e6c982':'#b6c5e8');field.append(particle)}}

// Prompt laboratory: a rule-based composer that keeps the page fast and fully local.
const LAB_DRAFT_KEY='lyt-round-a-deck-lab-draft-v2';
let labType='image',labReturnFocus=null;
const labTypeMeta={
  image:{category:'文生图',suit:'hearts',role:'视觉导演与艺术指导'},
  copy:{category:'文案',suit:'diamonds',role:'擅长策略与表达的创意编辑'},
  code:{category:'代码',suit:'spades',role:'严谨、重视可验证结果的产品工程师'},
  video:{category:'视频',suit:'joker',role:'擅长节奏与镜头叙事的短片导演'},
  study:{category:'学习',suit:'clubs',role:'擅长把复杂知识讲清楚的导师'}
};
function currentCard(){return visibleCards()[currentIndex]||null}
function setLabType(type){
  if(!labTypeMeta[type])type='image';
  labType=type;
  $('labTypes').querySelectorAll('.lab-type').forEach(button=>{const active=button.dataset.labType===type;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});
  updateLab();
}
function labValues(){
  return {
    task:$('labTask').value.trim(),
    audience:$('labAudience').value.trim(),
    tone:$('labTone').value,
    format:$('labFormat').value,
    constraints:$('labConstraints').value.trim()
  };
}
function composeLabPrompt(){
  const v=labValues(),task=v.task||'[要完成的具体任务]',audience=v.audience||'[目标受众]',constraints=v.constraints||'[需要保留或避免的内容]',role=labTypeMeta[labType].role;
  const shared=`语气与质感：${v.tone}。\n交付形式：${v.format}。\n必须保留 / 避免：${constraints}。`;
  if(labType==='image')return `你是一名${role}，需要为“${task}”完成一张有明确叙事意图的主视觉。\n\n服务对象：${audience}\n画面任务：用一句话说清画面中发生了什么，以及观看者第一眼应当看到什么。\n视觉方向：给出主体造型、前中后景关系、构图与留白、光线方向、色彩关系、镜头焦段和材质细节。\n文字与版式：如画面需要文字，明确主标题、副标题和留白区域；文字必须真实可读。\n${shared}\n执行规则：先给出 3 个差异明确的视觉方向，再选择最适合的一个展开为最终画面描述。避免无关元素、塑料质感、拼写错误和不可控的随机装饰。`;
  if(labType==='copy')return `你是一名${role}。围绕“${task}”完成一组可直接使用的文案。\n\n目标受众：${audience}\n先判断用户真正关心的是什么，再用具体场景和利益点表达。提供：1 句核心主张、3 个不同切入方向的标题、1 段正文、1 个明确行动号召。\n${shared}\n执行规则：避免“赋能、颠覆、极致、领先”等空泛词；不堆砌形容词；每个方向都在标题后标注它打动用户的理由。信息不足时，先列出最多 3 个会显著改变方向的澄清问题。`;
  if(labType==='code')return `你是一名${role}，帮助我完成开发任务：“${task}”。\n\n使用者与场景：${audience}\n开始前先用一句话复述目标，并列出会影响实现的未知项。然后按依赖关系给出执行方案，包含：输入与输出、主流程、边界情况和失败处理、需要修改的文件、可验证的验收标准。\n${shared}\n执行规则：优先选择最小可行实现，不做未要求的重构；不要虚构 API 或运行结果。代码应能直接运行，并明确标注需要在真实环境中验证的部分。`;
  if(labType==='video')return `你是一名${role}，把“${task}”设计成一条节奏完整、可执行的短视频。\n\n目标观众：${audience}\n交付一张分镜表。每个镜头写清：时长、画面动作、景别与运镜、字幕、转场、声音或音乐提示。第 1 秒建立视觉钩子，结尾提供明确行动或记忆点；镜头之间必须有因果，而不是素材拼贴。\n${shared}\n执行规则：优先保证主体与文字清楚，避免无意义快切、剧烈晃动、版权不明的音乐和与叙事无关的特效。补充一段负面提示词，防止画面变形或风格漂移。`;
  return `你是一名${role}，帮助我学习并真正掌握“${task}”。\n\n学习者背景：${audience}\n先诊断我已经会什么、可能卡在哪里；再用一个准确但易懂的类比建立直觉，并指出类比的边界。之后按由浅入深的顺序讲解，每讲完一小节就用一个问题检查理解，等我回答后再继续。\n${shared}\n最后给出：一张不超过 7 个节点的知识地图、3 道主动回忆题和一份 15 分钟复习计划。不要一次倾倒全部答案，也不要使用未经解释的术语。`;
}
function updateLab(){
  const v=labValues(),checks={role:true,task:v.task.length>=4,context:Boolean(v.audience||v.constraints),output:Boolean(v.format)};
  $('labResult').textContent=composeLabPrompt();
  $('labResult').classList.remove('is-ai');
  const score=Object.values(checks).filter(Boolean).length;
  $('labScore').textContent=String(score).padStart(2,'0');
  $('labMetrics').querySelectorAll('.lab-metric').forEach(meter=>{const ready=checks[meter.dataset.metric];meter.classList.toggle('ready',ready);meter.style.setProperty('--meter',ready?'1':'.2')});
  persistLabDraft();
  renderLabRuntimeStatus();
}
function persistLabDraft(){
  const values=labValues();
  try{
    if(values.task||values.audience||values.constraints)localStorage.setItem(LAB_DRAFT_KEY,JSON.stringify({type:labType,...values}));
    else localStorage.removeItem(LAB_DRAFT_KEY);
  }catch{}
}
function restoreLabDraft(){
  const draft=readStorage(LAB_DRAFT_KEY,null);
  if(!draft||typeof draft!=='object')return;
  if(labTypeMeta[draft.type])labType=draft.type;
  if(typeof draft.task==='string')$('labTask').value=draft.task;
  if(typeof draft.audience==='string')$('labAudience').value=draft.audience;
  if(typeof draft.constraints==='string')$('labConstraints').value=draft.constraints;
  if([...$('labTone').options].some(option=>option.value===draft.tone))$('labTone').value=draft.tone;
  if([...$('labFormat').options].some(option=>option.value===draft.format))$('labFormat').value=draft.format;
}
function openLab(options={}){
  labReturnFocus=document.activeElement;
  if(options.type)labType=options.type;
  if(typeof options.task==='string')$('labTask').value=options.task;
  $('labTypes').querySelectorAll('.lab-type').forEach(button=>{const active=button.dataset.labType===labType;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});
  $('labBackdrop').classList.add('open');
  $('labBackdrop').setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  updateLab();
  renderLabRuntimeStatus();
  setTimeout(()=>{if(!$('labTask').value.trim())$('labTask').focus();else $('labResult').focus({preventScroll:true})},80);
}
function closeLab(){
  $('labBackdrop').classList.remove('open');
  $('labBackdrop').setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  if(labReturnFocus&&document.contains(labReturnFocus))labReturnFocus.focus({preventScroll:true});
}
function renderLabRuntimeStatus(message=''){
  const note=$('labRuntimeNote'),button=$('enhanceLabPrompt');
  note.classList.remove('ai-ready','ai-missing');
  if(message){note.textContent=message;note.classList.add('ai-missing');return}
  note.textContent='在浏览器内整理提示词，仅保存在当前设备。';button.style.display='none';
}

































async function copyPlainText(text){
  try{await navigator.clipboard.writeText(text)}
  catch{const temp=document.createElement('textarea');temp.value=text;temp.style.cssText='position:fixed;opacity:0';document.body.append(temp);temp.select();document.execCommand('copy');temp.remove()}
}
function remixCurrentCard(){
  const card=currentCard();if(!card)return;
  const type={文生图:'image',文案:'copy',代码:'code',视频:'video',学习:'study'}[card.category]||'image';
  openLab({type,task:`基于「${card.title}」做一个更适合我场景的新版本：`});
  toast('已载入这张牌的骨架 · 继续写下你的场景');
}
function roundRect(ctx,x,y,w,h,r){
  ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
}
function drawWrappedText(ctx,text,x,y,maxWidth,lineHeight,maxLines,font){
  ctx.font=font;const paragraphs=String(text).split('\n');let lines=[];
  for(const paragraph of paragraphs){
    let line='';
    for(const char of paragraph){
      const test=line+char;
      if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=char}else line=test;
    }
    lines.push(line);
    if(lines.length>maxLines)break;
  }
  if(lines.length>maxLines){lines=lines.slice(0,maxLines);lines[maxLines-1]=lines[maxLines-1].replace(/.{0,2}$/,'…')}
  lines.forEach((line,index)=>ctx.fillText(line,x,y+index*lineHeight));
}
async function exportCurrentCard(){
  const card=currentCard();if(!card)return;
  const button=$('exportCard');
  await document.fonts.ready;
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');canvas.width=1080;canvas.height=1520;
  const bg=ctx.createLinearGradient(0,0,1080,1520);bg.addColorStop(0,'#1b1115');bg.addColorStop(.55,'#32191c');bg.addColorStop(1,'#0e0b0e');ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1520);
  ctx.strokeStyle='#d9b87833';ctx.lineWidth=1;for(let i=0;i<12;i++){ctx.beginPath();ctx.moveTo(0,80+i*116);ctx.lineTo(1080,80+i*116);ctx.stroke()}
  ctx.fillStyle='#f4eee2';roundRect(ctx,62,58,956,1404,24);ctx.fill();ctx.strokeStyle='#b6a179';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#5e2428';roundRect(ctx,78,74,924,1372,18);ctx.fill();ctx.fillStyle='#f7f1e6';roundRect(ctx,88,84,904,1352,16);ctx.fill();
  ctx.strokeStyle='#9d303744';ctx.lineWidth=2;roundRect(ctx,108,104,864,1312,10);ctx.stroke();
  const suit=suits[card.suit]||suits.joker,color=suit.ink==='red'?'#9d3037':'#24201c';
  ctx.fillStyle=color;ctx.font='700 54px Georgia, serif';ctx.fillText(card.rank||'A',128,170);ctx.font='44px Georgia, serif';ctx.fillText(suit.symbol,132,218);
  ctx.fillStyle='#8d704f';ctx.font='18px "DM Mono", monospace';ctx.fillText('王牌灵感局 · AIGC PROMPT DECK',180,150);
  ctx.fillStyle='#9d3037';ctx.textAlign='right';ctx.fillText(`PROMPT / ${card.category}`,952,150);ctx.textAlign='left';
  ctx.strokeStyle='#9d303733';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(180,178);ctx.lineTo(950,178);ctx.stroke();
  ctx.fillStyle='#7d211f';ctx.font='44px Georgia, serif';ctx.globalAlpha=.13;ctx.fillText(suit.symbol,875,276);ctx.globalAlpha=1;
  ctx.fillStyle='#2b211b';ctx.font='700 53px "Noto Serif SC", serif';drawWrappedText(ctx,card.title,130,280,690,70,2,'700 53px "Noto Serif SC", serif');
  ctx.fillStyle='#8d755c';ctx.font='17px "DM Mono", "Noto Sans SC", monospace';ctx.fillText(`${card.category} · ${card.id} · 灵感提示词`,132,365);
  ctx.fillStyle='#fbf8f1';roundRect(ctx,126,400,828,790,12);ctx.fill();ctx.strokeStyle='#a1845a';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#9a6e39';ctx.font='16px "DM Mono", monospace';ctx.fillText('PROMPT INSCRIPTION',152,438);
  ctx.strokeStyle='#aa8b5f55';ctx.beginPath();ctx.moveTo(152,454);ctx.lineTo(930,454);ctx.stroke();
  const promptFont=card.prompt.length>300?'27px':'30px',promptLine=card.prompt.length>300?47:52;
  ctx.fillStyle='#3a3029';drawWrappedText(ctx,card.prompt,154,506,772,promptLine,12,`${promptFont} "Noto Serif SC", serif`);
  ctx.strokeStyle='#9b7e5733';ctx.beginPath();ctx.moveTo(132,1235);ctx.lineTo(948,1235);ctx.stroke();
  ctx.fillStyle='#796553';ctx.font='18px "Noto Serif SC", serif';ctx.fillText(card.sourceTitle?'来源':'贡献者',132,1278);ctx.fillStyle='#352820';ctx.font='700 22px "Noto Serif SC", serif';ctx.fillText(card.author||'社团成员',224,1278);
  ctx.textAlign='right';ctx.fillStyle='#9d6f39';ctx.font='16px "DM Mono", monospace';ctx.fillText('SHUFFLE YOUR IDEAS',948,1278);ctx.textAlign='left';
  ctx.fillStyle='#9d3037';ctx.font='30px Georgia, serif';ctx.fillText('♠  ♥  ♦  ♣',132,1345);ctx.textAlign='right';ctx.fillStyle='#89725c';ctx.font='15px "DM Mono", monospace';ctx.fillText('ACE INSPIRATION DECK · EST. 2026',948,1345);ctx.textAlign='left';
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!blob)return toast('导出失败，请稍后重试');
  const download=document.createElement('a');download.href=URL.createObjectURL(blob);download.download=`${card.id}-${card.title.replace(/[\\/:*?"<>|]/g,'-')}.png`;document.body.append(download);download.click();download.remove();setTimeout(()=>URL.revokeObjectURL(download.href),1500);
  button.classList.add('exported');button.querySelector('span:last-child').textContent='已导出 ✓';toast('牌面已保存为高清 PNG');setTimeout(()=>{button.classList.remove('exported');button.querySelector('span:last-child').textContent='导出牌面'},1400);
}
$('openLabTop').addEventListener('click',()=>openLab());
$('openLabFormula').addEventListener('click',()=>openLab());
$('closeLab').addEventListener('click',closeLab);
$('labBackdrop').addEventListener('click',event=>{if(event.target===$('labBackdrop'))closeLab()});
$('labTypes').querySelectorAll('.lab-type').forEach(button=>button.addEventListener('click',()=>setLabType(button.dataset.labType)));
$('labForm').addEventListener('input',updateLab);
$('labForm').addEventListener('change',updateLab);
$('labForm').addEventListener('submit',event=>event.preventDefault());
$('labForm').addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();$('copyLabPrompt').click()}});
$('labBackdrop').addEventListener('keydown',event=>{if(event.key!=='Tab')return;const focusable=[...$('labBackdrop').querySelectorAll('button:not([disabled]),input,textarea,select,[tabindex="0"]')].filter(element=>element.offsetParent!==null);if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}});
$('copyLabPrompt').addEventListener('click',async()=>{await copyPlainText($('labResult').textContent);toast('结构化提示词已复制');});

$('sendLabToDeck').addEventListener('click',()=>{const meta=labTypeMeta[labType],task=labValues().task;closeLab();$('newTitle').value=(task||'我的新灵感牌').slice(0,32);$('newPrompt').value=$('labResult').textContent;$('newAuthor').value=memberProfile?`社员#${memberProfile.displayId}`:'社团成员';$('suitChoices').querySelector(`[data-suit="${meta.suit}"]`)?.click();openDrawer();toast('已填入投稿表单 · 可继续修改');});
$('resetLab').addEventListener('click',()=>{$('labForm').reset();labType='image';try{localStorage.removeItem(LAB_DRAFT_KEY)}catch{}setLabType('image');$('labTask').focus();toast('实验室已经清空');});
$('remixCard').addEventListener('click',remixCurrentCard);
$('exportCard').addEventListener('click',exportCurrentCard);
restoreLabDraft();
setLabType(labType);
renderAll();
renderCommunityState();

const foilTrigger=document.getElementById('assistantTrigger'),foilPanel=document.getElementById('assistantMascot');
foilTrigger.addEventListener('pointermove',event=>{if(event.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const rect=foilTrigger.getBoundingClientRect(),x=Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width)),y=Math.max(0,Math.min(1,(event.clientY-rect.top)/rect.height));foilPanel.style.setProperty('--light-x',`${x*100}%`);foilPanel.style.setProperty('--light-y',`${y*100}%`);foilPanel.style.setProperty('--tilt-x',`${(0.5-y)*5}deg`);foilPanel.style.setProperty('--tilt-y',`${(x-0.5)*6}deg`)});
foilTrigger.addEventListener('pointerleave',()=>{foilPanel.style.setProperty('--tilt-x','0deg');foilPanel.style.setProperty('--tilt-y','0deg')});

$('communityBar').style.display='flex'
$('refreshCommunity').style.cssText='white-space:nowrap;min-height:36px;padding:4px 10px'
const demoAccess=$('loginForm');
for(const el of [...demoAccess.children])if(!el.matches('#closeLogin,.login-emblem,.login-title,#logoutButton'))el.style.display='none';
demoAccess.insertAdjacentHTML('beforeend','<p style="font:14px/1.65 sans-serif;margin:18px 0">离线体验，无需账号。卡片保存在本机，贡献不会上传。</p><button type="button" id="accessNow" style="color:#fff;background:#111;border:0;padding:12px 24px;border-radius:8px">使用体验身份 0001</button>');
$('accessNow').onclick=()=>saveDemoMember('0001');
$('openLogin').addEventListener('click',()=>{$('accessNow').hidden=!!memberProfile;if(memberProfile)$('logoutButton').style.display='block';else $('logoutButton').style.display='none'})
$('refreshCommunity').addEventListener('click',event=>{
 event.stopImmediatePropagation()
 const chosen=allCards().filter(c=>favorites.has(c.id)||contributions.includes(c))
 if(!chosen.length)return toast('先收藏或贡献一张牌')
 const lines=chosen.map(c=>'## '+c.title+' · '+c.category+'\n\n'+c.prompt)
 const a=document.createElement('a');a.download='王牌灵感局-我的牌组.md';a.href=URL.createObjectURL(new Blob(['# 我的牌组\n\n'+lines.join('\n\n---\n\n')],{type:'text/markdown;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 toast('已导出 '+chosen.length+' 张牌')
},true);


// Keep browsing local. Only a deliberate selection changes the active card.
(() => {
  const dialog=$('browseDeck'), input=$('catalogFind'), rows=$('catalogRows');
  let candidates=[];
  const drawIndex=()=>{
    const current=currentCard();
    candidates=matchCards(input.value);
    $('catalogCount').textContent=candidates.length+' 张';
    const frag=document.createDocumentFragment();
    candidates.forEach((c,i)=>{
      const row=document.createElement('button');
      row.type='button';row.dataset.choice=i;
      if(current===c)row.setAttribute('aria-current','true');
      const suit=suits[c.suit]||suits.joker;
      const summary=String(c.prompt||'').replace(/\s+/g,' ').trim().slice(0,76);
      row.innerHTML='<span class="c-suit '+suit.ink+'"><i>'+suit.symbol+'</i>'+esc(c.category)+'</span>'+
        '<span style="min-width:0"><b>'+esc(c.title)+'</b><small>'+esc(summary)+'</small></span><span class="c-select" aria-hidden="true">'+(favorites.has(c.id)?'♥':'↗')+'</span>';
      row.title=(c.sourceTitle||c.title)+' · '+c.id;
      frag.append(row);
    });
    if(!candidates.length){
      const nothing=document.createElement('p');
      nothing.textContent=deckCards().length?'没有匹配的牌，试试更短的关键词。':'当前卡套里还没有牌。';
      frag.append(nothing);
    }
    rows.replaceChildren(frag);
    rows.scrollTop=0;
  };
  function choose(i){
    const picked=candidates[i];
    if(!picked)return;
    const nextSearch=normalized(input.value);
    const at=matchCards(nextSearch).indexOf(picked);
    if(at<0){drawIndex();return}
    $('promptSearch').value=input.value.trim();
    searchQuery=nextSearch;currentIndex=at;
    selectedFromDirectory=true;picked.flipped=false;
    dialog.close();
    renderAll();
    const card=slot.querySelector('.playing-card');
    if(card){
      card.focus({preventScroll:true});
      stage.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
  }
  $('browseCards').addEventListener('click',()=>{
    if(transitionLocked)return;
    $('catalogScope').textContent=decks.find(d=>d.id===activeDeck).title+'  /  '+activeCategory;
    input.value=$('promptSearch').value;
    dialog.showModal();queueSearch();
    drawIndex();
    rows.querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'});
    input.focus({preventScroll:true});input.select();
  });
  input.addEventListener('input',drawIndex);
  input.addEventListener('input',queueSearch);
  dialog.addEventListener('rerank',drawIndex);
  input.addEventListener('keydown',e=>{
    if(e.isComposing||e.keyCode===229)return;
    if(e.key==='Enter'){e.preventDefault();choose(0)}
    if(e.key==='ArrowDown'){e.preventDefault();rows.querySelector('button')?.focus()}
  });
  rows.addEventListener('click',e=>{
    const b=e.target.closest('button[data-choice]');
    if(b)choose(Number(b.dataset.choice));
  });
  rows.addEventListener('keydown',e=>{
    if(!['ArrowDown','ArrowUp'].includes(e.key))return;
    e.preventDefault();
    (e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||input)?.focus();
  });
  $('exitIndex').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{rows.replaceChildren();candidates=[];queueSearch()});
})();

$('promptSearch').addEventListener('input',()=>{selectedFromDirectory=false;queueSearch()});
$('clearSearch').addEventListener('click',queueSearch);
$('promptSearch').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('browseCards').click()}});

if(restoreEarlyQuery){$('promptSearch').value=restoreEarlyQuery;$('promptSearch').dispatchEvent(new Event('input'))}
