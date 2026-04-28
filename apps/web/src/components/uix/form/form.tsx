import { Button, type ButtonProps } from '#/components/ui/button.tsx';
import { Spinner } from '#/components/ui/spinner.tsx';
import { createFormHookContexts, createFormHook } from '@tanstack/solid-form'
import type { JSX } from 'solid-js';

// export useFieldContext for use in your custom components
export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts()

export const Form = (props: {
	class?: string;
	children: JSX.Element;
	onSubmit?: () => void | Promise<void>;
	id?: string;
}) => {
	return (
		<form
			class={props.class}
			onSubmit={async (e) => {
				e.preventDefault();
				try {
					await props.onSubmit?.();
				} catch (error) {
					// toastError(error);
          console.error('Form submission error:', error);
				}
			}}
			id={props.id}
		>
			{props.children}
		</form>
	);
};
type SubmitButtonProps = ButtonProps & {
  	label?: string;
	class?: string;
	icon?: JSX.Element;
  isPending?: boolean;
}
export const SubmitButton = ({
  	label = '提交',
  icon,
  ...props
}:SubmitButtonProps) => <Button
					{...props}
					type="submit"
			
				>
					{icon ? (
						<span class={`shrink-0  ${props.isPending ? 'animate-spin' : ''}`}>
							{icon}
						</span>
					) : (
						props.isPending && <Spinner />
					)}
					{label}
				</Button>
export const SubscribeSubmitButton = ({
	label = '提交',
	canSubmitDefault = false,
	...props
}: SubmitButtonProps & {
	canSubmitDefault?: boolean;
}) => {
	const form = useFormContext();
	return (
		<form.Subscribe
			selector={(state) => {
				return {
					canNext: state.errors.length === 0,
					isSubmitting: state.isSubmitting,
					isDefaultValue: state.isDefaultValue,
				};
			}}
		>
			{(state) => (
				<SubmitButton
					{...props}
					type="submit"
					disabled={
						state().isSubmitting || !state().canNext || (state().isDefaultValue && !canSubmitDefault)
					}
          isPending={state().isSubmitting}
				/>
			)}
		</form.Subscribe>
	);
};