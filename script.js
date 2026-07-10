const siteConfig = {
  sessions: [
    {
      number: "2026年度 第1回",
      date: "2026年8月1日（土）",
      eventDate: "2026-08-01",
      theme: "フィジカルアセスメント",
      description: "呼吸療法に必要な観察、評価、臨床判断につながるフィジカルアセスメントを取り上げます。",
      speakers: [
        "堀 竜次｜森ノ宮医療大学 総合リハビリテーション学部 理学療法学科 理学療法士",
        "河村 知範｜森ノ宮医療大学 総合リハビリテーション学部 理学療法学科 理学療法士",
        "中村 孝人｜西和医療センター 医師",
      ],
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      formUrl: "https://forms.gle/mHs9NZZLijcACgr18",
      detailUrl: "lecture-files/session-01.pdf",
    },
    {
      number: "2026年度 第2回",
      date: "2026年8月2日（日）",
      eventDate: "2026-08-02",
      theme: "コンディショニングとエコー",
      description: "呼吸ケアにおけるコンディショニングと、エコーを活用した評価のポイントを取り上げます。",
      speakers: [
        "堀 竜次｜森ノ宮医療大学 総合リハビリテーション学部 理学療法学科 理学療法士",
        "嶋崎 勇介｜三重大学医学部付属病院 理学療法士",
      ],
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      formUrl: "https://forms.gle/XU3vvJTb845mLdPw6",
      detailUrl: "lecture-files/session-02.pdf",
    },
    {
      number: "2026年度 第3回",
      date: "2026年12月12日（土）",
      eventDate: "2026-12-12",
      theme: "酸素療法とトラブルシューティング",
      description: "酸素療法の実践と、現場で起こりやすいトラブルへの対応を整理します。",
      speakers: [
        "藤江 建朗｜森ノ宮医療大学 医療技術学部 臨床工学技士",
        "布江田 友理｜森ノ宮医療大学 医療技術学部 臨床工学技士",
        "玉元 由香莉｜大阪暁明館 臨床工学部 臨床工学技士",
        "堀 竜次｜森ノ宮医療大学 総合リハビリテーション学部 理学療法士",
      ],
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      formUrl: "https://forms.gle/uph3GbWN4kFfK7fS7",
      detailUrl: "lecture-files/session-03.jpg",
    },
    {
      number: "2026年度 第4回",
      date: "2027年2月13日（土）",
      eventDate: "2027-02-13",
      theme: "人工呼吸器",
      description: "人工呼吸器管理の基礎から、臨床で確認すべき設定や観察項目までを取り上げます。",
      speakers: [
        "藤江 建朗｜森ノ宮医療大学 医療技術学部 臨床工学技士",
        "布江田 友理｜森ノ宮医療大学 医療技術学部 臨床工学技士",
        "玉元 由香莉｜大阪暁明館 臨床工学部 臨床工学技士",
        "花岡 正志｜神戸大学医学部附属病院 医療技術部 臨床工学技士",
        "堀 竜次｜森ノ宮医療大学 総合リハビリテーション学部 理学療法士",
      ],
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      formUrl: "https://forms.gle/VJPg9yB18tazh6te9",
      detailUrl: "lecture-files/session-04.html",
    },
    {
      number: "2026年度 第5回",
      date: "2027年2月14日（日）",
      eventDate: "2027-02-14",
      theme: "集中治療管理中のリハビリテーション",
      description: "集中治療管理中の患者に対するリハビリテーションの評価、介入、連携を取り上げます。",
      speakers: [
        "堀 竜次｜森ノ宮医療大学 総合リハビリテーション学部 理学療法士",
        "水澤 裕貴｜近畿大学病院 理学療法士",
        "木本 祐太｜近畿大学病院 理学療法士",
        "藤江 建朗｜森ノ宮医療大学 医療技術学部 臨床工学技士",
        "布江田 友理｜森ノ宮医療大学 医療技術学部 臨床工学技士",
      ],
      format: "対面開催｜森ノ宮医療大学｜3学会合同呼吸療法認定士更新点数 25点取得可能",
      formUrl: "https://forms.gle/gLYddYRCdCwudRmF9",
      detailUrl: "lecture-files/session-05.jpg",
    },
  ],
};

const sessionList = document.querySelector("#sessionList");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

function getSessionStatus(eventDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sessionDate = new Date(`${eventDate}T00:00:00`);
  return today > sessionDate ? "開催終了" : "受付中";
}

function renderSpeakers(speakers) {
  return `
    <div class="session-speakers">
      <div class="session-speakers-title">講師</div>
      <ul>
        ${speakers.map((speaker) => `<li>${speaker}</li>`).join("")}
      </ul>
    </div>
  `;
}

function renderSessions() {
  sessionList.innerHTML = siteConfig.sessions
    .map(
      (session) => `
        <article class="session-card">
          <span class="status">${getSessionStatus(session.eventDate)}</span>
          <div class="session-number">${session.number}</div>
          <div class="session-date">${session.date}</div>
          <h3 class="session-theme">${session.theme}</h3>
          <p>${session.description}</p>
          ${renderSpeakers(session.speakers)}
          <div class="session-meta">${session.format}</div>
          <div class="session-actions">
            <a class="button secondary session-detail-link" href="${session.detailUrl}" target="_blank" rel="noopener">
              講義内容を見る
            </a>
            <a class="button primary session-entry-link" href="${session.formUrl}" target="_blank" rel="noopener">
              この回に申し込む
            </a>
          </div>
        </article>
      `,
    )
    .join("");
}

function setupFormLinks() {
  const externalLinks = document.querySelectorAll(".session-entry-link, .session-detail-link");

  externalLinks.forEach((link) => {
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
