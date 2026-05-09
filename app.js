const dimensions = {
  EI: {
    title: "能量来源",
    left: ["I", "内向"],
    right: ["E", "外向"],
    I: "更稳定地从独处、深度思考和低刺激环境中恢复能量。",
    E: "更稳定地从互动、表达和外部反馈中获得能量。",
  },
  SN: {
    title: "信息处理",
    left: ["S", "感觉"],
    right: ["N", "直觉"],
    S: "更关注具体事实、现实经验和可验证的细节。",
    N: "更关注抽象模式、未来可能和隐藏关联。",
  },
  TF: {
    title: "决策方式",
    left: ["T", "思考"],
    right: ["F", "情感"],
    T: "决策时更重视逻辑、原则和标准一致性。",
    F: "决策时更重视价值、关系影响和人的真实感受。",
  },
  JP: {
    title: "生活态度",
    left: ["J", "判断"],
    right: ["P", "感知"],
    J: "更偏好提前规划、完成闭环和稳定可控的节奏。",
    P: "更偏好保留弹性、顺势调整和开放探索的节奏。",
  },
};

const questionBlocks = {
  EI: [
    ["E", "在连续讨论或协作之后，只要氛围顺畅，我通常会比开始前更有精神。"],
    ["I", "即使一次活动很愉快，结束后我也需要独处一会儿才能恢复到舒服状态。"],
    ["E", "遇到复杂问题时，我常常是一边说一边把思路整理清楚。"],
    ["I", "遇到复杂问题时，我更习惯先独自想明白，再把结论告诉别人。"],
    ["E", "进入一个新环境后，我会比较自然地先和人建立连接。"],
    ["I", "进入一个新环境后，我会先观察氛围，再决定要不要加入谈话。"],
    ["E", "我最容易在和别人来回讨论时产生新想法。"],
    ["I", "我最容易在安静、不被打断的时候产生新想法。"],
    ["E", "外部变化、热闹现场和即时反馈会明显激活我的状态。"],
    ["I", "内部思考、个人体验和稳定节奏会明显激活我的状态。"],
    ["E", "在群体里，我通常愿意较早表达自己的看法。"],
    ["I", "在群体里，我通常会听完更多信息后再表达自己的看法。"],
    ["E", "认识新人对我来说常常是打开状态的过程。"],
    ["I", "认识新人对我来说常常需要消耗一定精力。"],
    ["E", "推进事情时，我喜欢边沟通边校准方向。"],
    ["I", "推进事情时，我喜欢先留出完整时间独立处理。"],
    ["E", "计划卡住时，我倾向于马上找人聊一聊。"],
    ["I", "计划卡住时，我倾向于先查资料或独自梳理。"],
  ],
  SN: [
    ["S", "你更相信亲眼见过、实际验证过的信息。"],
    ["N", "你更相信趋势、模式和未来可能性的线索。"],
    ["S", "听方案时，你最想先知道具体步骤、资源和风险。"],
    ["N", "听方案时，你最想先知道它背后的方向和潜力。"],
    ["S", "你描述事情时，会自然带上时间、地点和细节。"],
    ["N", "你描述事情时，会自然提炼主题、意义和关系。"],
    ["S", "你喜欢例子、样本和可复用流程胜过抽象概念。"],
    ["N", "你喜欢概念、假设和跨领域联想胜过固定流程。"],
    ["S", "你常能注意到别人忽略的实际限制。"],
    ["N", "你常能注意到别人忽略的潜在机会。"],
    ["S", "面对新任务，你会先问现在手上有什么。"],
    ["N", "面对新任务，你会先想它最终可以变成什么。"],
    ["S", "稳定有效的方法会让你安心。"],
    ["N", "有探索空间的方法会让你兴奋。"],
    ["S", "你判断一个想法好不好，会先看能否落地。"],
    ["N", "你判断一个想法好不好，会先看是否有启发。"],
    ["S", "你更擅长把模糊要求整理成实际清单。"],
    ["N", "你更擅长从零散信息中看见整体图景。"],
  ],
  TF: [
    ["T", "冲突中，你会先区分事实、推论和情绪。"],
    ["F", "冲突中，你会先照顾双方是否感到被理解。"],
    ["T", "如果反馈有价值，你能接受它表达得比较直接。"],
    ["F", "即使反馈有价值，你也希望它以尊重的方式说出。"],
    ["T", "你做决定时，更担心标准不清导致结果失真。"],
    ["F", "你做决定时，更担心忽略处境导致关系受伤。"],
    ["T", "你容易快速发现方案中的逻辑漏洞。"],
    ["F", "你容易快速察觉团队中的情绪暗流。"],
    ["T", "你欣赏冷静、客观、边界清楚的人。"],
    ["F", "你欣赏真诚、体贴、愿意共情的人。"],
    ["T", "必要时，你愿意为了效率做出不太讨喜的决定。"],
    ["F", "必要时，你愿意为了关系多花时间沟通和解释。"],
    ["T", "你更容易被清晰论证说服。"],
    ["F", "你更容易被真实动机和价值感说服。"],
    ["T", "你倾向于用规则和原则维护公平。"],
    ["F", "你倾向于用体谅和协商维护公平。"],
    ["T", "你认为问题解决了，情绪通常会慢慢跟上。"],
    ["F", "你认为情绪被接住后，问题才更容易解决。"],
  ],
  JP: [
    ["J", "你喜欢在开始前明确目标、时间表和交付标准。"],
    ["P", "你喜欢先开始探索，再根据反馈调整路径。"],
    ["J", "待办事项完成后，你才更能安心休息。"],
    ["P", "保留一些未定空间，会让你觉得生活更有弹性。"],
    ["J", "临近截止日期才动手会让你明显焦虑。"],
    ["P", "临近截止日期时，你可能进入更集中的状态。"],
    ["J", "旅行前，你通常会查好路线、预算和备选方案。"],
    ["P", "旅行中，你喜欢根据现场感受临时改变安排。"],
    ["J", "你不喜欢会议结束后仍没有结论或负责人。"],
    ["P", "你能接受会议先保留多个选项继续观察。"],
    ["J", "清晰规则和流程会让你更有安全感。"],
    ["P", "过早固定规则和流程会让你觉得受限。"],
    ["J", "你常主动把混乱局面整理出秩序。"],
    ["P", "你常能在变化局面里找到新机会。"],
    ["J", "你偏好可预测、可追踪、可复盘的节奏。"],
    ["P", "你偏好灵活、开放、能随机应变的节奏。"],
    ["J", "你喜欢事情有明确收尾。"],
    ["P", "你能接受事情暂时处在开放状态。"],
  ],
};

