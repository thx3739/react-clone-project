// 슬라이드 한 장에 들어갈 내용의 약속
export type HeroSlideData = {
 id: number;
 image: string;
 title: string;
 subtitle: string;
};

// 화면에 그릴 때는 Hero의 map이 한 장씩 꺼내 HeroSlide에 넘긴다.
export const heroSlides: HeroSlideData[] = [
 {
  id: 1,
  image: "/assets/images/hero_1.png",
  title: "겨울 여행 일기를 장식할 하이라이트🎇",
  subtitle: "반짝이는 풍경도, 혼자만의 여백도 완벽한 계절",
 },
 {
  id: 2,
  image: "/assets/images/hero_2.png",
  title: "대한민국 명소발굴 100X100 프로젝트!",
  subtitle: "멋진 겨울명소에서 나만의 상상력을 펼쳐보세요!",
 },
 {
  id: 3,
  image: "/assets/images/hero_3.png",
  title: "진주의 오늘을 만나는 로컬 여행",
  subtitle: "진주 남강 따라, 철길 따라👣",
 },
 {
  id: 4,
  image: "/assets/images/hero_4.png",
  title: "수능 스트레스를 날려버릴\n전국 테마파크 & 할인여행지 모음.zip",
  subtitle: "수험생 한정 할인 혜택&선착순 선물까지!",
 },
 {
  id: 5,
  image: "/assets/images/hero_5.png",
  title: "방한 외국인 관광객 2,000만 명 돌파!",
  subtitle: "대한민국 관광이 새로운 역사를 썼습니다.",
 },
 {
  id: 6,
  image: "/assets/images/hero_6.png",
  title: "나를 마주하는 시간, 영남알프스",
  subtitle: "지역관광 부스터 - 밀양 억새 트레킹 후기",
 },
 {
  id: 7,
  image: "/assets/images/hero_7.png",
  title: "블랙프라이데이엔 전통시장으로!",
  subtitle: "레트로 쇼핑 성지에서 즐기는 보물찾기⭐",
 },
 {
  id: 8,
  image: "/assets/images/hero_8.png",
  title: "지금 예약하면 할인까지 부스트!",
  subtitle: "지역관광 부스터 여행상품과 함께, 설레는 여행을 떠나보세요!",
 },
 {
  id: 9,
  image: "/assets/images/hero_9.png",
  title: "머물기만 해도 쉼이 되는 곳🌿",
  subtitle: "해남에서 만나는 정원 속 여유",
 },
 {
  id: 10,
  image: "/assets/images/hero_10.png",
  title: "입장료 0원! 가볍게 즐기는 서산",
  subtitle: "코끼리바위부터 고즈넉한 사찰까지⭐",
 },
];
