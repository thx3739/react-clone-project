export type QuickMenuItemProps = {
  icon: string;
  label: string;
};

function QuickMenuItem({ icon, label }: QuickMenuItemProps) {
  return (
    <a href="#" className="flex flex-col items-center">
      <span
        className="flex size-22 items-center justify-center
   rounded-[36px] shadow-[0_0_6px_rgb(26_26_26/15%)]"
      >
        <img src={icon} alt={label} className="w-15" />
      </span>

      <strong className="pt-4 text-[18px] leading-[1.2] font-semibold tracking-tighter">
        {label}
      </strong>
    </a>
  );
}

export default QuickMenuItem;
