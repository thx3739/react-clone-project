import {
 guideLinks,
 logoLinks,
 quickLinks,
 snsLinks,
 termsLinks,
} from "../../data/footer";
import FooterGuideLink from "./FooterGuideLink";
import FooterLogoLink from "./FooterLogoLink";
import FooterQuickLink from "./FooterQuickLink";
import SnsLink from "./SnsLink";
import TermsLink from "./TermsLink";

function Footer() {
 return (
  <footer className="mt-20 border-t border-footer-line bg-footer-bg">
   {/* 관련 링크 4칸 */}
   <div className="bg-surface">
    <ul className="mx-auto flex max-w-content">
     <li className="w-1/4 border-l border-footer-line">
      <a
       href="#"
       className="
        flex h-14 w-full items-center justify-center gap-[7.5%] 
        px-[7.5%] text-footer leading-[1.4]"
      >
       <span
        className="
       flex flex-1 items-center justify-between leading-none"
       >
        관광안내
        <img
         src="/assets/images/foot_logo_1330.png"
         alt="관광안내 1330"
         className="w-12.5 h-5"
        />
       </span>
       <span
        className="
       flex flex-1 items-center justify-between leading-none"
       >
        지역번호
        <img
         src="assets/images/foot_logo_120.png"
         alt="지역번호 120"
         className="w-12.5 h-5"
        />
       </span>
      </a>
     </li>
     {/* FooterQuickLink */}
     {quickLinks.map((link) => (
      <FooterQuickLink key={link.label} kind={link.kind} label={link.label} />
     ))}
    </ul>
   </div>

   {/* 회사 정보 */}
   <div className="border-t border-footer-line py-10">
    <div className="mx-auto max-w-content">
     <a href="#" className="block w-fit">
      <img
       src="/public/assets/images/foot_logo_korea_tourism.png"
       alt="한국관광공"
       className="w-37.5"
      />
     </a>

     <div className="flex justify-between py-10 text-footer">
      <div>
       <address className="not-italic">
        (26464) 강원특별자치도 원주시 세계로 10
       </address>
       <ul className="mt-5 flex flex-col gap-4">
        <li>
         <span className="font-extrabold">대표전화</span> 033-738-3000 (유료,
         평일 09시~18시)
        </li>
        <li>
         <span className="font-extrabold">사업자등록번호</span> 202-81-50707
        </li>
        <li>
         <span className="font-extrabold">통신판매업신고</span>{" "}
         제2009-서울중구-1234호
        </li>
       </ul>
      </div>

      <div className="flex flex-col w-80 justify-end">
       <ul className="flex flex-col gap-2">
        {guideLinks.map((label) => (
         <FooterGuideLink key={label} label={label} />
        ))}
       </ul>

       <ul className="mt-4 flex gap-2">
        {snsLinks.map((sns) => (
         <SnsLink key={sns.name} name={sns.name} icon={sns.icon} />
        ))}
       </ul>
      </div>
     </div>

     {/* 약관 링크, 인증 마크, 저작권 */}
     <div className="border-t border-footer-line pt-10 ">
      <nav className="flex justify-between">
       <ul className="flex w-234 flex-wrap gap-x-6 gap-y-3 text-footer leading-6">
        {termsLinks.map((link) => (
         <TermsLink
          key={link.label}
          label={link.label}
          emphasis={link.emphasis}
         />
        ))}
       </ul>

       <ul className="flex w-80 gap-5">
        {logoLinks.map((logo) => (
         <FooterLogoLink key={logo.image} image={logo.image} alt={logo.alt} />
        ))}
       </ul>
      </nav>
      <p className="mt-6 text-footer">&copy; 한국관광공사</p>
     </div>
    </div>
   </div>
  </footer>
 );
}
export default Footer;
