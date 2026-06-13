import logoSrc from '../assets/logo.png'

interface ProductImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  showBrand?: boolean
}

export default function ProductImage({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  showBrand = true,
}: ProductImageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img src={src} alt={alt} className={imgClassName} />

      {showBrand && (
        <>
          {/* Gradient that covers any existing branding at bottom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          {/* ATA logo overlay */}
          <div className="absolute bottom-3 left-4 flex items-center gap-2">
            <img
              src={logoSrc}
              alt="Anonymous Trading Award"
              className="h-5 w-auto opacity-95"
              style={{ filter: 'brightness(1.1)' }}
            />
          </div>
        </>
      )}
    </div>
  )
}
