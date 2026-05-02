import { CheckCircle2, CircleX, Info, TriangleAlert } from 'lucide-solid';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

// 图标映射表
const variantIcons = {
	info: Info,
	warning: TriangleAlert,
	success: CheckCircle2,
	destructive: CircleX,
} as const;

type AlertProps = Parameters<typeof Alert>[0];

export function UxAlert(props: Omit<AlertProps, 'title'> & {
	title?: JSX.Element;
	description?: JSX.Element;
	icon?: JSX.Element;
}) {
	const variant = props.variant || 'info';
	const Icon = variantIcons[variant] ?? Info;
	return (
		<Alert className={props.className} variant={variant} {...props}>
			{props.icon ? props.icon : <Icon />}

			{props.title && <AlertTitle>{props.title}</AlertTitle>}
			<AlertDescription>{props.description}</AlertDescription>
		</Alert>
	);
}
