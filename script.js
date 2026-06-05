const siteConfig = {
  sessions: [
    {
      number: "2026年度 第1回",
      date: "2026年8月1日（土）",
      theme: "フィジカルアセスメント",
      description: "呼吸療法に必要な観察、評価、臨床判断につながるフィジカルアセスメントを取り上げます。",
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      status: "受付準備中",
      formUrl: "https://forms.gle/mHs9NZZLijcACgr18",
    },
    {
      number: "2026年度 第2回",
      date: "2026年8月2日（日）",
      theme: "コンディショニングとエコー",
      description: "呼吸ケアにおけるコンディショニングと、エコーを活用した評価のポイントを取り上げます。",
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      status: "受付準備中",
      formUrl: "https://forms.gle/XU3vvJTb845mLdPw6",
    },
    {
      number: "2026年度 第3回",
      date: "2026年12月12日（土）",
      theme: "酸素療法とトラブルシューティング",
      description: "酸素療法の実践と、現場で起こりやすいトラブルへの対応を整理します。",
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      status: "受付準備中",
      formUrl: "https://forms.gle/uph3GbWN4kFfK7fS7",
    },
    {
      number: "2026年度 第4回",
      date: "2027年2月13日（土）",
      theme: "人工呼吸器",
      description: "人工呼吸器管理の基礎から、臨床で確認すべき設定や観察項目までを取り上げます。",
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      status: "受付準備中",
      formUrl: "https://forms.gle/VJPg9yB18tazh6te9",
    },
    {
      number: "2026年度 第5回",
      date: "2027年2月14日（日）",
      theme: "集中治療管理中のリハビリテーション",
      description: "集中治療管理中の患者に対するリハビリテーションの評価、介入、連携を取り上げます。",
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      status: "受付準備中",
      formUrl: "https://forms.gle/gLYddYRCdCwudRmF9",
    },
  ],
};

const sessionList = document.querySelector("#sessionList");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

function renderSessions() {
  sessionList.innerHTML = siteConfig.sessions
    .map(
      (session) => `
        <article class="session-card">
          <span class="status">${session.status}</span>
          <div class="session-number">${session.number}</div>
          <div class="session-date">${session.date}</div>
          <h3 class="session-theme">${session.theme}</h3>
          <p>${session.description}</p>
          <div class="session-meta">${session.format}</div>
          <a class="button primary session-entry-link" href="${session.formUrl}" target="_blank" rel="noopener">
            この回に申し込む
          </a>
        </article>
      `,
    )
    .join("");
}

function setupFormLinks() {
  const formLinks = document.querySelectorAll(".session-entry-link");

  formLinks.forEach((link) => {
    if (!link) return;
    link.target = "_blank";
    link.rel = "noopener";
  });
}

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

renderSessions();
setupFormLinks();
