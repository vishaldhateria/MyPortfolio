import Image from 'next/image'

type MediaImageProps = {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}

export function MediaImage({
  src,
  alt,
  className = 'object-cover',
  sizes = '(min-width: 1024px) 768px, 100vw',
  priority = false,
}: MediaImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  )
}
