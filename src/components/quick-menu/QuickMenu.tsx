import { Swiper, SwiperSlide } from "swiper/react";
import SectionTitle from "../common/SectionTitle";
import { quickMenuItems } from "../../data/quickMenu";
import QuickMenuItem from "./QuickMenuItem";

function QuickMenu() {
 return (
  <section className="mx-auto mt-15.5 w-content pb-section">
   <SectionTitle>
    완벽한 여행 준비를 위한 <strong>구석구석 서비스</strong>
   </SectionTitle>

   <Swiper slidesPerView="auto" spaceBetween={22.75} className="pt-8!">
    {quickMenuItems.map((item) => (
     <SwiperSlide key={item.label} className="w-30.5!">
      <QuickMenuItem icon={item.icon} label={item.label} />
     </SwiperSlide>
    ))}
   </Swiper>
  </section>
 );
}

export default QuickMenu;
