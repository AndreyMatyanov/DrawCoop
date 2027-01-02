import { Typography } from '@heroui/react';

export function WelcomeBrandBanner() {
    return (
        <div className="mb-6 max-w-sm top-5 drop-shadow-[0_1px_2px_rgba(15,23,42,0.85)] lg:mb-0 lg:text-left lg:absolute lg:left-10">
            <Typography.Heading
                weight="semibold"
                className="font-bold uppercase tracking-wider text-accent-foreground"
            >
                DrawCoop
            </Typography.Heading>
            <Typography.Paragraph className="mt-2 text-lg text-accent-foreground">
                Real-time collaborative whiteboard for quick sketching and
                visual teamwork.
            </Typography.Paragraph>
        </div>
    );
}
