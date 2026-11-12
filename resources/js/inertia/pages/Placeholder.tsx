import { Head, usePage } from '@inertiajs/react';
import { Placeholder as PlaceholderBody } from '@ui/Placeholder';
import { Switcher } from '@ui/Switcher';
import type { ShowcaseData } from '@ui/types';

export default function Placeholder({ path }: { path: string }) {
    const { showcase } = usePage<{ showcase: ShowcaseData }>().props;
    const renderer = showcase.renderers.find((r) => r.key === 'inertia');

    return (
        <>
            <Head title={showcase.name} />
            <Switcher showcase={showcase} />
            <PlaceholderBody name={showcase.name} path={path} renderer={renderer} />
        </>
    );
}
