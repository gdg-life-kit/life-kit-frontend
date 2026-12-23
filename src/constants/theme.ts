import { StyleSheet } from 'react-native';

// 피그마 Design 페이지의 색상 스타일(Primary/*, Gray Scale/*)과 화면에서 쓰인 값입니다.
export const colors = {
  // Primary
  ink: '#1f2a22',
  muteGreen: '#5b6b5f',
  cream: '#fff9e5',
  yellow: '#e8a94a',
  deepGreen: '#2f5d3a',

  // Gray Scale
  white: '#ffffff',
  gray200: '#cccccc',
  gray300: '#aaaaaa',
  gray400: '#888888',
  gray500: '#666666',
  gray600: '#444444',
  black: '#000000',

  // 화면별 보조 색
  title: '#1d242e',
  slate: '#526070',
  sage: '#d9e5dc', // 선택된 항목, 반려동물 카드 배경
  mint: '#e2f6e7', // 대리인 가입 카드 배경
  mintLight: '#e5f5e9', // 인계 대리인 카드, 담당자 뱃지
  mintPale: '#f9fffb',
  beige: '#efe6c8', // 진행 바 트랙, 구분선
  sand: '#d6d0b9', // 마이페이지 카드 테두리
  heroSub: '#e4e0d2',
  warningBg: '#ffebb4',
  warningText: '#825717',
  dangerBg: '#f4d3d3',
  danger: '#9b0000',
  switchOn: '#37d950',
  switchOff: '#d9d9d9',

  // 대리인·인계 화면
  homeBg: '#f2faf4', // 새 홈 화면 배경
  leaf: '#2b8340', // 홈 인계 시작하기 버튼, 진행 바
  leafTrack: '#d8ffe1',
  mintBorder: '#b5cdbc', // 대상·문자 카드 테두리
  mintStroke: '#96cca3', // 완료·알림 카드 테두리
  doneBadge: '#b4debf',
  peach: '#ffd99f', // 담당자·대기 뱃지
  rejectBg: '#ffd2d2',
  rejectDeep: '#8d3333',
  rejectText: '#892222',
  decorOuter: '#f8e6aa', // 배경 장식 원
  decorInner: '#d6f3bf',
  gray100: '#e9e9e9',
};

// Android는 fontWeight로 굵기를 고르지 못해서 굵기마다 폰트 이름을 따로 씁니다.
export const fonts = {
  regular: 'Pretendard-Regular',
  medium: 'Pretendard-Medium',
  semiBold: 'Pretendard-SemiBold',
  bold: 'Pretendard-Bold',
};

// 여러 화면에서 반복되는 글자 스타일
export const textStyles = StyleSheet.create({
  /** 화면 제목: 안녕하세요!, 마이페이지, 생활 정보 등록 … */
  pageTitle: { fontFamily: fonts.bold, fontSize: 32, lineHeight: 38, color: colors.deepGreen },
  /** 화면 제목 아래 안내 문구 */
  pageSubtitle: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 17, color: colors.slate },
  /** 섹션 제목: 업무 선택, 담당자 정보 … */
  sectionTitle: { fontFamily: fonts.bold, fontSize: 20, lineHeight: 24, color: colors.ink },
});