const questions = Object.entries(questionBlocks).flatMap(([dim, items]) =>
  items.map(([pole, text]) => ({ dim, pole, text })),
);

const typeProfiles = {
  ISTJ: ["检查型人格", "稳定、可靠、重视职责。你倾向于用事实和经验建立秩序，擅长把复杂任务落到清晰步骤。"],
  ISFJ: ["守护型人格", "温和、细致、有责任心。你能敏锐照顾现实需求，也愿意为重要的人和事持续投入。"],
  INFJ: ["洞察型人格", "洞察力强、重视意义与长期价值。你常能看见人的潜力，并希望把理想变成真实改变。"],
  INTJ: ["策划型人格", "独立、战略性强、喜欢系统优化。你常从整体结构出发，寻找更聪明、更有效的路径。"],
  ISTP: ["工匠型人格", "冷静、务实、擅长现场解决问题。你喜欢理解系统如何运作，并用最简洁的方法处理现实挑战。"],
  ISFP: ["探索型人格", "敏感、真诚、重视个人体验。你倾向于按自己的节奏生活，也能发现细微而真实的美感。"],
  INFP: ["调停型人格", "理想主义、内在价值感强。你关心真实、善意和意义，常在文字、创意或助人中表达自己。"],
  INTP: ["思想型人格", "好奇、分析性强、喜欢追问原理。你享受探索概念之间的关系，也擅长拆解复杂问题。"],
  ESTP: ["行动型人格", "直接、灵活、享受真实情境中的挑战。你擅长抓住机会，也能用行动快速验证判断。"],
  ESFP: ["表现型人格", "热情、自然、喜欢和世界保持鲜活互动。你能带动气氛，也重视当下真实的快乐和连接。"],
  ENFP: ["激发型人格", "热情、富有想象力、善于连接人和想法。你常被可能性点燃，并乐于鼓励别人探索自己。"],
  ENTP: ["辩论型人格", "机敏、好奇、喜欢挑战既有框架。你擅长提出新角度，并能在讨论中迅速迭代想法。"],
  ESTJ: ["管理型人格", "务实、果断、重视效率和规则。你擅长组织资源、推动结果，也倾向于用明确标准衡量进展。"],
  ESFJ: ["协调型人格", "友善、负责、重视归属感。你擅长协调人际与现实事务，愿意让身边环境更稳定舒适。"],
  ENFJ: ["引导型人格", "富有感染力、关注成长与共同目标。你擅长看见人的需要，也愿意组织大家向更好的方向前进。"],
  ENTJ: ["指挥型人格", "果断、战略性强、天然关注效率与目标。你擅长搭建系统、分配资源，并推动愿景成形。"],
};

