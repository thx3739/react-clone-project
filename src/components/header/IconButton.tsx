type IconButtonProps = {
 kind: "link" | "button";
 label: string;
 icon: string;
};

const boxClass = "flex size-9.5 items-center justify-center";

function IconButton({ kind, label, icon }: IconButtonProps) {
 if (kind === "link") {
  return (
   <a href="#" aria-label={label} className={boxClass}>
    <img src={icon} alt="" className="size-6" />
   </a>
  );
 }

 return (
  <button
   type="button"
   aria-label={label}
   className={`${boxClass} cursor-pointer`}
  >
   <img src={icon} alt="" className="size-6" />
  </button>
 );
}

export default IconButton;
