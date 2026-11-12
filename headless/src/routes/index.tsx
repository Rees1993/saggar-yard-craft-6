import { createFileRoute, useLocation } from '@tanstack/react-router';
import { Placeholder } from '@ui/Placeholder';
import { Switcher } from '@ui/Switcher';
import { renderers, showcaseFor, showcaseName } from '../showcase';

export const Route = createFileRoute('/')({
    component: HomePage,
});

function HomePage() {
    const { pathname } = useLocation();

    return (
        <>
            <Switcher showcase={showcaseFor(pathname)} />
            <Placeholder name={showcaseName} path={pathname} renderer={renderers.find((r) => r.key === 'headless')} />
        </>
    );
}
