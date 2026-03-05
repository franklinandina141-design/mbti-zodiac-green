const qs=[
['你更常通过哪种方式恢复能量？','独处安静一下','和人聊聊、动起来','I','E'],
['你更相信什么？','可验证的事实','灵感和可能性','S','N'],
['做决定时你更看重？','逻辑与效率','感受与价值','T','F'],
['你的节奏更像？','提前规划、按表执行','先体验，再灵活调整','J','P'],
['在团队里你更常？','先观察再发言','先抛想法再讨论','I','E'],
['你喜欢的任务类型是？','步骤明确、可落地','创意开放、可探索','S','N'],
['同事冲突时你会？','先找问题根因','先处理情绪关系','T','F'],
['面对变化你通常？','先稳定结构','先快速试错','J','P'],
['你更容易被什么打动？','可靠细节','愿景故事','S','N'],
['你在表达中更偏向？','克制理性','共情温暖','T','F'],
['你更适合哪类工作流？','明确目标与里程碑','自由迭代与灵感流','J','P'],
['社交后你往往？','需要安静回充','越聊越有能量','I','E'],
['面对陌生环境你通常？','先适应再行动','先行动再适应','I','E'],
['你做复盘时更关注？','执行细节有没有到位','方向有没有意义','S','N'],
['别人向你求助时你更先做？','分析问题结构','安抚情绪再推进','T','F'],
['你的计划风格是？','尽量一步一步安排好','先定大方向，边走边调','J','P'],
['你偏好的学习方式？','案例拆解、实操演练','跨界联想、概念理解','S','N'],
['你在群体中更像？','稳住节奏的人','点燃气氛的人','I','E'],
['你面对压力时更可能？','理性切分任务','先感受压力来源','T','F'],
['你做选择时更依赖？','过往经验与数据','直觉和趋势感','S','N'],
['你更喜欢什么样的领导？','目标清晰、规则明确','信任授权、鼓励创新','J','P'],
['当项目延期时你通常？','优先重排资源','先确认团队状态','T','F'],
['你在表达观点时更常？','谨慎、先想好再说','即时、边说边完善','I','E'],
['你对理想工作的定义更接近？','稳定成长、路径清晰','有意义感、持续探索','J','P']
];

const score={I:0,E:0,S:0,N:0,T:0,F:0,J:0,P:0};
let idx=0; let zodiac='白羊座';

const cover=document.getElementById('cover');
const quiz=document.getElementById('quiz');
const result=document.getElementById('result');
const qTitle=document.getElementById('qTitle');
const optA=document.getElementById('optA');
const optB=document.getElementById('optB');
const progressText=document.getElementById('progressText');
const barFill=document.getElementById('barFill');

document.getElementById('startBtn').onclick=()=>{zodiac=document.getElementById('zodiac').value; showQuiz(); renderQ();};
document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(b.dataset.v));
document.getElementById('restartBtn').onclick=()=>location.reload();

function showQuiz(){cover.classList.remove('active');quiz.classList.add('active');}
function showResult(){quiz.classList.remove('active');result.classList.add('active');}

function renderQ(){
  const q=qs[idx];
  qTitle.textContent=q[0]; optA.textContent='A. '+q[1]; optB.textContent='B. '+q[2];
  progressText.textContent=`${idx+1} / ${qs.length}`;
  barFill.style.width=((idx+1)/qs.length*100)+'%';
}

function pick(v){
  const q=qs[idx];
  const key=v==='A'?q[3]:q[4];
  score[key]++;
  idx++;
  if(idx>=qs.length) return done();
  renderQ();
}

