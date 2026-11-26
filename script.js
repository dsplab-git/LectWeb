'use strict';

// 소프트웨어학과 홈페이지 공통 스크립트
//   모든 페이지에서 data.js 다음에 불러온다.
//   페이지에 해당 영역(id)이 있을 때만 채우므로, 다른 페이지에서도 그대로 쓸 수 있다.

// ===== 보조 함수 =====
// 요소를 만들고 글자를 넣는다 (글자는 textContent로 넣어 안전하게 처리)
function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function pad2(number) {
    return String(number).padStart(2, '0');
}

// ===== 메인: 첫 화면 터미널 =====
// 글자는 HTML에 이미 들어 있다. 움직임을 줄이는 설정이 아니면, 명령은 타이핑하듯, 결과는 한 번에 보여 준다.
function playTerminal() {
    const term = document.getElementById('term');
    if (!term) return;

    // 트랙 목록은 data.js에서 가져와 맞춘다
    const tracksLine = document.getElementById('term-tracks');
    if (tracksLine) {
        tracksLine.textContent = TRACKS.map(function (track) {
            return track.file;
        }).join('  ');
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lines = Array.from(term.querySelectorAll('.term__line'));
    lines.forEach(function (line) {
        line.hidden = true;
    });

    let index = 0;

    function next() {
        if (index >= lines.length) return;
        const line = lines[index];
        index += 1;
        line.hidden = false;

        const cmd = line.querySelector('.term__cmd');
        if (!cmd) {
            setTimeout(next, 260);   // 결과 줄은 바로 보여 준다
            return;
        }

        // 명령 줄: 한 글자씩
        const full = cmd.textContent;
        let count = 0;
        cmd.textContent = '';
        const timer = setInterval(function () {
            count += 1;
            cmd.textContent = full.slice(0, count);
            if (count >= full.length) {
                clearInterval(timer);
                setTimeout(next, 320);
            }
        }, 55);
    }

    setTimeout(next, 400);
}

// ===== 메인: 학과 강점 =====
function renderStrengths() {
    const list = document.getElementById('strengths');
    if (!list) return;
    list.replaceChildren(...STRENGTHS.map(function (item, index) {
        const card = createEl('li', 'strength');

        // 'study(theory=3, lab=3)'에서 함수 이름과 괄호 안을 나눠 색을 다르게 칠한다
        const open = item.fn.indexOf('(');
        const fn = createEl('p', 'strength__fn');
        fn.setAttribute('aria-hidden', 'true');
        fn.append(
            createEl('span', 'c-key', 'def '),
            createEl('span', 'c-fn', item.fn.slice(0, open)),
            createEl('span', 'c-var', item.fn.slice(open)),
            ':'
        );

        card.append(
            createEl('p', 'strength__no', pad2(index + 1) + ' /'),
            fn,
            createEl('h3', '', item.title),
            createEl('p', '', item.desc)
        );
        return card;
    }));
}

// ===== 메인: 진로 트랙과 진출 기업 =====
function renderTracks() {
    const list = document.getElementById('tracks');
    if (!list) return;
    list.replaceChildren(...TRACKS.map(function (track, index) {
        const card = createEl('li', 'track');

        const tab = createEl('div', 'track__tab');
        tab.setAttribute('aria-hidden', 'true');
        tab.append(createEl('b', '', track.file), createEl('span', 'track__no', 'track.' + pad2(index + 1)));

        const body = createEl('div', 'track__body');
        body.append(createEl('h3', '', track.title), createEl('p', '', track.job));

        card.append(tab, body);
        return card;
    }));
}

// import { 네이버 라인, 카카오, ... } from '졸업생'; 모양으로 보여 준다
function renderImports() {
    const box = document.getElementById('imports');
    if (!box) return;
    box.setAttribute('aria-label', '졸업생 진출 기업: ' + COMPANIES.join(', '));

    box.append(createEl('span', 'c-key', 'import'), ' { ');
    COMPANIES.forEach(function (name, index) {
        box.append(createEl('span', 'c-var', name));
        if (index < COMPANIES.length - 1) box.append(', ');
    });
    box.append(' } ', createEl('span', 'c-key', 'from'), ' ', createEl('span', 'c-str', "'졸업생'"), ';');
}

// ===== 메인: 학생 활동 (git log 모양) =====
function renderActivities() {
    const list = document.getElementById('activities');
    if (!list) return;
    list.replaceChildren(...ACTIVITIES.map(function (item) {
        const row = createEl('li', 'commit');
        const graph = createEl('span', 'commit__graph');
        graph.setAttribute('aria-hidden', 'true');

        const meta = createEl('p', 'commit__meta');
        meta.setAttribute('aria-hidden', 'true');
        meta.append(createEl('span', 'commit__hash', item.hash), createEl('span', 'commit__tag', item.tag));

        const body = createEl('div');
        body.append(meta, createEl('h3', '', item.title), createEl('p', '', item.desc));

        row.append(graph, body);
        return row;
    }));
}

// ===== 메인: 학과 소식 (최신 3개) =====
function renderNews() {
    const list = document.getElementById('news');
    if (!list) return;
    const latest = NEWS.slice()
        .sort(function (a, b) {
            return b.date.localeCompare(a.date);
        })
        .slice(0, 3);

    list.replaceChildren(...latest.map(function (item) {
        const row = createEl('li');
        const link = createEl('a');
        link.href = item.url;

        const date = createEl('time', 'news__date', item.date);
        date.dateTime = item.date;
        const arrow = createEl('span', 'news__arrow', '→');
        arrow.setAttribute('aria-hidden', 'true');

        link.append(date, createEl('span', 'news__title', item.title), arrow);
        row.append(link);
        return row;
    }));
}

// ===== 공통: 모바일 메뉴 =====
function setupNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? 'close' : 'menu';
    }

    toggle.addEventListener('click', function () {
        setOpen(!nav.classList.contains('is-open'));
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            setOpen(false);
            toggle.focus();
        }
    });
}

// ===== 시작 =====
function init() {
    setupNav();
    playTerminal();
    renderStrengths();
    renderTracks();
    renderImports();
    renderActivities();
    renderNews();
}

document.addEventListener('DOMContentLoaded', init);
