const destinationButtons = document.querySelectorAll(".filter-button");
const destinationCards = document.querySelectorAll(".destination-card");
const mobileNav = document.querySelector(".mobile-nav");
const navToggle = document.querySelector(".nav-toggle");
const toast = document.querySelector(".toast");

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

destinationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    destinationButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    destinationCards.forEach((card) => {
      const types = card.dataset.type.split(" ");
      const visible = filter === "all" || types.includes(filter);
      card.classList.toggle("hidden", !visible);
    });
  });
});

navToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  document.body.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    mobileNav.classList.remove("open");
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

const recommendations = {
  fusion: {
    small: "推荐：同频地图 + 双人访谈 + 景区轻寻宝。小团队重点是让每个人都被看见，少做大规模竞赛。",
    medium: "推荐：同频地图 + 跨部门混编寻宝 + 价值观共创墙。每组 6-8 人，保证新人和老员工混合。",
    large: "推荐：开场站位破冰 + 分区任务闯关 + 大合影共创。80 人以上要设置小队长和分会场签到。"
  },
  collab: {
    small: "推荐：密室/古镇解谜 + 复盘圆桌。重点观察沟通、分工和决策方式。",
    medium: "推荐：定向任务线 + 资源交换机制 + 复盘看板。适合跨部门互相理解约束条件。",
    large: "推荐：多站点积分赛 + 总控广播 + 分队长同步会。大型团队要把等待时间变成备用互动。"
  },
  energy: {
    small: "推荐：轻徒步挑战 + 目标旗帜 + 夜间感谢卡。适合销售小队强化战斗状态。",
    medium: "推荐：草原旗阵挑战 + 趣味运动会 + 篝火故事会。强氛围但要控制体能差异。",
    large: "推荐：团队运动会 + 颁奖仪式 + 领导点燃目标墙。用仪式感承接业务目标。"
  },
  strategy: {
    small: "推荐：管理层工作坊 + 长城/古镇行走会议 + 决策清单。少娱乐，多输出。",
    medium: "推荐：战略关键词任务 + 小组共创 + 夜间路演。把目标拆成团队行动承诺。",
    large: "推荐：主题大会 + 分论坛共创 + 文化展板。大型战略团建需要会议与活动分层设计。"
  },
  relax: {
    small: "推荐：民宿轻度假 + 手作工坊 + 自由散步。避免把福利团建做成培训。",
    medium: "推荐：湖畔飞盘 + 烧烤 + 音乐休闲。保留 25%-35% 非结构化时间。",
    large: "推荐：海边运动会 + 自由市集 + 晚宴。大型福利型活动要重视餐饮、交通和动线舒适度。"
  }
};

const goalSelect = document.querySelector("#goalSelect");
const sizeSelect = document.querySelector("#sizeSelect");
const recommendation = document.querySelector("#recommendation");

function updateRecommendation() {
  recommendation.textContent = recommendations[goalSelect.value][sizeSelect.value];
}

goalSelect.addEventListener("change", updateRecommendation);
sizeSelect.addEventListener("change", updateRecommendation);
updateRecommendation();

const videoCases = [
  {
    code: "CASE 01",
    title: "怀柔湖畔 1 日破冰团建",
    copy: "30-80 人，环湖定向 + 趣味运动 + 湖畔烧烤。",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=82",
    alt: "团队围坐讨论"
  },
  {
    code: "CASE 02",
    title: "坝上草原 2 天 1 夜激励团建",
    copy: "60-150 人，草原定向 + 旗阵挑战 + 篝火晚会 + 星空复盘。",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=82",
    alt: "开阔草原"
  },
  {
    code: "CASE 03",
    title: "北戴河沙滩运动会",
    copy: "80-200 人，沙滩接力 + 飞盘挑战 + 海边晚宴 + 净滩公益。",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=82",
    alt: "海边沙滩"
  },
  {
    code: "CASE 04",
    title: "古北水镇解谜夜游",
    copy: "20-60 人，古镇任务线 + 长城目标墙 + 管理层共创。",
    image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=1400&q=82",
    alt: "长城"
  }
];

