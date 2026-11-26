import type { SiteImageData } from './site-types';

export function SiteImage({ image, className, sizes = '100vw', eager = false }: { image: SiteImageData; className?: string; sizes?: string; eager?: boolean }) {
    return <img src={image.src} srcSet={image.srcset} sizes={sizes} width={image.width} height={image.height} style={{ objectPosition: image.position, backgroundImage: image.placeholder ? `url('${image.placeholder}')` : undefined }} alt={image.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className={`bg-cover ${className ?? ''}`.trim()} />;
}
