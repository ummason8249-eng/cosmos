const CORE_TASKS = {
  rnd: {
    title: '과학기술 혁신 (R&D)',
    summary:
      '대한민국의 미래 성장 동력을 확보하기 위해 기초과학 연구를 탄탄히 지원하고, 반도체·이차전지·바이오 등 12대 국가전략기술을 집중 육성합니다.',
    benefit: '국민 체감: 첨단 기술 경쟁력 확보로 양질의 일자리 창출 및 미래 산업 선도',
    items: [
      {
        name: '기초연구 및 인재 양성',
        desc: '젊은 연구자와 대학·출연연이 실패를 두려워하지 않고 도전적인 연구를 이어갈 수 있도록 지원합니다.'
      },
      {
        name: '12대 국가전략기술 육성',
        desc: '반도체·디스플레이, 이차전지, 첨단 바이오, 양자 등 국가 안보와 직결된 핵심 기술을 집중 투자합니다.'
      },
      {
        name: '연구개발(R&D) 제도 혁신',
        desc: '불필요한 행정 규제를 줄이고 글로벌 공동연구를 확대해 연구 현장의 자율성과 성과를 높입니다.'
      }
    ]
  },
  ai: {
    title: 'AI·디지털 대전환',
    summary:
      '인공지능(AI)과 데이터를 산업과 일상 전반에 확산하여 국가 생산성을 높이고, 국민 누구나 안전하고 편리하게 디지털 혜택을 누리도록 합니다.',
    benefit: '국민 체감: AI 기반 맞춤형 공공·의료·교육 서비스 확대 및 사이버 위협 예방',
    items: [
      {
        name: '전국민 AI 일상화 & 산업 혁신',
        desc: '제조·의료·법률·교육 등 다양한 분야에 AI를 접목하고, 국내 AI 반도체 및 클라우드 생태계를 키웁니다.'
      },
      {
        name: '디지털 배움터 & 포용 사회',
        desc: '어르신과 취약계층도 키오스크와 스마트폰을 쉽게 활용할 수 있도록 전국 단위의 디지털 교육을 제공합니다.'
      },
      {
        name: '사이버 보안 강화',
        desc: '24시간 사이버 위협 관제와 스미싱·해킹 대응 체계를 통해 안전한 디지털 환경을 구축합니다.'
      }
    ]
  },
  space: {
    title: '우주·미래에너지',
    summary:
      '누리호 발사 성공을 바탕으로 민간 주도 우주 산업 생태계를 키우고, 탄소중립 시대를 대비한 차세대 원자력 및 미래 에너지 기술을 개발합니다.',
    benefit: '국민 체감: 위성 기반 재난·통신 서비스 고도화 및 안정적 청정에너지 확보',
    items: [
      {
        name: '우주항공 생태계 육성',
        desc: '차세대 발사체 개발과 위성 활용 서비스를 확대해 대한민국의 우주 경제 시대를 열어갑니다.'
      },
      {
        name: '차세대 원자력 (SMR 등)',
        desc: '안전성과 경제성을 높인 혁신형 소형모듈원자로(i-SMR)와 핵융합 등 미래 에너지 기술을 연구합니다.'
      },
      {
        name: '양자·기후변화 대응 기술',
        desc: '양자컴퓨터·양자암호통신 개발과 탄소중립을 위한 친환경 기술 혁신을 추진합니다.'
      }
    ]
  },
  telecom: {
    title: '통신·미디어·우정',
    summary:
      '초고속 5G/6G 통신 인프라를 고도화하고 가계통신비 부담을 완화하며, 전국 우체국을 통해 보편적 우편·금융 서비스를 제공합니다.',
    benefit: '국민 체감: 합리적인 통신 요금 선택권 확대 및 전국 어디서나 편리한 우정 서비스',
    items: [
      {
        name: '가계통신비 부담 완화',
        desc: '5G 중간요금제 다양화, 알뜰폰 경쟁력 강화, 단말기 선택권 확대를 통해 국민 통신비 부담을 줄입니다.'
      },
      {
        name: '차세대 네트워크(6G) & 미디어',
        desc: '도심과 농어촌 모두 끊김 없는 초고속 인터넷·5G망을 구축하고, OTT 등 디지털 미디어 산업을 지원합니다.'
      },
      {
        name: '우정 서비스 혁신',
        desc: '전국 우체국 네트워크를 활용한 복지 등기, 고령층 안부 확인 등 국민 생활 밀착형 공공 서비스를 제공합니다.'
      }
    ]
  }
};

