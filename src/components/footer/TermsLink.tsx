export type TermsLinkProps = {
 label: string;
 emphasis: boolean;
};

function TermsLink({ label, emphasis }: TermsLinkProps) {
 return (
  <li>
   <a
    href="#"
    className={`block px-0.5 ${
     emphasis ? `font-semibold text-footer-emphasis` : `text-footer-link`
    }`}
   >
    {label}
   </a>
  </li>
 );
}

export default TermsLink;
