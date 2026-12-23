export type FooterGuideLinkProps = {
 label: string;
};

function FooterGuideLink({ label }: FooterGuideLinkProps) {
 return (
  <li>
   <a
    href="#"
    className="
   flex w-fit items-center gap-1 leading-6 font-extrabold
   text-footer-link"
   >
    {label}
    <img
     src="/assets/icons/guide_chevron_dw24.svg"
     alt="다운 아이콘"
     className="size-5 -rotate-90"
    />
   </a>
  </li>
 );
}

export default FooterGuideLink;
