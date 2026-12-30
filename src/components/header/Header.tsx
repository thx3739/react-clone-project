import { Link } from "react-router";
import IconButton from "./IconButton";
import LanguageSelect from "./LanguageSelect";
import NavItem from "./NavItem";

function Header() {
 return (
  <header
   className="
    fixed inset-x-0 top-0 z-110 h-header bg-neutral shadow-[1px_1px_6px_rgb(26_26_26/12%)]"
  >
   <div className="mx-auto flex h-full max-w-content items-center justify-between">
    {/* 로고 */}
    <h1>
     <Link to="/" className="flex items-center justify-center w-52.5">
      <img
       src="/assets/images/logo_big.png"
       alt="대한민국 구석구석"
       className="shrink-0 w-full"
      />
     </Link>
    </h1>

    {/* 메뉴: NavItem 5개 */}
    <nav className="h-full">
     <ul className="h-full flex gap-8">
      <NavItem kind="menu" label="여행" />
      <NavItem kind="menu-ai" label="추천" />
      <NavItem kind="link" label="테마" />
      <NavItem kind="link" label="지역" />
      <NavItem kind="link" label="디지털관광주민증" />
     </ul>
    </nav>

    {/* 오른쪽 유틸 기능 모음 */}
    <div className="flex h-9.5 items-center gap-3">
     {/* 검색 버튼 */}
     <button
      type="button"
      aria-label="검색 버튼"
      className="
      flex items-center justify-center rounded-full bg-primary cursor-pointer size-9"
     >
      <img
       src="/assets/icons/guide_search24.svg"
       alt="검색 버튼 아이콘"
       className="size-4.5 brightness-0 invert"
      />
     </button>

     <IconButton
      kind="link"
      label="이용 가이드"
      icon="/assets/icons/menu_info20.svg"
     />
     <IconButton kind="link" label="로그인" icon="/assets/icons/login24.svg" />
     <IconButton
      kind="link"
      label="여행지도"
      icon="/assets/icons/travelmap24.svg"
     />
     <LanguageSelect />
    </div>
   </div>
  </header>
 );
}

export default Header;
