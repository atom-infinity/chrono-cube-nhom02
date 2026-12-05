/* ==========================================================================
   CHRONO CUBE · Nhóm 02 – Cay 5 môn
   Shared UI Controller (Nav, Footer, Reveals, Member Modal, Albums, Tabs)
   ========================================================================== */

(function () {
  const DATA = window.CHRONO_DATA;

  /* ---------- 1. Shared Header & Mobile Drawer ---------- */
  function renderHeader() {
    const mount = document.getElementById('site-header-mount');
    if (!mount) return;
    const currentPage = document.body.dataset.page || 'home';

    const navItems = [
      { key: 'home', label: 'Trang chủ', href: 'index.html' },
      { key: 'about', label: 'Thông tin nhóm', href: currentPage === 'home' ? '#about' : 'about.html' },
      { key: 'members', label: 'Thành viên', href: currentPage === 'home' ? '#members' : 'members.html' },
      { key: 'activities', label: 'Hoạt động', href: currentPage === 'home' ? '#activities' : 'activities.html' },
      { key: 'governance', label: 'Tài liệu vận hành', href: currentPage === 'home' ? '#governance' : 'about.html#governance' },
      { key: 'product', label: 'Sản phẩm 3D', href: currentPage === 'home' ? '#showcase-3d' : 'product.html' }
    ];

    const desktopLinks = navItems
      .map(
        (item) =>
          `<li><a href="${item.href}" class="${currentPage === item.key ? 'active' : ''}">${item.label}</a></li>`
      )
      .join('');

    const mobileLinks = [
      { key: 'home', label: 'Trang chủ', href: 'index.html' },
      { key: 'product', label: 'Sản phẩm CHRONO CUBE & 3D', href: 'product.html' },
      { key: 'about', label: 'Giới thiệu nhóm & Tài liệu vận hành', href: 'about.html' },
      { key: 'members', label: 'Danh sách thành viên (5)', href: 'members.html' },
      { key: 'activities', label: 'Thư viện hoạt động trên lớp', href: 'activities.html' }
    ]
      .map(
        (item) =>
          `<li><a href="${item.href}" class="${currentPage === item.key ? 'active' : ''}"><span>${item.label}</span><span>→</span></a></li>`
      )
      .join('');

    mount.innerHTML = `
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="CHRONO CUBE - Trang chủ">
            <span class="brand-logo-wrap">
              <img src="assets/images/logo-icon.png" alt="Logo CHRONO CUBE" class="brand-logo-img" />
            </span>
            <span class="brand-text">
              <span class="brand-name">CHRONO CUBE</span>
              <span class="brand-sub">NHÓM 02 · CAY 5 MÔN</span>
            </span>
          </a>

          <nav aria-label="Điều hướng chính">
            <ul class="nav-links">${desktopLinks}</ul>
          </nav>

          <a href="product.html#studio-3d" class="nav-cta nav-cta-desktop">
            <span>Trải nghiệm 3D</span>
            <span aria-hidden="true">↗</span>
          </a>

          <button class="nav-toggle" id="nav-toggle" aria-label="Mở menu điều hướng" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <ul>${mobileLinks}</ul>
      </div>
    `;

    const header = document.getElementById('site-header');
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');

    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY > 20) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
      },
      { passive: true }
    );

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        drawer.setAttribute('aria-hidden', String(!isOpen));
      });
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          drawer.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          drawer.setAttribute('aria-hidden', 'true');
        });
      });
    }
  }

  /* ---------- 2. Shared Footer ---------- */
  function renderFooter() {
    const mount = document.getElementById('site-footer-mount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <a href="index.html" class="brand" style="margin-bottom:14px;">
                <span class="brand-logo-wrap">
                  <img src="assets/images/logo-icon.png" alt="Logo CHRONO CUBE" class="brand-logo-img" />
                </span>
                <span class="brand-text">
                  <span class="brand-name">CHRONO CUBE</span>
                  <span class="brand-sub">NHÓM 02 · CAY 5 MÔN</span>
                </span>
              </a>
              <p style="font-size:0.9rem;color:var(--text-secondary);max-width:340px;margin-top:8px;">
                “${DATA.team.slogan}” — Đồ án học phần ${DATA.team.course}, Lớp ${DATA.team.classCode}, ${DATA.team.school}.
              </p>
            </div>

            <div class="footer-col">
              <h4>Khám phá nhanh</h4>
              <ul>
                <li><a href="index.html">Trang chủ</a></li>
                <li><a href="product.html">Sản phẩm CHRONO CUBE 3D</a></li>
                <li><a href="about.html">Giới thiệu nhóm &amp; Quy tắc</a></li>
                <li><a href="members.html">Hồ sơ 5 thành viên</a></li>
                <li><a href="activities.html">Thư viện hoạt động</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>6 Mặt Chức Năng</h4>
              <ul>
                ${DATA.modes
                  .map(
                    (m) =>
                      `<li><a href="product.html?mode=${m.id}#studio-3d">${m.name} (${m.shortLabel})</a></li>`
                  )
                  .join('')}
              </ul>
            </div>

            <div class="footer-col">
              <h4>Thông tin học phần</h4>
              <ul>
                <li style="color:var(--text-secondary);font-size:0.88rem;">GVHD: ${DATA.team.advisors}</li>
                <li style="color:var(--text-secondary);font-size:0.88rem;">Lớp: ${DATA.team.classCode} · ${DATA.team.academicYear}</li>
                <li style="margin-top:8px;">
                  <a href="assets/docs/poster-chrono-cube.pdf" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">
                    Xem Poster PDF ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${DATA.team.academicYear} ${DATA.team.fullName} · ${DATA.team.school}</span>
            <span style="font-family:var(--font-mono);">Static HTML/CSS/JS · Three.js GLB · Ready for GitHub Pages</span>
          </div>
        </div>
      </footer>
    `;
  }

  /* ---------- 3. Members Cards & Quick Profile Modal ---------- */
  function renderMemberCards(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = DATA.members
      .map(
        (m) => `
      <article class="glass-card interactive member-card" data-member-id="${m.id}" tabindex="0" role="button" aria-label="Xem hồ sơ ${m.name}">
        <div class="member-avatar-wrap">
          <img src="${m.avatar}" alt="Chân dung ${m.name}" loading="lazy" />
          <span class="member-role-chip" style="--member-accent:${m.accent};">${m.roleShort}</span>
        </div>
        <div class="member-body">
          <span class="member-mssv">MSSV: ${m.mssv}</span>
          <h3 class="member-name">${m.name}</h3>
          <p class="member-role-text">${m.roleFull}</p>
          <div class="member-footer">
            <span>Xem hồ sơ chi tiết</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    container.querySelectorAll('.member-card').forEach((card) => {
      const open = () => {
        const id = card.dataset.memberId;
        if (document.getElementById('member-modal')) {
          openMemberModal(id);
        } else {
          window.location.href = `member.html?id=${encodeURIComponent(id)}`;
        }
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function ensureMemberModal() {
    if (document.getElementById('member-modal')) return;
    const modal = document.createElement('div');
    modal.id = 'member-modal';
    modal.className = 'modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="modal-panel">
        <button class="modal-close" id="member-modal-close" aria-label="Đóng hồ sơ">✕</button>
        <div id="member-modal-content"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    };
    modal.querySelector('#member-modal-close').addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
  }

  function openMemberModal(id) {
    ensureMemberModal();
    const m = DATA.members.find((x) => x.id === id) || DATA.members[0];
    const modal = document.getElementById('member-modal');
    const content = document.getElementById('member-modal-content');

    content.innerHTML = `
      <div class="member-profile-grid">
        <div>
          <div style="border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,0.16);margin-bottom:16px;">
            <img src="${m.avatar}" alt="${m.name}" style="width:100%;aspect-ratio:4/4.4;object-fit:cover;object-position:center 20%;" />
          </div>
          <div class="admin-item" style="margin-bottom:10px;">
            <span>MSSV · Lớp</span>
            <strong>${m.mssv} · ${m.classCode}</strong>
          </div>
          <div class="admin-item" style="margin-bottom:14px;">
            <span>Email liên hệ</span>
            <strong style="font-size:0.82rem;word-break:break-all;">${m.email}</strong>
          </div>
          <a href="member.html?id=${m.id}" class="btn btn-primary" style="width:100%;">
            Mở trang hồ sơ riêng ↗
          </a>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px;">
          <div>
            <span class="eyebrow" style="margin-bottom:10px;">
              <span class="dot" style="background:${m.accent};box-shadow:0 0 10px ${m.accent};"></span>
              ${m.roleShort}
            </span>
            <h2 style="font-size:1.75rem;font-weight:800;margin-bottom:6px;">${m.name}</h2>
            <p style="color:var(--text-secondary);font-size:0.93rem;">${m.bio}</p>
          </div>

          <blockquote class="quote-box">${m.motto}</blockquote>

          <div>
            <h4 style="font-size:0.84rem;font-family:var(--font-mono);text-transform:uppercase;color:var(--text-ice);margin-bottom:6px;">
              Thế mạnh &amp; Kỹ năng
            </h4>
            <div class="skill-tags">
              ${m.skills.map((s) => `<span class="skill-tag">${s}</span>`).join('')}
            </div>
          </div>

          <div>
            <h4 style="font-size:0.84rem;font-family:var(--font-mono);text-transform:uppercase;color:var(--text-ice);margin-bottom:6px;">
              Sở thích cá nhân
            </h4>
            <p style="font-size:0.9rem;color:var(--text-secondary);">${m.hobbies.join(' · ')}</p>
          </div>

          <div>
            <h4 style="font-size:0.84rem;font-family:var(--font-mono);text-transform:uppercase;color:var(--text-ice);margin-bottom:8px;">
              Nhiệm vụ trong đồ án CHRONO CUBE
            </h4>
            <ul class="clean-list">
              ${m.contributions.map((c) => `<li>${c}</li>`).join('')}
              <li><strong>Hoạt động trên lớp:</strong> ${m.classActivityRole}</li>
            </ul>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  /* ---------- 4. Activities Gallery with Album Tabs & Lightbox ---------- */
  function ensureLightbox() {
    if (document.getElementById('photo-lightbox')) return;
    const lb = document.createElement('div');
    lb.id = 'photo-lightbox';
    lb.className = 'modal-backdrop';
    lb.innerHTML = `
      <div class="modal-panel" style="max-width:920px;padding:20px;">
        <button class="modal-close" id="lightbox-close" aria-label="Đóng ảnh">✕</button>
        <div style="clear:both;text-align:center;">
          <img id="lightbox-img" class="lightbox-img" src="" alt="" />
          <p id="lightbox-caption" style="margin-top:14px;color:var(--text-secondary);font-size:0.94rem;"></p>
        </div>
      </div>
    `;
    document.body.appendChild(lb);
    const close = () => {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    };
    lb.querySelector('#lightbox-close').addEventListener('click', close);
    lb.addEventListener('click', (e) => {
      if (e.target === lb) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lb.classList.contains('open')) close();
    });
  }

  function openLightbox(src, caption) {
    ensureLightbox();
    const lb = document.getElementById('photo-lightbox');
    lb.querySelector('#lightbox-img').src = src;
    lb.querySelector('#lightbox-img').alt = caption;
    lb.querySelector('#lightbox-caption').textContent = caption;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  /* ---------- 4b. Inline PDF Viewer Modal (for 7 Signed Meeting Minutes) ---------- */
  function ensurePdfModal() {
    if (document.getElementById('pdf-viewer-modal')) return;
    const modal = document.createElement('div');
    modal.id = 'pdf-viewer-modal';
    modal.className = 'modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="modal-panel" style="max-width:960px;padding:22px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
          <div>
            <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--text-ice);">TÀI LIỆU CHÍNH THỨC · NHÓM 02 – CAY 5 MÔN</span>
            <h3 id="pdf-modal-title" style="font-size:1.15rem;font-weight:800;color:#ffffff;">Biên bản họp nhóm</h3>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <a id="pdf-modal-download" href="#" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Mở tab mới / Tải PDF ↗</a>
            <button class="modal-close" id="pdf-modal-close" aria-label="Đóng PDF" style="position:static;float:none;margin:0;">✕</button>
          </div>
        </div>
        <iframe id="pdf-modal-frame" class="pdf-modal-frame" src="" title="Xem trực tiếp PDF Biên bản họp nhóm"></iframe>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => {
      modal.classList.remove('open');
      modal.querySelector('#pdf-modal-frame').src = '';
      document.body.style.overflow = '';
    };
    modal.querySelector('#pdf-modal-close').addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
  }

  function openPdfModal(pdfUrl, title) {
    ensurePdfModal();
    const modal = document.getElementById('pdf-viewer-modal');
    modal.querySelector('#pdf-modal-title').textContent = title;
    modal.querySelector('#pdf-modal-download').href = pdfUrl;
    modal.querySelector('#pdf-modal-frame').src = pdfUrl;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function renderActivitiesGallery(mountId, showAllOption = true) {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    let activeId = showAllOption ? 'all' : DATA.activities[0].id;

    function draw() {
      const tabs = [
        ...(showAllOption ? [{ id: 'all', label: 'Tất cả chủ đề' }] : []),
        ...DATA.activities.map((a) => ({ id: a.id, label: a.tabLabel }))
      ];

      const visible =
        activeId === 'all' ? DATA.activities : DATA.activities.filter((a) => a.id === activeId);

      mount.innerHTML = `
        <div class="album-tabs" role="tablist">
          ${tabs
            .map(
              (t) =>
                `<button class="album-tab ${activeId === t.id ? 'active' : ''}" role="tab" aria-selected="${activeId === t.id}" data-album="${t.id}">${t.label}</button>`
            )
            .join('')}
        </div>

        ${visible
          .map((act) => {
            const photos = act.photos || [];
            const videos = act.videos || [];
            const mediaBlocks = [];

            if (videos.length) {
              mediaBlocks.push(
                videos
                  .map(
                    (vid) => `
                  <div class="video-showcase-card">
                    <video controls playsinline preload="metadata" aria-label="${vid.title}">
                      <source src="${vid.src}" type="video/mp4" />
                      <source src="${vid.src}" type="video/quicktime" />
                      Trình duyệt của bạn không hỗ trợ phát trực tiếp định dạng .mov. Hãy tải video xuống để xem.
                    </video>
                    <div class="video-showcase-footer">
                      <p>🎬 ${vid.caption}</p>
                      <a href="${vid.src}" download class="btn btn-secondary btn-sm">Tải video (.mov) ↓</a>
                    </div>
                  </div>
                `
                  )
                  .join('')
              );
            }

            if (photos.length) {
              const gridCls = photos.length === 3 ? 'photo-grid photo-grid-3' : 'photo-grid';
              mediaBlocks.push(`
                <div class="${gridCls}">
                  ${photos
                    .map(
                      (ph) => `
                    <figure class="photo-tile" data-src="${ph.src}" data-caption="${ph.caption.replace(/"/g, '&quot;')}">
                      <img src="${ph.src}" alt="${ph.caption}" loading="lazy" />
                      <figcaption>${ph.caption}</figcaption>
                    </figure>
                  `
                    )
                    .join('')}
                </div>
              `);
            }

            return `
              <article class="glass-card activity-story-card">
                <div class="activity-story-top">
                  <div>
                    <span class="eyebrow" style="margin-bottom:12px;">${act.badge}</span>
                    <h3 style="font-size:1.45rem;font-weight:800;margin-bottom:8px;">${act.title}</h3>
                    <p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);margin-bottom:12px;">${act.date}</p>
                    <p style="color:var(--text-secondary);font-size:0.95rem;">${act.summary}</p>
                  </div>

                  <div style="display:flex;flex-direction:column;gap:14px;">
                    ${mediaBlocks.join('')}
                  </div>
                </div>

                <div class="activity-meta-grid">
                  <div class="activity-meta-box">
                    <h5>Mục tiêu</h5>
                    <p>${act.objective}</p>
                  </div>
                  <div class="activity-meta-box">
                    <h5>Quá trình thực hiện</h5>
                    <p>${act.process}</p>
                  </div>
                  <div class="activity-meta-box">
                    <h5>Bài học rút ra</h5>
                    <p>${act.lessons}</p>
                  </div>
                </div>
              </article>
            `;
          })
          .join('')}
      `;

      mount.querySelectorAll('.album-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeId = btn.dataset.album;
          draw();
        });
      });

      mount.querySelectorAll('.photo-tile').forEach((tile) => {
        tile.addEventListener('click', () => {
          openLightbox(tile.dataset.src, tile.dataset.caption);
        });
      });
    }

    draw();
  }

  /* ---------- 5. Governance / Team Charter & 7 Real Meeting Minutes Tabs ---------- */
  function renderGovernance(mountId) {
    const mount = document.getElementById(mountId);
    if (!mount) return;
    let activeTab = 'minutes';

    function draw() {
      const gov = DATA.governance;
      let panelHtml = '';
      if (activeTab === 'charter') {
        panelHtml = `
          ${
            gov.foundingPhoto
              ? `
            <div class="glass-card founding-proof-banner">
              <figure class="founding-proof-img" data-proof-src="${gov.foundingPhoto}" data-proof-cap="${gov.foundingCaption.replace(/"/g, '&quot;')}">
                <img src="${gov.foundingPhoto}" alt="Buổi họp thông qua Biên bản thành lập nhóm trên Overleaf" loading="lazy" />
              </figure>
              <div>
                <span class="eyebrow" style="margin-bottom:10px;">MINH CHỨNG THỰC TẾ · BIÊN BẢN THÀNH LẬP NHÓM</span>
                <h4 style="font-size:1.18rem;font-weight:800;margin-bottom:8px;">Họp thông qua Biên bản thành lập nhóm (LaTeX / Overleaf)</h4>
                <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:14px;">${gov.foundingCaption}</p>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  <button class="btn btn-secondary btn-sm" data-proof-src="${gov.foundingPhoto}" data-proof-cap="${gov.foundingCaption.replace(/"/g, '&quot;')}">🔍 Phóng to ảnh biên bản</button>
                  <button class="btn btn-primary btn-sm" data-switch-minutes>📄 Xem đủ 7 Biên bản họp PDF →</button>
                </div>
              </div>
            </div>
          `
              : ''
          }
          <div class="charter-grid">
            ${gov.charter
              .map(
                (art) => `
              <article class="glass-card charter-article">
                <h4><span class="charter-num">${art.num}</span> ${art.title}</h4>
                <ul class="clean-list">
                  ${art.items.map((it) => `<li>${it}</li>`).join('')}
                </ul>
              </article>
            `
              )
              .join('')}
          </div>
        `;
      } else if (activeTab === 'minutes') {
        panelHtml = `
          <div class="glass-card founding-proof-banner">
            <figure class="founding-proof-img" data-proof-src="${gov.foundingPhoto}" data-proof-cap="${gov.foundingCaption.replace(/"/g, '&quot;')}">
              <img src="${gov.foundingPhoto}" alt="Ảnh họp lập biên bản thành lập nhóm Nhóm 02" loading="lazy" />
            </figure>
            <div>
              <span class="eyebrow" style="margin-bottom:10px;">LƯU TRỮ ĐẦY ĐỦ · 07 BIÊN BẢN CÓ CHỮ KÝ</span>
              <h4 style="font-size:1.2rem;font-weight:800;margin-bottom:8px;">Hồ sơ biên bản thành lập &amp; 07 buổi họp thật</h4>
              <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:10px;">
                Toàn bộ 7 biên bản họp định kỳ từ <strong>21/10/2026</strong> đến <strong>29/11/2026</strong> đều có đủ 5/5 thành viên tham dự, được ký xác nhận bởi Trưởng nhóm <strong>Hoàng Nguyễn Phú Minh</strong> và Thư ký <strong>Nguyễn Phước Bảo</strong>.
              </p>
              <button class="btn btn-secondary btn-sm" data-proof-src="${gov.foundingPhoto}" data-proof-cap="${gov.foundingCaption.replace(/"/g, '&quot;')}">🔍 Xem ảnh buổi họp lập Biên bản</button>
            </div>
          </div>

          <div class="minutes-grid">
            ${gov.meetingMinutes
              .map(
                (mm) => `
              <article class="glass-card interactive minute-card">
                <div class="minute-top">
                  <span class="minute-date-badge">LẦN 0${mm.id} · ${mm.date}</span>
                  <span class="minute-meta">${mm.time} · ${mm.place}</span>
                </div>
                <h4>${mm.title}</h4>
                <p><strong style="color:var(--text-ice);">Mục tiêu:</strong> ${mm.goal}</p>
                <p><strong style="color:#ffffff;">Kết quả chính:</strong> ${mm.highlights}</p>
                <div class="minute-actions">
                  <button class="btn btn-primary btn-sm" data-open-pdf="${mm.pdf}" data-pdf-title="${mm.title} (${mm.date})">📄 Xem PDF trực tiếp</button>
                  <a href="${mm.pdf}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Mở / Tải PDF ↗</a>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `;
      } else if (activeTab === 'rules') {
        panelHtml = `
          <div class="charter-grid">
            ${gov.rules
              .map(
                (r, idx) => `
              <article class="glass-card charter-article">
                <h4><span class="charter-num">QT 0${idx + 1}</span> ${r.title}</h4>
                <p style="font-size:0.92rem;color:var(--text-secondary);">${r.desc}</p>
              </article>
            `
              )
              .join('')}
          </div>
        `;
      } else {
        panelHtml = `
          <div class="glass-card" style="overflow-x:auto;">
            <table class="comm-table">
              <thead>
                <tr>
                  <th>Kênh chính thức</th>
                  <th>Mục đích sử dụng</th>
                  <th>Quy tắc phản hồi &amp; Tần suất</th>
                </tr>
              </thead>
              <tbody>
                ${gov.communication
                  .map(
                    (row) => `
                  <tr>
                    <td><strong style="color:#ffffff;">${row.channel}</strong></td>
                    <td>${row.purpose}</td>
                    <td>${row.sla}</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      mount.innerHTML = `
        <div class="governance-tabs" role="tablist">
          <button class="album-tab ${activeTab === 'minutes' ? 'active' : ''}" data-gov="minutes">Biên bản họp thật (7 PDF)</button>
          <button class="album-tab ${activeTab === 'charter' ? 'active' : ''}" data-gov="charter">Hợp đồng thành lập nhóm</button>
          <button class="album-tab ${activeTab === 'rules' ? 'active' : ''}" data-gov="rules">Quy tắc làm việc</button>
          <button class="album-tab ${activeTab === 'comm' ? 'active' : ''}" data-gov="comm">Kế hoạch giao tiếp</button>
        </div>
        ${panelHtml}
      `;

      mount.querySelectorAll('[data-gov]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.dataset.gov;
          draw();
        });
      });

      mount.querySelectorAll('[data-switch-minutes]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = 'minutes';
          draw();
        });
      });

      mount.querySelectorAll('[data-open-pdf]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openPdfModal(btn.dataset.openPdf, btn.dataset.pdfTitle);
        });
      });

      mount.querySelectorAll('[data-proof-src]').forEach((el) => {
        el.addEventListener('click', () => {
          openLightbox(el.dataset.proofSrc, el.dataset.proofCap);
        });
      });
    }

    draw();
  }

  /* ---------- 6. Scroll Reveal Observer ---------- */
  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* Expose helpers */
  window.CHRONO_UI = {
    renderMemberCards,
    openMemberModal,
    renderActivitiesGallery,
    renderGovernance,
    openLightbox,
    openPdfModal
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    initReveals();
  });
})();
