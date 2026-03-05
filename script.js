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
['社交后你往往？','需要安静回充','越聊越有能量','I','E']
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
  const map={
    INTJ:['策略分析','产品规划','研究岗位'],
    INFP:['内容创作','心理咨询相关','品牌叙事'],
    ENFP:['市场传播','社区运营','新媒体主持'],
    ESTJ:['项目管理','运营管理','流程优化'],
    INFJ:['教育咨询','用户研究','品牌顾问'],
    ENTP:['商业策划','创新增长','创业方向']
  };
  const jobs=map[mbti]||['产品运营','内容策略','用户增长'];
  const zHint={
    白羊座:'行动力强，适合快节奏岗位',金牛座:'稳定耐心，适合长期型赛道',双子座:'表达优势，适合传播与沟通',
    巨蟹座:'共情能力强，适合服务与陪伴',狮子座:'影响力强，适合主导型角色',处女座:'细节能力强，适合精细化工作',
    天秤座:'协调能力佳，适合跨团队角色',天蝎座:'洞察深入，适合研究分析',射手座:'探索欲高，适合增长与新业务',
    摩羯座:'执行稳定，适合管理路径',水瓶座:'创新思维强，适合新产品方向',双鱼座:'感知细腻，适合创意与内容'
  };

  document.getElementById('mbti').textContent=mbti;
  document.getElementById('zodiacText').textContent=zodiac;
  document.getElementById('desc').textContent=`你的性格倾向是 ${mbti}。从测试结果看，你在“思考方式”和“行动节奏”上有清晰偏好。结合${zodiac}气质（${zHint[zodiac]}），你更适合在能发挥个人优势且有成长空间的岗位长期发展。`;
  const ul=document.getElementById('jobs'); ul.innerHTML=''; jobs.forEach(j=>{const li=document.createElement('li'); li.textContent=j; ul.appendChild(li);});
  showResult();
}