const MODAL_DATA = {
  'modal-telecom': {
    badge: '통신비 절감',
    title: '알뜰폰 & 맞춤형 요금제 안내',
    desc: '본인의 데이터 사용량에 맞는 요금제를 선택하면 매월 통신비를 크게 아낄 수 있습니다.',
    list: [
      '스마트초이스(smartchoice.or.kr)에서 내게 맞는 요금제 비교·조회',
      '알뜰폰 허브(mvnohub.kr)를 통한 합리적 요금제 가입',
      '선택약정할인(25% 요금할인) 대상 여부 확인하기'
    ]
  },
  'modal-safety': {
    badge: '디지털 안전',
    title: '보이스피싱·스미싱 예방 수칙',
    desc: '의심스러운 문자나 전화를 받았을 때는 즉시 확인하고 신고하는 것이 중요합니다.',
    list: [
      '출처가 불분명한 문자(택배, 부고, 정부지원금 등)의 인터넷 주소(URL) 클릭 금지',
      'KISA 118 사이버민원센터(국번 없이 118)로 스미싱 의심 문자 신고',
      '통신사 부가서비스(번호도용문자차단, 스팸차단 앱) 무료 활용'
    ]
  },
  'modal-edu': {
    badge: '역량 교육',
    title: '전국민 디지털 배움터 이용 안내',
    desc: '누구나 집 가까운 곳에서 무료로 디지털 기기 사용법을 배울 수 있습니다.',
    list: [
      '키오스크(무인단말기), 모바일 뱅킹, 기차표 예매 등 실생활 중심 교육',
      '디지털 배움터 누리집(디지털배움터.kr) 또는 전화(1800-0096)로 신청',
      '집합 교육뿐 아니라 1:1 방문·체험존 운영'
    ]
  },
  'modal-post': {
    badge: '생활 인프라',
    title: '우체국 생활·금융·택배 서비스',
    desc: '전국 우체국망을 통해 도서·산간 지역까지 차별 없는 공공 서비스를 제공합니다.',
    list: [
      '인터넷우체국(epost.go.kr)에서 간편한 방문접수 택배 및 우편 조회',
      '서민과 취약계층을 위한 우체국 예금·보험 상품 운영',
      '지자체와 연계한 복지등기(위기가구 안부 확인) 서비스'
    ]
  }
};

// 탭 렌더링
const tabPanel = document.getElementById('tabPanel');
const tabs = document.querySelectorAll('.tab');

function renderTab(key) {
  const data = CORE_TASKS[key];
  if (!data || !tabPanel) return;

  tabPanel.innerHTML = `
    <div class="task-detail">
      <div class="task-detail__summary">
        <h3>${data.title}</h3>
        <p>${data.summary}</p>
        <div class="task-detail__benefit">${data.benefit}</div>
      </div>
      <div class="task-detail__items">
        ${data.items
          .map(
            (item) => `
          <div class="task-item">
            <strong>${item.name}</strong>
            <span>${item.desc}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    renderTab(tab.dataset.tab);
  });
});

// 히어로 퀵 카드에서 해당 탭으로 이동
document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetKey = btn.dataset.jumpTab;
    const targetTab = document.querySelector(`.tab[data-tab="${targetKey}"]`);
    if (targetTab) {
      targetTab.click();
      document.getElementById('core-tasks')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 국민 체감 정책 필터
const filterChips = document.querySelectorAll('.filter-chip');
const policyCards = document.querySelectorAll('.policy-card');

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    filterChips.forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    const filter = chip.dataset.filter;
    policyCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// FAQ 아코디언
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');
    btn.setAttribute('aria-expanded', String(!expanded));
    if (answer) answer.hidden = expanded;
    if (icon) icon.textContent = expanded ? '+' : '−';
  });
});

// 모달 제어
const modal = document.getElementById('policyModal');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalList = document.getElementById('modalList');

document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const info = MODAL_DATA[btn.dataset.modal];
    if (!info || !modal) return;
    modalBadge.textContent = info.badge;
    modalTitle.textContent = info.title;
    modalDesc.textContent = info.desc;
    modalList.innerHTML = info.list.map((li) => `<li>${li}</li>`).join('');
    modal.hidden = false;
  });
});

function closeModal() {
  if (modal) modal.hidden = true;
}
document.getElementById('modalClose')?.addEventListener('click', closeModal);
document.getElementById('modalBackdrop')?.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// 글자 크기 조절 (접근성)
let fontScale = 1;
const fontBtn = document.getElementById('fontSizeToggle');
fontBtn?.addEventListener('click', () => {
  fontScale = fontScale >= 1.15 ? 1 : +(fontScale + 0.08).toFixed(2);
  document.documentElement.style.setProperty('--font-scale', fontScale);
  fontBtn.textContent = fontScale > 1 ? `가(${Math.round(fontScale * 100)}%)` : '가+';
});

// 모바일 메뉴 토글
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  if (mobileNav) mobileNav.hidden = isOpen;
});
document.querySelectorAll('.mobile-nav__link').forEach((link) => {
  link.addEventListener('click', () => {
    if (mobileNav) mobileNav.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// 초기 탭 렌더링
renderTab('rnd');
