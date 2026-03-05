const qs=[
  // E-I
  ['参加社交活动后，我通常更有能量。','EI',1],['长时间独处会让我状态更好。','EI',-1],['我更愿意先听后说。','EI',-1],['在新环境里我会主动打开话题。','EI',1],
  ['我做决定时会先征求他人意见。','EI',1],['我更喜欢深度一对一而非多人场合。','EI',-1],['我习惯边想边说。','EI',1],['我会先在脑中整理好再表达。','EI',-1],
  // S-N
  ['我更信赖可验证的经验。','SN',-1],['我经常想到未来可能性。','SN',1],['相比概念，我更关注细节。','SN',-1],['我喜欢先看整体再补细节。','SN',1],
  ['我更擅长执行成熟方法。','SN',-1],['我常从无关信息中联想到新点子。','SN',1],['我偏好明确步骤。','SN',-1],['我偏好开放探索。','SN',1],
  // T-F
  ['做决定时我先看逻辑是否成立。','TF',-1],['我做决定时会优先考虑人际感受。','TF',1],['冲突出现时我先对事不对人。','TF',-1],['我会优先让关系回到稳定。','TF',1],
  ['我更看重公平标准。','TF',-1],['我更看重个体差异与处境。','TF',1],['我习惯直接指出问题。','TF',-1],['我会先照顾对方情绪再推进。','TF',1],
  // J-P
  ['我喜欢提前规划并按计划走。','JP',-1],['我更享受灵活调整而非固定流程。','JP',1],['面对截止日期我会尽早推进。','JP',-1],['我通常在压力临近时效率更高。','JP',1],
  ['我偏好明确规则与边界。','JP',-1],['我偏好先开始再修正。','JP',1],['我不喜欢临时变动。','JP',-1],['变化会激发我的状态。','JP',1]
];

const weights={EI:0,SN:0,TF:0,JP:0};
let idx=0; let zodiac='白羊座';

const cover=document.getElementById('cover');
const quiz=document.getElementById('quiz');
const result=document.getElementById('result');
const qTitle=document.getElementById('qTitle');
const progressText=document.getElementById('progressText');
const barFill=document.getElementById('barFill');
const likert=document.getElementById('likert');

document.getElementById('startBtn').onclick=()=>{zodiac=document.getElementById('zodiac').value;cover.classList.remove('active');quiz.classList.add('active');renderQ();};
document.getElementById('restartBtn').onclick=()=>location.reload();

const scale=[['非常不同意',-2],['不同意',-1],['中立',0],['同意',1],['非常同意',2]];
scale.forEach(([t,v])=>{
  const b=document.createElement('button');b.textContent=t;b.onclick=()=>pick(v);likert.appendChild(b);
});

function renderQ(){
  const [text]=qs[idx];
  qTitle.textContent=text;
  progressText.textContent=`${idx+1} / ${qs.length}`;
  barFill.style.width=((idx+1)/qs.length*100)+'%';
}

function pick(v){
  const [,dim,dir]=qs[idx];
  weights[dim]+=v*dir;
  idx++;
  if(idx>=qs.length) return done();
  renderQ();
}

