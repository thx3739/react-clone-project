type NavItemProps = {
 kind: "menu" | "menu-ai" | "link";
 label: string;
};

// 세 메뉴 모양이 함께 쓰는 스타일: 글자, 간격
const itemClass =
 "flex h-full items-center gap-2.5 px-2.5 text-title-md leading-none font-semibold tracking-[-0.01em]";

function NavItem({ kind, label }: NavItemProps) {
 if (kind === "link") {
  return (
   <li>
    <a href="#" className={itemClass}>
     {label}
    </a>
   </li>
  );
 }

 return (
  <li>
   <button
    type="button"
    aria-expanded="false"
    className={`${itemClass} cursor-pointer`}
   >
    {label}
    {kind === "menu-ai" && (
     <img
      src="/assets/icons/text_ai15.svg"
      alt="AI"
      className="-ml-1.5 h-4 w-3.75"
     />
    )}
    <img src="/assets/icons/guide_chevron_dw24.svg" alt="" className="size-5" />
   </button>
  </li>
 );
}

export default NavItem;
