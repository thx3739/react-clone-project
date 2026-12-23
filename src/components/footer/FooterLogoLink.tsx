export type FooterLogoLinkProps = {
 image: string;
 alt: string;
};

function FooterLogoLink({ image, alt }: FooterLogoLinkProps) {
 return (
  <li>
   <a href="#" className="block h-6.5">
    <img src={image} alt={alt} className="h-full w-auto" />
   </a>
  </li>
 );
}

export default FooterLogoLink;
