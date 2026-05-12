const topups = [
  { date: '02/04/2026', amount: 500_000_000, note: 'Nạp đợt 1' },
  { date: '14/04/2026', amount: 150_000_000, note: 'Nạp bổ sung' },
  { date: '16/04/2026', amount: 150_000_000, note: 'Nạp bổ sung' },
  { date: '22/04/2026', amount: 125_000_000, note: 'Nạp bổ sung' },
  { date: '24/04/2026', amount: 225_000_000, note: 'Nạp cuối tháng' },
];

const accounts = [
  ['BVNA 30', '677188693114422', 116_163_550, 11_616_355, 127_779_905, 3_484_907, 259_044_717],
  ['BVNA 34', '830892931997809', 58_130_933, 5_813_093, 63_944_026, 1_743_928, 129_631_981],
  ['BVNA 35', '373027735492222', 487_360_071, 48_736_007, 536_096_078, 14_620_802, 1_086_812_958],
  ['BVNA 39', '755102813215967', 427_648_379, 42_764_838, 470_413_217, 12_829_451, 953_655_885],
];

const summary = {
  month: 'Tháng 04/2026',
  customer: 'Bác Sỹ Khải',
  previousBalance: 3_842_595,
  totalTopup: 1_150_000_000,
  totalAvailable: 1_153_842_595,
  totalSpend: 1_089_302_933,
  taxRate: 10,
  totalTax: 108_930_293,
  totalFee: 32_679_088,
  balanceBeforeFee: -44_390_631,
  finalBalance: -77_069_719,
};

const currency = new Intl.NumberFormat('vi-VN');
const money = (value) => `${currency.format(value)} ₫`;
const icon = (name) => `<span class="icon" aria-hidden="true">${name}</span>`;

const accountTotals = accounts.reduce(
  (totals, row) => totals.map((total, index) => total + row[index + 2]),
  [0, 0, 0, 0, 0],
);

const statCards = [
  ['💼', 'Tồn tháng trước', money(summary.previousBalance), 'Tồn T3', ''],
  ['⬇️', 'Tổng nạp tháng này', money(summary.totalTopup), `${topups.length} lần nạp`, 'good'],
  ['📊', 'Tổng chạy FB', money(summary.totalSpend), 'Tổng chi tiêu ads', 'blue'],
  ['🛡️', 'Thuế 10%', money(summary.totalTax), 'Theo tổng chạy', ''],
  ['💳', 'Phí thuê tài khoản', money(summary.totalFee), 'Tạm tính 3%', ''],
  ['⚠️', 'Còn thực tế', money(summary.finalBalance), 'Đã trừ phí', 'danger'],
];

const app = document.querySelector('#root');

app.innerHTML = `
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">${icon('💼')}</div>
        <div>
          <strong>Topup Control</strong>
          <span>Google Stitch ready</span>
        </div>
      </div>

      <nav>
        <a class="active" href="#dashboard">${icon('📌')} Tổng quan</a>
        <a href="#topups">${icon('⬇️')} Tiền nạp</a>
        <a href="#accounts">${icon('💵')} Tài khoản Ads</a>
        <a href="#reports">${icon('📄')} Báo cáo tháng</a>
        <a href="#settings">${icon('⚙️')} Cài đặt</a>
      </nav>

      <section class="stitch-card">
        <div class="stitch-card__top">${icon('✨')} <span>Stitch MCP</span></div>
        <p>Sẵn sàng nối Google Stitch/MCP khi endpoint được cấu hình.</p>
        <button>Kết nối Google</button>
      </section>
    </aside>

    <main>
      <header class="topbar">
        <div>
          <p class="eyebrow">Quản lý tiền nạp & chi tiêu quảng cáo</p>
          <h1>${summary.month} · ${summary.customer}</h1>
        </div>
        <div class="topbar-actions">
          <label class="search-box">
            ${icon('🔎')}
            <input placeholder="Tìm khách, tài khoản, giao dịch..." />
          </label>
          <button class="secondary">${icon('📥')} Xuất Excel</button>
          <button>${icon('➕')} Thêm nạp tiền</button>
        </div>
      </header>

      <section class="status-strip">
        <div>${icon('✅')} <span>Dữ liệu tháng 04/2026 đã được nhập mẫu từ sheet hiện tại</span></div>
        <div>${icon('⏱️')} <span>Report cuối tháng: chờ chốt</span></div>
        <div class="warning">${icon('⚠️')} <span>Khách đang âm trước phí ${money(summary.balanceBeforeFee)}</span></div>
      </section>

      <section class="stats-grid" id="dashboard">
        ${statCards.map(([emoji, label, value, helper, tone]) => `
          <article class="stat-card ${tone}">
            <div class="stat-icon">${icon(emoji)}</div>
            <div>
              <p>${label}</p>
              <strong>${value}</strong>
              <span>${helper}</span>
            </div>
          </article>
        `).join('')}
      </section>

      <section class="content-grid">
        <article class="panel" id="topups">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Lịch sử nạp</p>
              <h2>${summary.customer}</h2>
            </div>
            <button class="ghost">${icon('➕')} Ghi nhận nạp</button>
          </div>
          <div class="timeline">
            ${topups.map((item) => `
              <div class="timeline-item">
                <div class="timeline-date">${icon('📅')} ${item.date}</div>
                <div>
                  <strong>${money(item.amount)}</strong>
                  <span>${item.note}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </article>

        <article class="panel summary-panel" id="reports">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Tổng hợp tháng</p>
              <h2>Đối soát nhanh</h2>
            </div>
            <span class="pill">Preview report</span>
          </div>
          <dl>
            <div><dt>Tổng khả dụng</dt><dd>${money(summary.totalAvailable)}</dd></div>
            <div><dt>Tổng chạy FB</dt><dd>- ${money(summary.totalSpend)}</dd></div>
            <div><dt>Thuế ${summary.taxRate}%</dt><dd>- ${money(summary.totalTax)}</dd></div>
            <div class="highlight"><dt>Còn trước phí</dt><dd>${money(summary.balanceBeforeFee)}</dd></div>
            <div><dt>Phí thuê tài khoản</dt><dd>- ${money(summary.totalFee)}</dd></div>
            <div class="danger-row"><dt>Còn thực tế</dt><dd>${money(summary.finalBalance)}</dd></div>
          </dl>
        </article>
      </section>

      <section class="panel table-panel" id="accounts">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Chi tiết tài khoản quảng cáo</p>
            <h2>Report ${summary.month}</h2>
          </div>
          <div class="table-actions">
            <button class="secondary">${icon('📄')} Import Sheet</button>
            <button>${icon('📥')} Xuất report</button>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tên tài khoản</th>
                <th>ID tài khoản</th>
                <th>Chi tiêu</th>
                <th>Thuế nhà thầu</th>
                <th>Tổng tiêu + thuế</th>
                <th>Phí thuê TK</th>
                <th>Tổng</th>
              </tr>
            </thead>
            <tbody>
              ${accounts.map(([name, id, spend, tax, totalWithTax, fee, total]) => `
                <tr>
                  <td><strong>${name}</strong></td>
                  <td>${id}</td>
                  <td>${money(spend)}</td>
                  <td>${money(tax)}</td>
                  <td>${money(totalWithTax)}</td>
                  <td>${money(fee)}</td>
                  <td>${money(total)}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2">Tổng</td>
                <td>${money(accountTotals[0])}</td>
                <td>${money(accountTotals[1])}</td>
                <td>${money(accountTotals[2])}</td>
                <td>${money(accountTotals[3])}</td>
                <td>${money(accountTotals[4])}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </main>
  </div>
`;
