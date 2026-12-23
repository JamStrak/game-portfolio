const $ = s => document.querySelector(s);
const dialog = $('dialog');
const projects = {
 tower: ['柱子英雄','团队作品 / 对战玩法 · 复活版实机',
 '两个人各站一根柱子，瞄准对方开火。忍者能在子弹飞到面前时挥刀，直接把它弹回去。这个瞬间让开火的人也要猜对手的下一步。',
 '我带团队做了原作，近期又用 AI 辅助推进复活版，重新梳理蓄力、存招和释放的操作。这段展示的是忍者反弹，来自开发中的版本。',
 '原作 TapTap ↗','https://www.taptap.cn/app/169434/'],
 knife: ['Knife Party · 飞刀弹弹乐','个人项目 / 浏览器游戏 · 原型实录',
 '先让玩家看懂一件事，刀打在墙上会反弹。再给他一个理由换角度出刀，利用反弹连斩。最后让留在墙上的刀也能回到战场，触发「万刃归心」齐射。',
 '我负责玩法取舍、成长设计和试玩迭代，借助 AI 完成可玩版本。片段选自 v0.53.2 的瞄准与弹射演示。'],
 catch: ['空手入白刃大师','团队作品 / 动作游戏 · 原版宣传片节选',
 '敌人从左右两边逼近，刚打完右边，下一次输入就可能要切到左边。玩家曾建议换成摇杆，我当时考虑的是从一侧拨回另一侧会占掉多少反应时间。',
 '我参与团队创作，也直接回应玩家的操作反馈。若再比较两套方案，我会单独看需要连续换向时的误操作，避免只凭个人手感下结论。',
 '看玩家讨论 ↗','https://www.taptap.cn/app/212185/review'],
 sound: ['声匣 Soundbox','Windows 开源工具 / 产品设计 · 实现与测试',
 '给一次挥刀配音，往往要先翻素材包，再到播放器里试听，最后切到编辑器裁掉前后空白。我把这几步放进了一套本地工具。',
 '我设计了从搜索到导出的流程，用 AI 辅助实现。可以用中英文找声音、索引本地 ZIP、截取和拼接片段，导出 WAV。图为工作台测试界面。',
 '查看开源项目 ↗','https://github.com/JamStrak/soundbox'],
 sprite: ['透明工坊','美术工具 / 工作流设计 · 自制产品演示',
 '拿到一张爆炸特效图集，美术要先拆帧，才能看出动画的节奏。把预览提前，拆错一格也能当场看出来。',
 '我把这套操作做进工具，再用同一组爆炸素材做演示片。先展示反复切图的麻烦，再看拆分结果和动态预览。'],
 aim: ['高手的快是预判','原创短视频 / 选题 · 脚本 · 视觉指导',
 '“高手反应快”很难拍清楚。我把对枪简化成墙角、准星和两条移动路线，让观众看到对手还没露头，准星已经等在出口。',
 '我负责观点、脚本和画面校正，用 AI 辅助制作动态图解。片段保留开头的预瞄示意，方便静音观看。'],
 invest: ['把立项疑问变成一次试玩','给投资人 / 玩法与产品评审',
 '项目没有直接竞品，团队说好玩，却说不清谁会反复玩。给我一个试玩版、目标用户和当前最难判断的问题，我会把已经看见的体验和仍需验证的判断分开。',
 '可以交付一页评审意见、优先验证的风险和一轮试玩方案。比如先观察玩家能否独立复现核心乐趣。留存和付费回报仍要靠真实运营数据验证。',
 '看评审示例 ↓','#review'],
 publish: ['选出最值得放在开头的那一幕','给发行团队 / 试玩与卖点梳理',
 '同一款游戏，可以先讲十个英雄，也可以先放一秒钟的反杀。拿一段能分享的实机和目标玩家描述，我会找出观众最容易产生疑问或兴趣的瞬间。',
 '可以交付一句核心卖点、两种开场分镜和试玩顺序建议。先让目标玩家看完复述“我能做什么”，再决定哪版值得继续做。',
 '看作品 ↓','#work'],
 dev: ['先解决一个影响体验的卡点','给研发团队 / 版本支持与工具开发',
 '有概念却不确定手感，可以先抽出一个核心动作做原型。已有版本，就一起过一遍首局，分清是规则没讲清、操作不顺，还是反馈不够。',
 '可按阶段交付可玩小样，或按优先级排列的修改清单和验收条件。如果瓶颈在制作用时，也可以拿一组可公开的素材，试做一条处理流程。',
 '看评审示例 ↓','#review']
};
function show(key) {
 const [name,label,a,b,link,url] = projects[key];
 const media = $('#media');
 $('#title').textContent = name;
 $('#label').textContent = label;
 $('#content').innerHTML = '<p>'+a+'</p><p>'+b+'</p>';
 const ref = $('#related');
 ref.hidden = !url;
 ref.textContent = link || '';
 ref.href = url || '#';
 ref.target = url?.startsWith('https') ? '_blank' : '_self';
 ref.rel = 'noopener noreferrer';
 if (key==='sound') media.innerHTML = '<img src="m/sound.webp" alt="声匣工作台">';
 else if (!['dev','invest','publish'].includes(key)) {
  media.innerHTML = '<video controls playsinline webkit-playsinline muted poster="m/'+key+'.webp" aria-label="'+name+' 静音节选" src="m/'+key+'.mp4"></video>';
 }
 if ($('video')) $('#label').textContent+=' · 静音节选';
 dialog.showModal();
 dialog.scrollTop=0;
 $('body').classList.add('locked');
 $('video')?.play().catch(()=>{});
}
document.querySelectorAll('[data-open]').forEach(el=>el.onclick=()=>show(el.dataset.open));
dialog.addEventListener('close',()=>{
 $('video')?.pause();
 $('#media').replaceChildren();
 $('body').classList.remove('locked');
});
dialog.addEventListener('click',e=>{if(e.target===dialog || e.target.closest('#close,a')) dialog.close()});
document.querySelectorAll('.filters button').forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
 document.querySelectorAll('.grid button').forEach(el=>el.hidden=btn.textContent!=='全部' && !el.dataset.type.includes(btn.textContent));
});
const message='给你介绍一位做了二十多年游戏的朋友 Jam，带团队做过《柱子英雄》和《空手入白刃大师》。如果你们最近在看新项目、磨玩法，或想先做个可玩的原型，可以跟他聊聊。这里有实机和评审示例，有兴趣我来引荐。\nhttps://jamstrak.github.io/game-portfolio/';
$('#share').onclick=async()=>{
 const out=$('.feedback');
 try {await navigator.clipboard.writeText(message);out.textContent='引荐语和网址已复制，可粘贴到微信。'}
 catch {
 out.textContent='长按或选中下方文字复制';
 const box=document.createElement('textarea');
 box.value=message;box.readOnly=true;box.setAttribute('aria-label','微信引荐语');out.append(box);box.focus();box.select();
 }
};
