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
    INTJ:{
      title:'战略型规划者', nick:'建筑师人格',
      strengths:'你擅长从复杂信息中提炼核心逻辑，长期布局能力强。',
      risk:'容易因为标准过高而延迟行动，或对他人节奏缺乏耐心。',
      comm:'沟通上建议先讲目标，再给路径，会更容易获得支持。',
      lifestyle:'理想状态是“高自主+高专注”的生活节奏，减少无效社交，保留深度思考时间。',
      jobs:['产品策略','商业分析','咨询顾问','增长负责人']
    },
    INFP:{
      title:'价值驱动型创作者', nick:'小蝴蝶人格',
      strengths:'你对意义和价值感很敏锐，适合做有表达与温度的工作。',
      risk:'当外部评价压力大时，容易自我怀疑，影响持续输出。',
      comm:'先明确边界和交付节点，你会更稳定地发挥创造力。',
      lifestyle:'你更适合“有自由度、能表达自我”的生活状态，规律作息+稳定输出会让天赋持续发光。',
      jobs:['内容策划','品牌叙事','心理咨询相关','用户体验研究','教育内容创作']
    },
    ENFP:{
      title:'灵感连接型开拓者', nick:'追光者人格',
      strengths:'你擅长激发机会、连接资源、带动团队氛围。',
      risk:'点子很多但容易分散，执行闭环不足时会影响成果。',
      comm:'把创意拆成三步执行清单，能显著提升转化率。',
      lifestyle:'适合项目制和多样化生活，但要有固定复盘习惯，避免热情透支。',
      jobs:['新媒体主理人','增长运营','活动策划','社群商业化']
    },
    ESTJ:{
      title:'执行管理型推进者', nick:'指挥官人格',
      strengths:'你在流程、组织与资源调配上很强，适合带队拿结果。',
      risk:'过度强调效率时，可能忽略成员感受与创新空间。',
      comm:'管理中加入反馈机制，会让团队更稳更快。',
      lifestyle:'适合目标导向生活方式，建立清晰边界会让你更有掌控感。',
      jobs:['运营管理','项目经理','组织管理','流程优化']
    },
    INFJ:{
      title:'洞察陪伴型引导者', nick:'引路人人格',
      strengths:'你擅长理解人、看见问题背后的深层动机。',
      risk:'容易承担过多情绪责任，导致精力被持续消耗。',
      comm:'明确“帮助边界”，会让你长期稳定输出价值。',
      lifestyle:'更适合安静稳定、价值感明确的生活环境，独处时间是你的恢复源。',
      jobs:['教育咨询','生涯辅导','用户研究','品牌顾问']
    },
    ENTP:{
      title:'创新突破型策动者', nick:'发明家人格',
      strengths:'你擅长打破旧框架，快速找出新机会与新路径。',
      risk:'如果缺少稳定执行搭档，容易陷入“想得快、落地慢”。',
      comm:'建立固定复盘节奏，能让你的创新持续兑现。',
      lifestyle:'适合高变化、高刺激环境，但需要固定“收尾机制”保障成果。',
      jobs:['商业策划','创新产品','创业方向','增长实验负责人']
    }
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