const videoPreview = document.querySelector("#videoPreview");
const videoItems = document.querySelectorAll(".video-item");

function renderVideoCase(index) {
  const item = videoCases[index];
  videoPreview.querySelector("img").src = item.image;
  videoPreview.querySelector("img").alt = item.alt;
  videoPreview.querySelector("span").textContent = item.code;
  videoPreview.querySelector("h3").textContent = item.title;
  videoPreview.querySelector("p").textContent = item.copy;

  videoItems.forEach((button) => button.classList.toggle("active", button.dataset.case === String(index)));
}

videoItems.forEach((button) => {
  button.addEventListener("click", () => renderVideoCase(Number(button.dataset.case)));
});

document.querySelector(".play-button").addEventListener("click", () => {
  showToast("这是案例展示位。接入真实视频后，可在这里播放 MP4 或跳转企业视频链接。");
});

const peopleInput = document.querySelector("#peopleInput");
const daysInput = document.querySelector("#daysInput");
const placeInput = document.querySelector("#placeInput");
const intensityInput = document.querySelector("#intensityInput");
const plannerResult = document.querySelector("#plannerResult");

const placeNames = {
  city: "城市营地 / 酒店",
  near: "北京周边景区",
  grassland: "河北草原",
  sea: "秦皇岛海边"
};

function formatDays(days) {
  if (days === 0.5) return "半天";
  if (days === 1) return "1 天";
  if (days === 2) return "2 天 1 夜";
  return "3 天 2 夜";
}

function estimateBudgetPerPerson(days, place, intensity) {
  const base = {
    city: 260,
    near: 480,
    grassland: 920,
    sea: 980
  }[place];

  const dayFactor = days === 0.5 ? 0.7 : days;
  const intensityFactor = {
    light: 0.92,
    medium: 1,
    high: 1.18
  }[intensity];

  const low = Math.round((base * dayFactor * intensityFactor) / 50) * 50;
  const high = Math.round((low * 1.55) / 50) * 50;
  return [low, high];
}

function updatePlanner() {
  const people = Math.max(8, Number(peopleInput.value || 8));
  const days = Number(daysInput.value);
  const place = placeInput.value;
  const intensity = intensityInput.value;
  const coaches = Math.max(2, Math.ceil(people / 18));
  const logistics = people > 80 ? 2 : 1;
  const [low, high] = estimateBudgetPerPerson(days, place, intensity);

  const risk =
    place === "grassland"
      ? "重点关注长途车程、早晚温差、骑马/越野边界和晚会用火。"
      : place === "sea"
        ? "重点关注旺季房价、潮汐、大风、下海安全和拍摄授权。"
        : place === "near"
          ? "重点关注山区天气、道路拥堵、亲水/高空项目保险和雨备。"
          : "重点关注场地动线、消防疏散、音响投影和餐饮准点。";

  plannerResult.innerHTML = `
    <h3>${people} 人 / ${formatDays(days)} / ${placeNames[place]}</h3>
    <p>建议人员配置：1 名总控、1 名主持、${coaches} 名教练/安全员、${logistics} 名后勤接口，另配摄影摄像按素材需求选择。</p>
    <p>粗略预算：人均约 ${low}-${high} 元。该估算用于前期沟通，不含明显超规格住宿、明星主持、复杂舞美和跨省机票。</p>
    <div class="planner-badges">
      <span>${risk}</span>
      <span>建议预留 10%-15% 机动费用</span>
    </div>
  `;
}

[peopleInput, daysInput, placeInput, intensityInput].forEach((input) => {
  input.addEventListener("input", updatePlanner);
});

updatePlanner();

const checks = document.querySelectorAll('.checklist-grid input[type="checkbox"]');
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");

function updateProgress() {
  const total = checks.length;
  const done = Array.from(checks).filter((check) => check.checked).length;
  progressText.textContent = `${done} / ${total} 已完成`;
  progressBar.style.width = `${total ? (done / total) * 100 : 0}%`;
}

checks.forEach((check) => check.addEventListener("change", updateProgress));
updateProgress();