function done(){
  const mbti=(weights.EI>=0?'E':'I')+(weights.SN>=0?'N':'S')+(weights.TF>=0?'F':'T')+(weights.JP>=0?'P':'J');
  const abs=[Math.abs(weights.EI),Math.abs(weights.SN),Math.abs(weights.TF),Math.abs(weights.JP)];
  const confidence=Math.round((abs.reduce((a,b)=>a+b,0)/(2*qs.length))*100);

  // 次类型（最弱维度反转）
  const dims=['EI','SN','TF','JP'];
  const minDim=dims.sort((a,b)=>Math.abs(weights[a])-Math.abs(weights[b]))[0];
  const sub=mbti.split('');
  const pos={EI:0,SN:1,TF:2,JP:3}[minDim];
  sub[pos]=({E:'I',I:'E',S:'N',N:'S',T:'F',F:'T',J:'P',P:'J'})[sub[pos]];
  const subType=sub.join('');

  const profileMap={
    INTJ:{nick:'建筑师人格',s:'长线规划与结构化思维强。',r:'标准过高时容易延迟启动。',c:'先给结论再讲推导。',l:'高自主、深专注。',j:['产品策略','商业分析','咨询']},
    INTP:{nick:'逻辑学家人格',s:'抽象分析和系统建模能力突出。',r:'易陷入过度思考。',c:'把复杂问题拆成可执行步骤。',l:'保留独立思考时段。',j:['数据分析','研发','研究岗位']},
    ENTJ:{nick:'统帅人格',s:'资源整合与目标推进强。',r:'推进过快易忽略团队体验。',c:'目标清晰+反馈循环。',l:'结果导向、节奏稳定。',j:['管理岗','战略运营','创业']},
    ENTP:{nick:'发明家人格',s:'创新速度快，机会敏感度高。',r:'收尾能力需加强。',c:'每个创意绑定截止时间。',l:'高变化环境+固定复盘。',j:['创新产品','商业策划','增长实验']},
    INFJ:{nick:'引路人人格',s:'洞察深层动机与关系结构。',r:'情绪负担过重。',c:'共情后给清晰边界。',l:'安静稳定、意义导向。',j:['教育咨询','用户研究','顾问']},
    INFP:{nick:'小蝴蝶人格',s:'价值感与表达温度强。',r:'易受外界评价波动。',c:'先明确边界再创作。',l:'自由表达+规律作息。',j:['内容创作','品牌叙事','心理支持类']},
    ENFJ:{nick:'主人公人格',s:'带动团队与赋能他人。',r:'容易忽略自我恢复。',c:'鼓励与标准并行。',l:'合作型、影响力场景。',j:['培训管理','组织发展','品牌主理']},
    ENFP:{nick:'追光者人格',s:'连接资源与激发活力。',r:'方向分散。',c:'创意拆解成三步清单。',l:'多样探索+周期复盘。',j:['新媒体','活动策划','社群增长']},
    ISTJ:{nick:'守护者人格',s:'稳定可靠、执行严谨。',r:'应对变化时惯性较强。',c:'规则先对齐再协作。',l:'稳定节律最适配。',j:['运营保障','审计合规','项目执行']},
    ISFJ:{nick:'照护者人格',s:'细节与服务意识强。',r:'容易过度承担。',c:'先设边界再付出。',l:'温和稳定的人际环境。',j:['客户成功','教育服务','人力支持']},
    ESTJ:{nick:'指挥官人格',s:'组织与流程推进能力强。',r:'效率优先压缩创新。',c:'管理中加入双向反馈。',l:'目标导向高掌控感。',j:['项目管理','组织管理','流程优化']},
    ESFJ:{nick:'协调者人格',s:'维持协作与氛围能力强。',r:'过度在意评价。',c:'角色分工清晰可减压。',l:'互动稳定、关系清晰。',j:['活动运营','用户服务','社群管理']},
    ISTP:{nick:'工匠人格',s:'实战解决问题效率高。',r:'长期规划意识不足。',c:'结果表达同时补背景。',l:'高自由度项目制。',j:['技术支持','工程实施','测试优化']},
    ISFP:{nick:'艺术家人格',s:'审美与感知细腻。',r:'回避冲突影响推进。',c:'把感受转成具体需求。',l:'有美感和节奏感。',j:['视觉设计','内容创作','体验设计']},
    ESTP:{nick:'冒险家人格',s:'临场反应快、执行猛。',r:'冲动决策易返工。',c:'先对齐底线再冲刺。',l:'动态高反馈环境。',j:['销售拓展','商务谈判','增长前线']},
    ESFP:{nick:'表演者人格',s:'感染力强，擅长带动参与。',r:'短期刺激多，长期规划弱。',c:'热情表达外加执行计划。',l:'高互动场景最有能量。',j:['主播主持','品牌传播','活动主理']}
  };

  const zHint={白羊座:'行动力强',金牛座:'稳定耐心',双子座:'表达优势',巨蟹座:'共情细腻',狮子座:'影响力强',处女座:'细节精准',天秤座:'协调平衡',天蝎座:'洞察深入',射手座:'探索驱动',摩羯座:'执行稳健',水瓶座:'创新独立',双鱼座:'感知敏锐'};

  const p=profileMap[mbti];
  document.getElementById('mbti').textContent=mbti;
  document.getElementById('confidence').textContent=`${confidence}%`;
  document.getElementById('zodiacText').textContent=zodiac;
  document.getElementById('subType').textContent=subType;
  document.getElementById('desc').innerHTML=`
    <p><b>人格昵称：</b>${p.nick}</p>
    <p><b>核心优势：</b>${p.s}</p>
    <p><b>成长提醒：</b>${p.r}</p>
    <p><b>沟通建议：</b>${p.c}</p>
    <p><b>理想生活状态：</b>${p.l}</p>
    <p><b>星座补充：</b>${zHint[zodiac]}，可作为你职业风格的加分项。</p>
  `;

  const ul=document.getElementById('jobs'); ul.innerHTML='';
  [...p.j,'结合你的兴趣与经历做二次职业定制'].forEach(j=>{const li=document.createElement('li');li.textContent=j;ul.appendChild(li);});

  quiz.classList.remove('active'); result.classList.add('active');
}
