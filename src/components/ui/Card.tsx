import Link from "next/link";
import Image from "next/image";

interface CardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  href?: string;
  className?: string;
  children?: React.ReactNode;
}

export function Card({ title, description, imageSrc, href, className = "", children }: CardProps) {
  const content = (
    <div
      className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${className}`}
    >
      {imageSrc && (
        <div className="relative h-56 overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
      )}
      <div className={`p-6 ${imageSrc ? "relative -mt-12 z-10" : ""}`}>
        <h3 className={`text-xl font-bold ${imageSrc ? "text-white" : "text-jsl-black"} mb-2`}>
          {title}
        </h3>
        {description && (
          <p className={`${imageSrc ? "text-gray-200" : "text-jsl-gray"} text-sm leading-relaxed`}>
            {description}
          </p>
        )}
        {children}
      </div>
      {href && (
        <div className="absolute inset-0 flex items-end justify-start p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-jsl-red font-semibold flex items-center gap-2">
            Learn More
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}