function done(){
  const mbti=(score.I>=score.E?'I':'E')+(score.S>=score.N?'S':'N')+(score.T>=score.F?'T':'F')+(score.J>=score.P?'J':'P');

  const profileMap={
    INTJ:{title:'战略型规划者',nick:'建筑师人格',strengths:'擅长抽丝剥茧看全局，适合做长期布局。',risk:'标准过高时容易拖延启动。',comm:'先给结论，再讲逻辑路径。',lifestyle:'高自主+高专注节奏最能发挥你。',jobs:['产品策略','商业分析','咨询顾问','增长负责人']},
    INTP:{title:'思辨型研究者',nick:'逻辑学家人格',strengths:'分析能力强，能快速发现系统漏洞。',risk:'过度思考会压缩行动窗口。',comm:'把复杂观点拆成三步表达。',lifestyle:'保留独处学习时间，输出会更稳定。',jobs:['数据分析','算法/研发','研究岗位','系统架构']},
    ENTJ:{title:'目标驱动型领导者',nick:'统帅人格',strengths:'擅长定方向、整资源、推结果。',risk:'推进过快时易忽略团队感受。',comm:'结果导向同时加入反馈循环。',lifestyle:'清晰目标与高强执行会让你进入巅峰状态。',jobs:['业务负责人','创业管理','战略运营','团队管理']},
    ENTP:{title:'创新突破型策动者',nick:'发明家人格',strengths:'善于打破旧框架并提出新解法。',risk:'灵感多但收尾弱，成果容易分散。',comm:'每个创意都绑定截止时间。',lifestyle:'高变化环境适合你，但需固定复盘。',jobs:['商业策划','创新产品','创业方向','增长实验负责人']},

    INFJ:{title:'洞察陪伴型引导者',nick:'引路人人格',strengths:'能看见他人需求与关系底层动机。',risk:'情绪负担过重时会精力透支。',comm:'先共情再给结构化建议。',lifestyle:'安静稳定且有意义感的生活最适合你。',jobs:['教育咨询','生涯辅导','用户研究','品牌顾问']},
    INFP:{title:'价值驱动型创作者',nick:'小蝴蝶人格',strengths:'价值感与审美敏锐，表达温度高。',risk:'外界评价压力下容易自我怀疑。',comm:'先明确边界和交付节点。',lifestyle:'自由表达+规律作息会让你持续发光。',jobs:['内容策划','品牌叙事','心理咨询相关','用户体验研究','教育内容创作']},
    ENFJ:{title:'赋能型组织者',nick:'主人公人格',strengths:'擅长激励他人并整合团队势能。',risk:'过度照顾他人会忽略自我恢复。',comm:'把鼓励与标准同时讲清楚。',lifestyle:'在合作与影响他人的场景中你会很有能量。',jobs:['培训管理','组织发展','品牌主理','社区运营']},
    ENFP:{title:'灵感连接型开拓者',nick:'追光者人格',strengths:'擅长连接人和机会，带动氛围。',risk:'方向过多时执行闭环变弱。',comm:'创意拆解为可执行清单。',lifestyle:'多样化生活适合你，但要有固定复盘。',jobs:['新媒体主理人','增长运营','活动策划','社群商业化']},

    ISTJ:{title:'秩序执行型稳定者',nick:'守护者人格',strengths:'可靠、严谨、抗压，执行质量高。',risk:'面对突发变化时适应成本较高。',comm:'先确认规则，再推进协同。',lifestyle:'稳定节律和明确职责让你持续产出。',jobs:['项目执行','审计合规','行政管理','运营保障']},
    ISFJ:{title:'细致关怀型支持者',nick:'照护者人格',strengths:'细节意识与服务意识都很强。',risk:'容易把他人需求放在自己之前。',comm:'在照顾他人前先设好边界。',lifestyle:'温和稳定的人际环境会让你更安心。',jobs:['客户成功','人力支持','教育服务','医疗护理相关']},
    ESTJ:{title:'执行管理型推进者',nick:'指挥官人格',strengths:'流程与组织能力强，擅长带队达标。',risk:'效率优先时可能压缩创新空间。',comm:'管理中加入双向反馈机制。',lifestyle:'目标导向生活让你更有掌控感。',jobs:['运营管理','项目经理','组织管理','流程优化']},
    ESFJ:{title:'协同关系型组织者',nick:'协调者人格',strengths:'擅长维系团队协作与氛围。',risk:'过度在意他人评价会增加压力。',comm:'明确角色分工，减少情绪内耗。',lifestyle:'有互动、有秩序的生活最适配你。',jobs:['团队协调','活动运营','用户服务','社群管理']},

    ISTP:{title:'实战解决型行动者',nick:'工匠人格',strengths:'动手能力强，临场解决问题快。',risk:'长期规划不足时会错过复利机会。',comm:'用结果说话，同时补充背景。',lifestyle:'高自由度、项目制工作会更舒服。',jobs:['技术支持','工程实施','产品测试','应急运营']},
    ISFP:{title:'审美体验型创作人',nick:'艺术家人格',strengths:'感知细腻，擅长把体验做精致。',risk:'回避冲突时容易压抑真实需求。',comm:'把感受转化为具体要求表达。',lifestyle:'有美感与节奏感的生活会滋养你。',jobs:['视觉设计','内容创作','品牌美术','体验设计']},
    ESTP:{title:'机会捕捉型行动派',nick:'冒险家人格',strengths:'反应快、执行猛，善于抓现场机会。',risk:'冲动决策可能带来后期返工。',comm:'先对齐底线，再快速行动。',lifestyle:'动态变化环境会激发你的状态。',jobs:['销售拓展','商务谈判','活动执行','增长前线']},
    ESFP:{title:'舞台感染型表达者',nick:'表演者人格',strengths:'感染力强，擅长营造参与感。',risk:'短期刺激过多时会忽略长期规划。',comm:'在热情表达外补上执行计划。',lifestyle:'高互动、高反馈的环境最能激活你。',jobs:['主播/主持','品牌传播','活动主理','用户运营']}
  };

  const fallback={
    title:'平衡成长型发展者', nick:'探索者人格',
    strengths:'你具备多面能力，适应力和学习力都不错。',
    risk:'方向太多时容易分散精力，导致价值不够聚焦。',
    comm:'建议先选一个主赛道深耕 90 天，再逐步扩展。',
    lifestyle:'保持“主线目标+副线尝试”的节奏，会比盲目多线程更轻松有效。',
    jobs:['产品运营','项目协同','内容增长','用户运营']
  };

  const zHint={
    白羊座:'行动力强，适合快节奏岗位',金牛座:'稳定耐心，适合长期型赛道',双子座:'表达优势，适合传播与沟通',
    巨蟹座:'共情能力强，适合服务与陪伴',狮子座:'影响力强，适合主导型角色',处女座:'细节能力强，适合精细化工作',
    天秤座:'协调能力佳，适合跨团队角色',天蝎座:'洞察深入，适合研究分析',射手座:'探索欲高，适合增长与新业务',
    摩羯座:'执行稳定，适合管理路径',水瓶座:'创新思维强，适合新产品方向',双鱼座:'感知细腻，适合创意与内容'
  };

  const p=profileMap[mbti]||fallback;

  document.getElementById('mbti').textContent=mbti;
  document.getElementById('zodiacText').textContent=zodiac;
  document.getElementById('desc').innerHTML=`
    <p><b>人格定位：</b>${p.title}（${p.nick}）</p>
    <p><b>核心优势：</b>${p.strengths}</p>
    <p><b>成长提醒：</b>${p.risk}</p>
    <p><b>沟通与协作建议：</b>${p.comm}</p>
    <p><b>适合的生活状态：</b>${p.lifestyle}</p>
    <p><b>星座补充视角：</b>${zHint[zodiac]}。</p>
  `;

  const jobs=[...p.jobs, '可结合你的个人兴趣二次定制职业路径'];
  const ul=document.getElementById('jobs'); ul.innerHTML=''; jobs.forEach(j=>{const li=document.createElement('li'); li.textContent=j; ul.appendChild(li);});
  showResult();
}