const reportSections = {
  growth: {
    label: "成长建议",
    title: "个人自我探索",
    text: "不要只把结果看成四个字母。更值得关注的是哪些维度清晰、哪些维度接近平衡。清晰维度可以作为稳定优势使用，边界维度则适合结合场景理解，不必强行归类。",
  },
  stress: {
    label: "压力反应",
    title: "压力下的常见模式",
    text: "当任务密度、关系压力或不确定性升高时，你可能会过度依赖最熟悉的偏好。建议提前识别能量消耗点，并用小步复盘减少情绪化或僵化反应。",
  },
  career: {
    label: "职业匹配",
    title: "岗位偏好",
    text: "职业选择不只看兴趣，也要看信息处理、协作节奏和决策方式是否匹配岗位核心要求。把你的强倾向用于高频工作，把弱倾向交给流程、工具或伙伴补足。",
  },
  team: {
    label: "人际关系",
    title: "沟通盲区",
    text: "你觉得自然的沟通方式，别人未必会自动理解。外向与内向、思考与情感的差异尤其容易产生误读。把意图说清楚，比期待对方猜到更可靠。",
  },
};

const scaleOptions = [
  { icon: "×", label: "非常不像我", value: -2 },
  { icon: "−", label: "比较不像我", value: -1 },
  { icon: "·", label: "不确定 / 看情况", value: 0 },
  { icon: "+", label: "比较像我", value: 1 },
  { icon: "✓", label: "非常像我", value: 2 },
];

const state = {
  current: 0,
  answers: Array(questions.length).fill(null),
  activeTab: "growth",
};

const intro = document.querySelector("#intro");
const testPanel = document.querySelector("#testPanel");
const resultPanel = document.querySelector("#resultPanel");
const questionText = document.querySelector("#questionText");
const progressLabel = document.querySelector("#progressLabel");
const progressFill = document.querySelector("#progressFill");
const percentLabel = document.querySelector("#percentLabel");
const scale = document.querySelector("#scale");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const resetBtn = document.querySelector("#resetBtn");
const startBtn = document.querySelector("#startBtn");
const fullBtn = document.querySelector("#fullBtn");
const sampleBtn = document.querySelector("#sampleBtn");
const retakeBtn = document.querySelector("#retakeBtn");

function showView(view) {
  intro.classList.toggle("hidden", view !== "intro");
  testPanel.classList.toggle("hidden", view !== "test");
  resultPanel.classList.toggle("hidden", view !== "result");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = questions[state.current];
  const answered = state.answers.filter((answer) => answer !== null).length;
  const percent = Math.round((answered / questions.length) * 100);

  progressLabel.textContent = `问题 ${state.current + 1}/${questions.length}`;
  questionText.textContent = question.text;
  progressFill.style.width = `${percent}%`;
  percentLabel.textContent = `${percent}%`;
  prevBtn.disabled = state.current === 0;
  nextBtn.textContent = state.current === questions.length - 1 ? "生成报告" : "下一题";
  nextBtn.disabled = state.answers[state.current] === null;

  scale.innerHTML = "";
  scaleOptions.forEach((option, index) => {
    const id = `q${state.current}-o${index}`;
    const label = document.createElement("label");
    label.className = "option";
    if (state.answers[state.current] === option.value) label.classList.add("is-selected");
    label.innerHTML = `
      <input type="radio" name="answer" id="${id}" value="${option.value}" ${
        state.answers[state.current] === option.value ? "checked" : ""
      }>
      <span class="option-mark">${option.icon}</span>
      <span>${option.label}</span>
    `;
    label.addEventListener("change", () => {
      state.answers[state.current] = option.value;
      renderQuestion();
      if (state.current < questions.length - 1) {
        window.setTimeout(() => {
          state.current += 1;
          renderQuestion();
        }, 180);
      }
    });
    scale.appendChild(label);
  });
}

