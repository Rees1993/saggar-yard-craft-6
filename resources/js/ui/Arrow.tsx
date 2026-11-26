export function Arrow({ direction = 'right', className = '' }: { direction?: 'right' | 'left' | 'down'; className?: string }) {
    const motion = {
        right: 'group-hover:translate-x-0.75 group-focus-visible:translate-x-0.75',
        left: 'rotate-180 group-hover:-translate-x-0.75 group-focus-visible:-translate-x-0.75',
        down: 'rotate-90 group-hover:translate-y-0.75 group-focus-visible:translate-y-0.75',
    }[direction];
    return <svg className={`size-[1.15em] shrink-0 motion-safe:transition-transform ${motion} ${className}`.trim()} viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M3.5 10h12.5M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
