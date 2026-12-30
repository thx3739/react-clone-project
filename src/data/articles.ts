// 본문 한 묶음 - 사진은 없을 수도 있음
export type ArticleSectionData = {
 title: string;
 image?: string;
 text: string;
};

export type Article = {
 id: string;
 title: string;
 region: string;
 date: string;
 likeCount: number;
 viewCount: number;
 intro: string[];
 sections: ArticleSectionData[];
};

export const articles: Article[] = [
 {
  id: "a1",
  title: "가을날 가평의 매력을 만끽하러 다녀온 여행",
  region: "경기 가평",
  date: "2026. 12. 1.",
  likeCount: 16,
  viewCount: 378,
  intro: [
   "서울에서 멀지 않은 가평으로 가을 여행을 다녀왔어요.",
   "색색의 건물이 모인 마을을 걷고, 물가에서 천천히 쉬었어요.",
   "하루 동안 걸은 길을 순서대로 소개할게요.",
  ],
  sections: [
   {
    title: "유럽 분위기의 마을 걷기",
    image: "/assets/images/ai_thumb_1.jpg",
    text:
     "색색의 지붕과 작은 골목이 이어져 천천히 걷기 좋았어요. 가게마다 놓인 인형과 그림을 구경하다 보면 한 시간이 금방 지나가요. 오전에 가면 사람이 적어 사진을 찍기 편해요.",
   },
   {
    title: "물가에서 쉬어 가기",
    text:
     "마을을 나와 강가 길을 따라 걸었어요. 물 위로 산이 비쳐서 잠깐 앉아 쉬기 좋았어요. 해가 지기 전에 돌아오면 하루 일정으로 넉넉하고, 저녁은 서울에 돌아와서 먹어도 늦지 않아요.",
   },
  ],
 },
 {
  id: "a2",
  title:
   "천년 폐사지의 여백부터 거장의 예술혼까지, 서산 보원사지·고풍저수지·안견기념관",
  region: "충남 서산",
  date: "2026. 12. 21.",
  likeCount: 5,
  viewCount: 86,
  intro: [
   "옛 절터와 저수지, 화가의 기념관을 하루에 둘러보는 서산 여행이에요.",
   "걷는 시간보다 바라보는 시간이 더 긴, 조용한 길이에요.",
  ],
  sections: [
   {
    title: "빈터가 더 오래 남는 보원사지",
    image: "/assets/images/ai_thumb_6.jpg",
    text:
     "건물은 사라지고 탑과 돌기둥만 남은 절터예요. 비어 있는 자리를 천천히 걸으면 예전에 무엇이 있었을지 떠올려 보게 돼요.",
   },
   {
    title: "고풍저수지에서 안견기념관까지",
    text:
     "저수지 옆에서 잔잔한 물을 바라본 뒤 안견기념관으로 가요. 조선 시대 화가 안견의 그림 이야기를 읽고 나면, 방금 본 풍경이 조금 다르게 보여요.",
   },
  ],
 },
 {
  id: "a3",
  title: "여기소제",
  region: "대전",
  date: "2026. 11. 28.",
  likeCount: 42,
  viewCount: 1530,
  intro: ["오래된 동네의 분위기를 살린 찻집에서 쉬어 가는 대전 여행이에요."],
  sections: [
   {
    title: "차와 케이크로 쉬어 가기",
    image: "/assets/images/ai_thumb_3.jpg",
    text:
     "옛집의 모습과 새로 꾸민 자리가 함께 있어서 구경하는 재미가 있어요. 주말에는 사람이 많으니 조금 이른 시간에 가는 것이 좋아요.",
   },
  ],
 },
 {
  id: "a4",
  title: "흥미로운 기술과 아름다운 물길이 어우러지는 여주 나들이",
  region: "경기 여주",
  date: "2026. 12. 18.",
  likeCount: 9,
  viewCount: 241,
  intro: [
   "실내 전시와 강가 산책을 함께 즐기는 여주 나들이예요.",
   "아이와 함께 가기에도 좋아요.",
  ],
  sections: [
   {
    title: "전화기의 변화를 보는 폰박물관",
    image: "/assets/images/ai_thumb_7.jpg",
    text:
     "처음 보는 옛 전화기부터 익숙한 스마트폰까지 한자리에서 볼 수 있어요. 어른은 옛날 이야기를, 아이는 신기한 모양을 찾느라 바빠요.",
   },
   {
    title: "강바람을 쐬는 남한강출렁다리",
    text:
     "전시를 본 뒤에는 강가로 나와요. 다리 위에서 강을 내려다보며 걷다 보면 답답했던 마음이 시원해져요.",
   },
  ],
 },
 {
  id: "a5",
  title:
   "[토박이연구소] 수능·공시·취업 합격 기도 명당 6곳 :: 칠장사, 팔공산 갓바위, 문경새재, 연주대 응진전, 보리암, 조계사",
  region: "전국",
  date: "2026. 11. 10.",
  likeCount: 1204,
  viewCount: 46200,
  intro: [
   "중요한 시험을 앞두고 마음을 다잡고 싶을 때 찾는 곳을 모았어요.",
   "소원을 빌러 가는 길에 만나는 풍경도 함께 즐겨 보세요.",
  ],
  sections: [
   {
    title: "소원을 비는 마음으로 오르는 길",
    image: "/assets/images/ai_thumb_5.jpg",
    text:
     "산길을 오르며 숨을 고르다 보면 복잡했던 생각이 하나씩 정리돼요. 산에 있는 곳은 편한 신발과 따뜻한 겉옷을 챙겨 가세요.",
   },
  ],
 },
];
