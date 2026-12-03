/**
 * ONE ERA KINERA — Architectural Monograph Application Logic
 * Pure Vanilla JavaScript (ES6+)
 */

(function () {
  'use strict';

  /* ── 1. PROJECT DATA & INVENTORY ────────────────────────── */
  const PROJECT_DATA = {
    units: [
      {
        id: 'TH-01',
        name: 'Nhà Phố Townhouse Central 5x16',
        category: 'townhouse',
        zone: 'Central District',
        zoneCode: 'central',
        price: 'Từ 6,86 Tỷ',
        priceNum: 6860000000,
        area: '80 m²',
        usableArea: '178,6 m²',
        specs: '1 Trệt 2 Lầu • 3 Phòng Ngủ + Phòng Đa Năng • Gara Ô tô',
        image: 'img/banner/mau-nha-townhouse-one-era.webp',
        width: 1191,
        height: 670,
        status: 'Mở Đợt 1',
        tag: 'Giá F0'
      },
      {
        id: 'TH-02',
        name: 'Nhà Phố Townhouse Central 6x16',
        category: 'townhouse',
        zone: 'Central District',
        zoneCode: 'central',
        price: 'Từ 8,2 Tỷ',
        priceNum: 8200000000,
        area: '96 m²',
        usableArea: '220,1 m²',
        specs: '1 Trệt 1 Lửng 2 Lầu • Mặt Tiền 6m',
        image: 'img/banner/mau-nha-townhouse-one-era.webp',
        width: 1191,
        height: 670,
        status: 'Mở Đợt 1',
        tag: 'Ưu Đãi 12%'
      },
      {
        id: 'TH-03',
        name: 'Nhà Phố Townhouse Central 6x18',
        category: 'townhouse',
        zone: 'Central District',
        zoneCode: 'central',
        price: 'Từ 9,5 Tỷ',
        priceNum: 9500000000,
        area: '108 m²',
        usableArea: '249,6 m²',
        specs: '1 Trệt 1 Lửng 2 Lầu • Ban Công Panorama',
        image: 'img/banner/one-era-1.jpg',
        width: 1122,
        height: 1374,
        status: 'Booking',
        tag: 'Hot Pick'
      },
      {
        id: 'SH-01',
        name: 'Shophouse Thương Mại Central 5x18',
        category: 'shophouse',
        zone: 'Central District',
        zoneCode: 'central',
        price: 'Từ 11,2 Tỷ',
        priceNum: 11200000000,
        area: '90 m²',
        usableArea: '238,2 m²',
        specs: '1 Trệt 1 Lửng 2 Lầu • Mặt Tiền Phố Đi Bộ',
        image: 'img/banner/one-era-kinera-2.jpg',
        width: 1920,
        height: 740,
        status: 'Mở Đợt 1',
        tag: 'Kinh Doanh'
      },
      {
        id: 'SH-02',
        name: 'Shophouse Đại Lộ Gateway 6x23',
        category: 'shophouse',
        zone: 'The Gateway',
        zoneCode: 'gateway',
        price: 'Từ 19 Tỷ',
        priceNum: 19000000000,
        area: '138 m²',
        usableArea: '~340 m²',
        specs: '2 Mặt Tiền • 1 Trệt 1 Lửng 2 Lầu',
        image: 'img/banner/du-an-one-era-mot-the-gioi.jpg',
        width: 1600,
        height: 823,
        status: 'Đặc Quyền',
        tag: 'Biểu Tượng'
      },
      {
        id: 'VL-01',
        name: 'Biệt Thự Song Lập Parkside 10x20',
        category: 'villa',
        zone: 'Parkside Residence',
        zoneCode: 'parkside',
        price: 'Liên Hệ Báo Giá',
        priceNum: 18500000000,
        area: '200 m²',
        usableArea: '420 m²',
        specs: '1 Trệt 2 Lầu • Hồ Bơi Riêng • View Kênh Đào',
        image: 'img/banner/one-era-59-1536x864.jpg',
        width: 1536,
        height: 864,
        status: 'Sắp Ra Mắt',
        tag: 'Sinh Thái'
      },
      {
        id: 'VL-02',
        name: 'Dinh Thự Đơn Lập Parkside Signature',
        category: 'villa',
        zone: 'Parkside Residence',
        zoneCode: 'parkside',
        price: 'Liên Hệ Báo Giá',
        priceNum: 28000000000,
        area: '350 m²',
        usableArea: '650 m²',
        specs: 'Compound Khép Kín • Sân Vườn Nhiệt Đới • View Công Viên',
        image: 'img/banner/one-era-66-1024x576.jpg',
        width: 1024,
        height: 576,
        status: 'Nhận Đăng Ký',
        tag: 'VIP'
      },
      {
        id: 'AP-01',
        name: 'Căn Hộ Chuyên Gia Expat 2PN Suite',
        category: 'apartment',
        zone: 'Expat Residence',
        zoneCode: 'expat',
        price: 'Từ 2,8 Tỷ',
        priceNum: 2800000000,
        area: '68 m²',
        usableArea: '68 m²',
        specs: '2PN + 2WC • Ban Công Đông Nam • Bàn Giao Cao Cấp',
        image: 'img/banner/one-era-1.jpg',
        width: 1122,
        height: 1374,
        status: 'Giai Đoạn 2',
        tag: 'Cho Thuê Cao'
      }
    ],

    faqs: [
      {
        q: 'Dự án One Era Kinera có vị trí chính xác ở đâu và pháp lý hiện tại như thế nào?',
        a: 'One Era Kinera (Khu đô thị Một Thế Giới – The One World) sở hữu quỹ đất gần 50ha tại phường Thuận Giao, TP. Thuận An, ngay cửa ngõ Đông Bắc TP.HCM. Dự án trải dài trên 3 mặt tiền đại lộ huyết mạch: Quốc lộ 13 (Đại lộ Bình Dương), Nguyễn Thị Minh Khai và đường Vành Đai 3. Về pháp lý, dự án đã hoàn thiện 100% các thủ tục quan trọng nhất: Quyết định giao đất, Chấp thuận chủ trương đầu tư, Phê duyệt quy hoạch chi tiết 1/500, Giấy phép xây dựng hạ tầng kỹ thuật (3874/GPXD) và văn bản miễn giấy phép xây dựng cho nhà thấp tầng Thành phần 1 (16809/SXD-QLXDCT).'
      },
      {
        q: 'Chủ đầu tư và các đối tác quốc tế phát triển One Era là ai?',
        a: 'Dự án do Công ty CP Đầu tư và Phát triển Kim Oanh TP.HCM (thuộc Tập đoàn Kim Oanh Group, nắm 51% cổ phần) hợp tác cùng đối tác phát triển bất động sản quốc tế hàng đầu LONGFOR. Thương hiệu phát triển dự án là KINERA. Ngoài ra, dự án có sự tham gia của các tập đoàn danh tiếng từ Nhật Bản như Sumitomo Forestry, Kumagai Gumi và tập đoàn viễn thông hàng đầu NTT.'
      },
      {
        q: 'Chính sách thanh toán và ưu đãi ngân hàng cho đợt 1 (Central District) ra sao?',
        a: 'Khách hàng mua đợt 1 chỉ cần chuẩn bị 15% vốn tự có cho đến khi nhận nhà. Ngân hàng hỗ trợ vay tới 70% giá trị hợp đồng. Chủ đầu tư hỗ trợ lãi suất 0% trong 24 tháng (hoặc tới khi nhận nhà, áp dụng 100 căn đầu tiên), sau đó duy trì mức lãi suất ưu đãi cố định 6.9%/năm trong 12 tháng tiếp theo. Khách hàng chọn phương thức thanh toán nhanh bằng vốn tự có được hưởng chiết khấu trực tiếp từ 4% đến 12%.'
      },
      {
        q: 'Quy mô và các dòng sản phẩm bất động sản tại One Era gồm những gì?',
        a: 'Tổng diện tích dự án là 49.5ha với vốn đầu tư hơn 1 tỷ USD (~26.500 tỷ đồng), mật độ xây dựng chỉ 25%, dành tới 75% cho không gian xanh, mặt nước và tiện ích. Tổng sản phẩm gồm 4.039 căn được chia thành 4 phân khu: The Gateway (tòa Landmark Moon Tower, shophouse đại lộ, căn hộ), Central District (nhà phố thương mại Townhouse và Shophouse trung tâm), Parkside Residence (biệt thự compound sinh thái biệt lập dọc kênh đào) và Expat Residence (căn hộ chuẩn quốc tế cho chuyên gia).'
      },
      {
        q: 'Hệ thống tiện ích nội khu của One Era có gì nổi bật so với các dự án khác?',
        a: 'One Era là đại đô thị "all-in-one" tiên phong tại khu vực sở hữu: Đại siêu thị AEON Mall Center quy mô lớn ngay trong lòng dự án, Tháp đôi Landmark Moon Tower 45 tầng, Cầu Kén Vàng biểu tượng đầu tư 100 tỷ đồng, Kênh đào Suối Cát dài 2.3km, Siêu công viên 42ha, Hệ thống trường Quốc tế liên cấp VAS Sài Gòn chuẩn Cambridge, Trường mầm non KindUp chuẩn xanh EDGE, và Phòng khám đa khoa quốc tế Meret ứng dụng trí tuệ nhân tạo (AI).'
      },
      {
        q: 'Quy trình đặt chỗ (Booking) chọn vị trí căn ưu tiên giai đoạn 1 như thế nào?',
        a: 'Số tiền đặt chỗ định danh là 100 triệu đồng/suất (có hoàn lại 100% nếu ngày mở bán khách hàng không chọn được căn ưng ý). Booking sớm giúp quý khách hưởng quyền ưu tiên chọn số căn đẹp tại phân khu Central District và nhận thêm các chính sách chiết khấu dành riêng cho khách hàng tiên phong.'
      }
    ]
  };

  /* ── 2. HEADER SCROLL & MOBILE NAVIGATION ────────────────── */
  function initHeader() {
    const header = document.getElementById('site-header');
    const toggle = document.querySelector('.nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const navLinks = document.querySelectorAll('.main-nav a, .mobile-nav a');

    // Scroll state
    function updateHeader() {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
        header.classList.remove('transparent');
      } else {
        header.classList.remove('scrolled');
        header.classList.add('transparent');
      }
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    // Mobile menu toggle
    if (toggle && mobileNav) {
      function handleToggle(e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const isOpen = toggle.classList.toggle('open');
        mobileNav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen);
        document.body.classList.toggle('nav-open', isOpen);
      }

      toggle.addEventListener('click', handleToggle);

      // Close mobile menu on anchor click
      mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          toggle.classList.remove('open');
          mobileNav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
        });
      });

      // Close on ESC
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
          toggle.classList.remove('open');
          mobileNav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
        }
      });

      // Close on click outside
      document.addEventListener('click', (e) => {
        if (mobileNav.classList.contains('open') && !mobileNav.contains(e.target) && !toggle.contains(e.target)) {
          toggle.classList.remove('open');
          mobileNav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
        }
      });
    }

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section[id], header[id]');
    function highlightNav() {
      const scrollY = window.pageYOffset + 120;
      sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('active');
            }
          });
        }
      });
    }
    window.addEventListener('scroll', highlightNav, { passive: true });
  }

  /* ── 3. COUNTDOWN BANNER ─────────────────────────────────── */
  function initCountdown() {
    const container = document.getElementById('countdown-display');
    if (!container) return;

    // Target: 31/10/2026 08:00:00 (Sự kiện công bố & booking chính thức)
    const targetDate = new Date('2026-10-31T08:00:00+07:00').getTime();

    function update() {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        container.innerHTML = `
          <div class="countdown-concluded">
            <span class="mono" style="color:var(--gold); font-size:1.15rem; font-weight:700;">
              ĐANG DIỄN RA: MỞ BÁN GIAI ĐOẠN 1 — CENTRAL DISTRICT (CHỈ CÒN 50/357 SUẤT GIÁ F0)
            </span>
          </div>
        `;
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const dEl = document.getElementById('cd-days');
      const hEl = document.getElementById('cd-hours');
      const mEl = document.getElementById('cd-mins');
      const sEl = document.getElementById('cd-secs');

      if (dEl) dEl.textContent = String(days).padStart(2, '0');
      if (hEl) hEl.textContent = String(hours).padStart(2, '0');
      if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
      if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  /* ── 4. UNIT FINDER & FILTER ─────────────────────────────── */
  function initUnitFinder() {
    const grid = document.getElementById('oe-units-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!grid) return;

    function renderUnits(filter = 'all') {
      const filtered = filter === 'all'
        ? PROJECT_DATA.units
        : PROJECT_DATA.units.filter(u => u.category === filter);

      grid.innerHTML = filtered.map(unit => `
        <article class="unit-card" data-category="${unit.category}">
          <div class="unit-card-img">
            <img src="${unit.image}" alt="${unit.name}" width="${unit.width}" height="${unit.height}" loading="lazy" decoding="async">
            <span class="unit-zone-badge">${unit.zone}</span>
            <span class="unit-status-tag">${unit.tag}</span>
          </div>
          <div class="unit-card-body">
            <h4 class="unit-card-name">${unit.name}</h4>
            <div class="unit-specs">
              <span class="unit-spec-chip">Đất: ${unit.area}</span>
              <span class="unit-spec-chip">XD: ${unit.usableArea}</span>
              <span class="unit-spec-chip">${unit.specs.split('•')[0].trim()}</span>
            </div>
            <p style="font-size:0.8rem; color:var(--charcoal-70); margin-bottom:0.75rem;">
              ${unit.specs}
            </p>
            <div class="flex-between" style="border-top:1px solid rgba(198,166,107,0.2); padding-top:0.75rem;">
              <div>
                <span class="unit-price-label">Giá Dự Kiến:</span>
                <div class="unit-price">${unit.price}</div>
              </div>
              <button class="btn btn--outline" style="padding:0.4em 1em; font-size:0.65rem;" onclick="app.selectUnitForBooking('${unit.name}', '${unit.price}')">
                Booking
              </button>
            </div>
          </div>
        </article>
      `).join('');
    }

    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.getAttribute('data-filter') || 'all';
        renderUnits(filter);
      });
    });

    if (!grid.children.length) {
      renderUnits('all');
    }
  }

  /* ── 5. ZONES TABS ───────────────────────────────────────── */
  function initZonesTabs() {
    const tabs = document.querySelectorAll('.zone-tab');
    const panels = document.querySelectorAll('.zone-panel');
    if (!tabs.length || !panels.length) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', function () {
        const target = this.getAttribute('data-zone');

        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));

        this.classList.add('active');
        const activePanel = document.getElementById('zone-' + target);
        if (activePanel) {
          activePanel.classList.add('active');
        }
      });
    });
  }

  /* ── 6. FINANCIAL CALCULATOR ─────────────────────────────── */
  function initCalculator() {
    const priceSlider = document.getElementById('calc-price');
    const loanSlider = document.getElementById('calc-loan');
    const yearsSlider = document.getElementById('calc-years');
    const rateSlider = document.getElementById('calc-rate');

    if (!priceSlider || !loanSlider || !yearsSlider || !rateSlider) return;

    const valPrice = document.getElementById('val-price');
    const valLoan = document.getElementById('val-loan');
    const valYears = document.getElementById('val-years');
    const valRate = document.getElementById('val-rate');

    const resEquity = document.getElementById('res-equity');
    const resBorrow = document.getElementById('res-borrow');
    const resMonthly = document.getElementById('res-monthly');
    const resSavings = document.getElementById('res-savings');
    const resHandover = document.getElementById('res-handover');

    function formatVND(num) {
      if (num >= 1000000000) {
        const bil = num / 1000000000;
        return (bil % 1 === 0 ? bil.toFixed(0) : bil.toFixed(2)) + ' Tỷ VNĐ';
      }
      if (num >= 1000000) {
        const mil = num / 1000000;
        return (mil % 1 === 0 ? mil.toFixed(0) : mil.toFixed(1)) + ' Triệu VNĐ';
      }
      return new Intl.NumberFormat('vi-VN').format(Math.round(num)) + ' VNĐ';
    }

    function calculate() {
      const price = parseFloat(priceSlider.value) * 1000000000; // in Billions
      const loanPercent = parseFloat(loanSlider.value);
      const years = parseInt(yearsSlider.value, 10);
      const rate = parseFloat(rateSlider.value) / 100;

      // Labels
      valPrice.textContent = (price / 1000000000).toFixed(2) + ' Tỷ';
      valLoan.textContent = loanPercent + '%';
      valYears.textContent = years + ' Năm';
      valRate.textContent = (rate * 100).toFixed(1) + '%/năm';

      // Calculations
      const loanAmount = price * (loanPercent / 100);
      const equityAmount = price - loanAmount;
      const initial15Percent = price * 0.15; // 15% to receive home

      const months = years * 12;
      const monthlyRate = rate / 12;

      // Monthly payment (amortization)
      let monthlyPayment = 0;
      if (monthlyRate > 0) {
        monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      } else {
        monthlyPayment = loanAmount / months;
      }

      // Savings from 24-month 0% interest policy
      const interestSaved2Years = loanAmount * (0.09) * 2; // benchmark 9% commercial rate vs 0%

      // Display
      if (resEquity) resEquity.textContent = formatVND(equityAmount);
      if (resBorrow) resBorrow.textContent = formatVND(loanAmount);
      if (resMonthly) resMonthly.textContent = formatVND(monthlyPayment) + ' /tháng';
      if (resSavings) resSavings.textContent = formatVND(interestSaved2Years);
      if (resHandover) resHandover.textContent = formatVND(initial15Percent);
    }

    [priceSlider, loanSlider, yearsSlider, rateSlider].forEach(slider => {
      slider.addEventListener('input', calculate);
    });

    calculate();
  }

  /* ── 7. FAQ SEARCH & ACCORDION ───────────────────────────── */
  function initFAQ() {
    const list = document.getElementById('oe-faq-list');
    const searchInput = document.getElementById('oe-faq-search');
    if (!list) return;

    function render(items) {
      if (!items.length) {
        list.innerHTML = `
          <div style="padding:2rem; text-align:center; color:rgba(248,247,244,0.4);">
            Không tìm thấy câu hỏi phù hợp. Vui lòng liên hệ hotline 0901.669.169 hoặc email phuongbtb@kimoanhgroup.vn để được giải đáp.
          </div>
        `;
        return;
      }

      list.innerHTML = items.map((faq, index) => `
        <div class="faq-item">
          <div class="faq-question" data-index="${index}">
            <span>${faq.q}</span>
            <div class="faq-toggle">+</div>
          </div>
          <div class="faq-answer">
            <p>${faq.a}</p>
          </div>
        </div>
      `).join('');

      bindFaqEvents();
    }

    function bindFaqEvents() {
      list.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', function () {
          const wasOpen = this.classList.contains('open');

          // Close all
          list.querySelectorAll('.faq-question').forEach(item => {
            item.classList.remove('open');
            item.nextElementSibling.classList.remove('open');
          });

          if (!wasOpen) {
            this.classList.add('open');
            this.nextElementSibling.classList.add('open');
          }
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const query = this.value.toLowerCase().trim();
        const filtered = PROJECT_DATA.faqs.filter(item =>
          item.q.toLowerCase().includes(query) || item.a.toLowerCase().includes(query)
        );
        render(filtered);
      });
    }

    if (list.querySelectorAll('.faq-item').length) {
      bindFaqEvents();
    } else {
      render(PROJECT_DATA.faqs);
    }
  }

  /* ── 8. BOOKING FORM & CONFIRMATION MODAL ────────────────── */
  function initBookingForm() {
    const form = document.getElementById('oe-booking-form');
    const modal = document.getElementById('oe-booking-modal');
    const modalClose = document.getElementById('oe-modal-close');
    const toast = document.getElementById('oe-toast');

    if (!form) return;

    function showToast(title, msg) {
      if (!toast) return;
      toast.querySelector('.toast-title').textContent = title;
      toast.querySelector('.toast-msg').textContent = msg;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 4500);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = form.querySelector('[name="fullname"]').value.trim();
      const phone = form.querySelector('[name="phone"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const product = form.querySelector('[name="product"]').value;
      const budget = form.querySelector('[name="budget"]').value;
      const notes = form.querySelector('[name="notes"]').value.trim();

      // Simple phone validation
      const phoneRegex = /(03|05|07|08|09|01[2|6|8|9])+([0-9]{8})\b/;
      if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
        alert('Vui lòng nhập đúng định dạng số điện thoại Việt Nam (10 số).');
        return;
      }

      // Generate verification serial
      const randomSerial = 'OEK-' + Math.floor(100000 + Math.random() * 900000);

      // Populate confirmation modal
      if (modal) {
        document.getElementById('modal-client-name').textContent = name;
        document.getElementById('modal-client-phone').textContent = phone;
        document.getElementById('modal-client-product').textContent = product || 'Tư vấn tổng quan';
        document.getElementById('modal-serial-code').textContent = randomSerial;
        modal.classList.add('open');
      }

      form.reset();
      showToast('Đăng Ký Thành Công!', 'Chuyên viên Kim Oanh Realty sẽ liên hệ trong 15 phút.');
    });

    if (modalClose && modal) {
      modalClose.addEventListener('click', () => {
        modal.classList.remove('open');
      });
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    }
  }

  /* ── 9B. PAYMENT DECK & LIGHTBOX ─────────────────────────── */
  function initPaymentDeck() {
    const totalPages = 10;
    let currentPage = 1;

    const currPageEl = document.getElementById('deck-curr-page');
    const prevBtn = document.getElementById('deck-prev-btn');
    const nextBtn = document.getElementById('deck-next-btn');
    const activeImg = document.getElementById('payment-deck-active-img');
    const frame = document.getElementById('payment-deck-frame');
    const zoomTrigger = document.getElementById('deck-zoom-trigger');
    const thumbs = document.querySelectorAll('.deck-thumb');

    // Lightbox elements
    const lightbox = document.getElementById('payment-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxClose = document.getElementById('lightbox-close');

    function updateDeck(page, smoothScrollThumb = true) {
      if (page < 1) page = totalPages;
      if (page > totalPages) page = 1;
      currentPage = page;

      const formatted = String(currentPage).padStart(2, '0');
      if (currPageEl) currPageEl.textContent = formatted;

      const imageSrc = `img/phuong-thuc-thanh-toan/${currentPage}.jpg`;
      if (activeImg) {
        activeImg.style.opacity = '0.6';
        activeImg.src = imageSrc;
        activeImg.onload = () => {
          activeImg.style.opacity = '1';
        };
      }

      thumbs.forEach(t => {
        const p = parseInt(t.getAttribute('data-page'), 10);
        if (p === currentPage) {
          t.classList.add('active');
          if (smoothScrollThumb && t.scrollIntoView) {
            t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        } else {
          t.classList.remove('active');
        }
      });

      if (lightbox && lightbox.classList.contains('open')) {
        updateLightbox(currentPage);
      }
    }

    function updateLightbox(page) {
      if (!lightboxImg || !lightboxCounter) return;
      const formatted = String(page).padStart(2, '0');
      lightboxCounter.textContent = `Trang ${formatted} / ${totalPages} • Phương Thức Thanh Toán One Era`;
      lightboxImg.style.opacity = '0.7';
      lightboxImg.src = `img/phuong-thuc-thanh-toan/${page}.jpg`;
      lightboxImg.onload = () => {
        lightboxImg.style.opacity = '1';
      };
    }

    function openLightbox(page = currentPage) {
      if (!lightbox) return;
      if (lightboxPrev) lightboxPrev.style.display = '';
      if (lightboxNext) lightboxNext.style.display = '';
      currentPage = page;
      updateDeck(currentPage, true);
      updateLightbox(currentPage);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    // Event listeners
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        updateDeck(currentPage - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        updateDeck(currentPage + 1);
      });
    }

    thumbs.forEach(t => {
      t.addEventListener('click', () => {
        const page = parseInt(t.getAttribute('data-page'), 10);
        updateDeck(page, false);
      });
    });

    if (frame) {
      frame.addEventListener('click', (e) => {
        if (!e.target.closest('.deck-action-download')) {
          openLightbox(currentPage);
        }
      });
    }

    if (zoomTrigger) {
      zoomTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(currentPage);
      });
    }

    // Lightbox controls
    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-backdrop')) {
          closeLightbox();
        }
      });
    }
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        updateDeck(currentPage - 1);
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        updateDeck(currentPage + 1);
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (lightbox && lightbox.classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') updateDeck(currentPage - 1);
        if (e.key === 'ArrowRight') updateDeck(currentPage + 1);
      }
    });

    // Expose globally
    window.paymentDeck = {
      openLightbox: openLightbox,
      goToPage: updateDeck
    };

    window.openLocationMap = function (imageSrc) {
      const src = imageSrc || 'img/vi-tri/1.webp';
      if (!lightbox || !lightboxImg) return;

      if (lightboxCounter) {
        lightboxCounter.textContent = 'Bản Đồ Quy Hoạch Vị Trí & Kết Nối Giao Thông • ONE ERA KINERA';
      }
      if (lightboxPrev) lightboxPrev.style.display = 'none';
      if (lightboxNext) lightboxNext.style.display = 'none';

      lightboxImg.style.opacity = '0.7';
      lightboxImg.src = src;
      lightboxImg.onload = () => {
        lightboxImg.style.opacity = '1';
      };

      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
  }

  /* ── 10. GLOBAL APP INTERFACE ────────────────────────────── */
  window.app = {
    selectUnitForBooking: function (unitName, price) {
      const select = document.querySelector('[name="product"]');
      if (select) {
        // Find matching option or set value
        let found = false;
        for (let opt of select.options) {
          if (opt.text.toLowerCase().includes(unitName.toLowerCase())) {
            select.value = opt.value;
            found = true;
            break;
          }
        }
        if (!found) {
          select.options[0].text = unitName + ' (' + price + ')';
          select.selectedIndex = 0;
        }
      }

      // Smooth scroll to form
      const formSection = document.getElementById('dang-ky');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  /* ── 11. BOOTSTRAP ───────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initCountdown();
    initUnitFinder();
    initZonesTabs();
    initCalculator();
    initPaymentDeck();
    initFAQ();
    initBookingForm();
  });

})();
