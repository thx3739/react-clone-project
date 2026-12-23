export type SnsLinkProps = {
 name: string;
 icon: string;
};

function SnsLink({ name, icon }: SnsLinkProps) {
 return (
  <li>
   <a
    href="#"
    aria-label={`대한민국 구석구석 ${name} 새창 열림`}
    target="_blank"
    className="flex size-10.5 items-center justify-center rounded-full
    border border-footer-line bg-surface"
   >
    <img src={icon} alt={name} className="size-6" />
   </a>
  </li>
 );
}

export default SnsLink;
