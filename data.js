'use strict';

// 소프트웨어학과 홈페이지 데이터
//   화면에 나오는 내용은 이 파일만 고치면 된다.
//   출처: software.smu.ac.kr (2026-11-26 확인)

// ===== 학과 강점 =====
// fn: 강점을 코드처럼 보여 주는 한 줄
const STRENGTHS = [
    {
        fn: 'study(theory=3, lab=3)',
        title: '이론 3시간 + 실습 3시간',
        desc: '파이썬·C 프로그래밍, 자료구조, 알고리즘, 운영체제 같은 핵심 과목은 매주 6시간 수업으로 기초를 단단히 다집니다.'
    },
    {
        fn: 'choose(track)',
        title: '6개의 진로 트랙',
        desc: 'AI·빅데이터, 보안, IoT, 임베디드, 데이터베이스까지. 원하는 진로에 맞춰 과목을 골라 듣는 로드맵을 제공합니다.'
    },
    {
        fn: 'deploy(to="industry")',
        title: '현장과 함께하는 4년',
        desc: '현장실무프로젝트, 국내·해외 인턴십, 전문가 세미나, CEO 강좌로 산업 현장을 미리 경험합니다.'
    }
];

// ===== 진로 트랙 (SM-CDR) =====
// file: 트랙을 파일 이름처럼 보여 준다
const TRACKS = [
    { file: 'ai.py', title: '빅데이터 · 인공지능', job: 'AI 소프트웨어 전문가' },
    { file: 'bigdata.sql', title: '빅데이터', job: '빅데이터 소프트웨어 전문가' },
    { file: 'security.rs', title: '블록체인 · 정보보호', job: '보안 전문가' },
    { file: 'iot.c', title: '네트워크 · 사물인터넷', job: 'IoT 소프트웨어 전문가' },
    { file: 'embedded.cpp', title: '임베디드 소프트웨어', job: '임베디드 소프트웨어 전문가' },
    { file: 'database.sql', title: '데이터베이스', job: '데이터베이스 전문가' }
];

// 졸업생이 진출한 기업 (졸업 후 진로 페이지 기준)
const COMPANIES = ['네이버 라인', '카카오', '넥슨', 'SK C&C', 'KT', 'LG CNS', '삼성전자'];

// ===== 학생 활동 =====
// hash: 커밋 기록처럼 보여 주는 짧은 기호
const ACTIVITIES = [
    { hash: 'a1f3c09', tag: 'exhibition', title: '졸업작품 전시회', desc: '4년 동안 배운 것을 모아 직접 만든 소프트웨어를 전시하고 발표합니다.' },
    { hash: '7be2d41', tag: 'capstone', title: '캡스톤디자인 경진대회', desc: '팀을 이뤄 실제 문제를 정하고, 기획부터 개발까지 한 학기 동안 해결합니다.' },
    { hash: 'c94e0a2', tag: 'hackathon', title: '공모전 · 해커톤', desc: '데이터 활용 공모전, 해커톤, 경진대회에 도전하며 실력을 겨룹니다.' }
];

// ===== 학과 소식 (날짜순으로 정렬해서 보여 준다) =====
const NEWS_BASE = 'https://software.smu.ac.kr/software/community/notice.do?mode=view&articleNo=';
const NEWS = [
    { date: '2026-11-24', title: '2027학년도 1학기 진입 미래설계학기(학점)제 신청 안내', url: NEWS_BASE + '770648' },
    { date: '2026-11-20', title: '학과 전공교육과정 의견 수렴 설문조사', url: NEWS_BASE + '770495' },
    { date: '2026-11-13', title: '2026학년도 2학기 캡스톤디자인 경진대회 참가신청 안내', url: NEWS_BASE + '770273' },
    { date: '2026-11-10', title: '2026년 졸업심사 결과 및 졸업작품 전시회 안내', url: NEWS_BASE + '770179' }
];
