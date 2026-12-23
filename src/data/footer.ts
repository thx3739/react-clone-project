import type { FooterLogoLinkProps } from "../components/footer/FooterLogoLink";
import type { FooterQuickLinkProps } from "../components/footer/FooterQuickLink";
import type { SnsLinkProps } from "../components/footer/SnsLink";
import type { TermsLinkProps } from "../components/footer/TermsLink";

// 관련 링크 칸 (첫 칸 "관광안내 1330, 지역번호 +120" 제외)
export const quickLinks: FooterQuickLinkProps[] = [
 { kind: "link", label: "관광정보 수정/신규요청" },
 { kind: "toggle", label: "관광정보" },
 { kind: "toggle", label: "유관기관" },
];

// 회사 정보 오른쪽 바로가기
export const guideLinks: string[] = ["이용 가이드", "찾아오시는 길"];

// sns 아이콘
export const snsLinks: SnsLinkProps[] = [
 { name: "블로그", icon: "/assets/icons/sns_naverblog24.svg" },
 { name: "페이스북", icon: "/assets/icons/sns_facebook24.svg" },
 { name: "카카오 스토리", icon: "/assets/icons/sns_kakaostory24.svg" },
 { name: "엑스", icon: "/assets/icons/sns_x24.svg" },
 { name: "인스타그램", icon: "/assets/icons/sns_instagram24.svg" },
 { name: "네이버밴드", icon: "/assets/icons/sns_naverband24.svg" },
];

// 약관 링크 (emphasis: 파란 글자로 강조)
export const termsLinks: TermsLinkProps[] = [
 { label: "개인정보처리방침", emphasis: true },
 { label: "이용약관", emphasis: false },
 { label: "위치기반서비스 이용약관", emphasis: false },
 { label: "개인위치정보 처리방침", emphasis: false },
 { label: "저작권정책", emphasis: false },
 { label: "고객서비스헌장", emphasis: false },
 { label: "전자우편무단수집거부", emphasis: false },
 { label: "자주 묻는 질문", emphasis: false },
 { label: "사이트맵", emphasis: false },
];

// 인증 마크
export const logoLinks: FooterLogoLinkProps[] = [
 { image: "/assets/images/foot_logo_tourapi.png", alt: "TourAPI 4.0" },
 {
  image: "/assets/images/foot_logo_waweb.png",
  alt: "(사)한국장애인단체총연합회 한국웹접근성인증평가원 웹 접근성 우수사이트 인증마크(WA인증마크)",
 },
 {
  image: "/assets/images/foot_logo_ministry_culture.png",
  alt: "문화체육관광부",
 },
];
