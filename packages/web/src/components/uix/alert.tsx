import { splitProps } from 'solid-js';
import { CheckCircle2, CircleX, Info, TriangleAlert } from 'lucide-solid';
import { Alert, AlertDescription, AlertTitle } from '#/components/ui/alert';
import type { ComponentProps, JSX } from 'solid-js';

// 图标映射表
const variantIcons = {
	info: Info,
	warning: TriangleAlert,
	success: CheckCircle2,
	destructive: CircleX,
} as const;

type UxAlertVariant = keyof typeof variantIcons;

export function UxAlert(allProps: Omit<ComponentProps<typeof Alert>, 'title' | 'variant'> & {
	title?: JSX.Element;
	description?: JSX.Element;
	icon?: JSX.Element;
	variant?: UxAlertVariant;
}) {
	const [local, others] = splitProps(allProps, ['title', 'description', 'icon', 'variant']);
	const Icon = variantIcons[local.variant || 'info'];
	const alertVariant = local.variant === 'destructive' ? 'destructive' : 'default';

	return (
		<Alert  variant={alertVariant} {...others}>
			{local.icon ? local.icon : <Icon />}

			{local.title && <AlertTitle>{local.title}</AlertTitle>}
			<AlertDescription>{local.description}</AlertDescription>
		</Alert>
	);
}