function getScores() {
  const scores = {
    EI: { E: 0, I: 0 },
    SN: { S: 0, N: 0 },
    TF: { T: 0, F: 0 },
    JP: { J: 0, P: 0 },
  };

  questions.forEach((question, index) => {
    const answer = state.answers[index] ?? 0;
    const [left, right] = question.dim.split("");
    const opposite = question.pole === left ? right : left;
    scores[question.dim][question.pole] += Math.max(answer, 0);
    scores[question.dim][opposite] += Math.max(-answer, 0);
  });

  return scores;
}

function resultFromScores(scores) {
  return ["EI", "SN", "TF", "JP"]
    .map((dim) => {
      const [left, right] = dim.split("");
      return scores[dim][left] >= scores[dim][right] ? left : right;
    })
    .join("");
}

function clarityFor(dimScore) {
  const values = Object.values(dimScore);
  const total = values[0] + values[1] || 1;
  return Math.round((Math.abs(values[0] - values[1]) / total) * 100);
}

function confidenceLabel(clarity) {
  if (clarity >= 70) return "高";
  if (clarity >= 48) return "中高";
  if (clarity >= 28) return "中";
  return "低";
}

function variantFromAnswers() {
  const decisive = state.answers.filter((answer) => Math.abs(answer ?? 0) === 2).length;
  const neutral = state.answers.filter((answer) => answer === 0).length;
  return decisive >= neutral + 8 ? "A" : "T";
}

function renderTabs() {
  const tabs = document.querySelector("#reportTabs");
  const copy = document.querySelector("#reportCopy");
  tabs.innerHTML = "";
  Object.entries(reportSections).forEach(([key, section]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `tab-button${state.activeTab === key ? " is-active" : ""}`;
    button.textContent = section.label;
    button.addEventListener("click", () => {
      state.activeTab = key;
      renderTabs();
    });
    tabs.appendChild(button);
  });

  const section = reportSections[state.activeTab];
  copy.innerHTML = `
    <div class="insight">
      <h4>${section.title}</h4>
      <p>${section.text}</p>
    </div>
  `;
}

function renderResult(forcedType) {
  const scores = getScores();
  const type = forcedType || resultFromScores(scores);
  const variant = variantFromAnswers();
  const [name, summary] = typeProfiles[type];

  document.querySelector("#typeCode").textContent = `${type}-${variant}`;
  document.querySelector("#typeName").textContent = `${name} · ${type.split("").join(" / ")}`;
  document.querySelector("#typeSummary").textContent = summary;

  const bars = document.querySelector("#bars");
  bars.innerHTML = "";
  ["EI", "SN", "TF", "JP"].forEach((dim) => {
    const meta = dimensions[dim];
    const [leftCode, leftName] = meta.left;
    const [rightCode, rightName] = meta.right;
    const total = scores[dim][leftCode] + scores[dim][rightCode] || 1;
    const leftPercent = Math.round((scores[dim][leftCode] / total) * 100);
    const selected = leftPercent >= 50 ? leftCode : rightCode;
    const selectedName = selected === leftCode ? leftName : rightName;
    const clarity = clarityFor(scores[dim]);
    const row = document.createElement("div");
    row.className = "dimension";
    row.innerHTML = `
      <div class="dimension-top">
        <span>${meta.title} ${selected}-${selectedName}倾向</span>
        <span>清晰度 ${clarity} · 置信度 ${confidenceLabel(clarity)}</span>
      </div>
      <div class="bar-track"><div class="bar-fill" style="width:${leftPercent}%"></div></div>
      <div class="bar-ends"><span>${leftName}（${leftCode}）</span><span>${rightName}（${rightCode}）</span></div>
      <p class="dimension-desc">${meta[selected]}</p>
    `;
    bars.appendChild(row);
  });

  renderTabs();
  showView("result");
}

function resetTest() {
  state.current = 0;
  state.answers = Array(questions.length).fill(null);
  state.activeTab = "growth";
  renderQuestion();
  showView("test");
}

startBtn.addEventListener("click", resetTest);
fullBtn.addEventListener("click", () => {
  alert("本地版当前提供标准版 72 题；完整版入口已按官网结构保留。");
});
sampleBtn.addEventListener("click", () => {
  state.answers = questions.map((question) => (["I", "N", "F", "J"].includes(question.pole) ? 2 : -1));
  state.activeTab = "growth";
  renderResult("INFJ");
});
retakeBtn.addEventListener("click", resetTest);
resetBtn.addEventListener("click", resetTest);

prevBtn.addEventListener("click", () => {
  if (state.current > 0) {
    state.current -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (state.answers[state.current] === null) return;
  if (state.current < questions.length - 1) {
    state.current += 1;
    renderQuestion();
    return;
  }
  renderResult();
});
