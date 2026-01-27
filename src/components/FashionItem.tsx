import Image from "next/image";

interface FashionItemProps {
  id: number;
  className?: string;
}

export function FashionItem({ id, className = "" }: FashionItemProps) {
  return (
    <div 
      className={`aspect-[2/3] bg-transparent border border-white border-opacity-20 flex items-center justify-center hover:scale-110 transition-transform duration-200 cursor-pointer ${className}`}
    >
      <Image 
        src={`/assets/fashion-item-${id}.svg`} 
        alt={`Fashion item ${id}`}
        width={150}
        height={225}
        className="w-3/4 h-3/4 object-contain"
      />
    </div>
  );
}