const watchlist = [
  {
    code: "5016",
    name: "JX金属",
    price: 1124,
    change: 18,
    changeRate: 1.63,
    range: "1090 - 1138",
    volume: "5.2M",
    note: "原油と連動しやすい。寄り付きと後場の出来高を重点監視。",
  },
  {
    code: "5707",
    name: "東邦亜鉛",
    price: 1832,
    change: -24,
    changeRate: -1.29,
    range: "1810 - 1870",
    volume: "1.1M",
    note: "金属価格と為替が焦点。ドル円の急変に注意。",
  },
];

const highlightContainer = document.getElementById("highlight-cards");
const tableContainer = document.getElementById("watchlist-table");
const lastUpdated = document.getElementById("last-updated");
const refreshBtn = document.getElementById("refresh-btn");

const formatPrice = (value) => `${value.toLocaleString("ja-JP")}円`;

const formatDelta = (value, rate) => {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value} (${sign}${rate}%)`;
};

const buildHighlightCards = () => {
  highlightContainer.innerHTML = watchlist
    .map((item) => {
      const deltaClass = item.change >= 0 ? "positive" : "negative";
      return `
        <article class="stat-card">
          <div class="stat-card__row">
            <strong>${item.code}</strong>
            <span class="pill pill--ghost">${item.name}</span>
          </div>
          <div class="stat-card__row">
            <span class="stat-card__price">${formatPrice(item.price)}</span>
            <span class="stat-card__delta ${deltaClass}">${formatDelta(item.change, item.changeRate)}</span>
          </div>
          <div class="stat-card__row">
            <span class="muted">日中レンジ</span>
            <span>${item.range}</span>
          </div>
        </article>
      `;
    })
    .join("");
};

const buildTable = () => {
  const header = `
    <div class="table__row header">
      <div>銘柄コード</div>
      <div>メモ</div>
      <div>価格</div>
      <div>前日比</div>
      <div>出来高</div>
    </div>
  `;

  const rows = watchlist
    .map((item) => {
      const deltaClass = item.change >= 0 ? "positive" : "negative";
      return `
        <div class="table__row">
          <div><strong>${item.code}</strong><br /><span class="muted">${item.name}</span></div>
          <div>${item.note}</div>
          <div>${formatPrice(item.price)}</div>
          <div class="stat-card__delta ${deltaClass}">${formatDelta(item.change, item.changeRate)}</div>
          <div>${item.volume}</div>
        </div>
      `;
    })
    .join("");

  tableContainer.innerHTML = header + rows;
};

const updateTimestamp = () => {
  const now = new Date();
  lastUpdated.textContent = now.toLocaleString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

const refreshData = () => {
  updateTimestamp();
};

refreshBtn.addEventListener("click", refreshData);

buildHighlightCards();
buildTable();
refreshData();
