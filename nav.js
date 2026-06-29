// Inject nav into every page
function injectNav() {
  const nav = `
  <nav>
    <a class="nav-brand" href="index.html">
      <div class="nav-brand-dot">AI</div>
      臺北醫學大學 萬芳醫院 負責任AI執行中心
    </a>
    <div class="nav-links">
      <a class="nav-link" href="p1_origin.html"><span class="nl-icon">🏛️</span>成立緣由</a>
      <a class="nav-link" href="p2_intro.html"><span class="nl-icon">🏥</span>中心介紹</a>
      <a class="nav-link" href="p3_org.html"><span class="nl-icon">🗂️</span>組織及辦法</a>
      <a class="nav-link" href="p4_strategy.html"><span class="nl-icon">🎯</span>三大策略</a>
      <a class="nav-link" href="p5_transparency.html"><span class="nl-icon">🔍</span>九大透明性原則</a>
      <a class="nav-link" href="p6_process.html"><span class="nl-icon">📋</span>申請流程</a>
      <a class="nav-link" href="p7_contact.html"><span class="nl-icon">📞</span>聯繫窗口</a>
      <a class="nav-link" href="p8_cases.html"><span class="nl-icon">💡</span>AI實例</a>
      <a class="nav-link" href="p9_centers.html"><span class="nl-icon">🏥</span>兩中心</a>
    </div>
  </nav>`;
  document.body.insertAdjacentHTML('afterbegin', nav);
  // Active highlight
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
}

function injectFooter() {
  const f = `
  <footer>
    <strong>臺北醫學大學 萬芳醫院 負責任AI執行中心</strong><br>
    台北市文山區興隆路三段111號 ｜ 02-2930-7930<br>
    <a href="https://respai.mohw.gov.tw/RAI/mp-209.html">respai.mohw.gov.tw/RAI</a>
    ｜ 本中心依衛生福利部健康台灣深耕計畫設立
  </footer>`;
  document.body.insertAdjacentHTML('beforeend', f);
}

document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
});
