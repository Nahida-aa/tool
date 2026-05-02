'use client';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import type { ErrorComponentProps } from '@tanstack/solid-router';
import { ArrowLeft, RotateCw } from 'lucide-solid';
import { Button } from '#/components/ui/button';
import { UxAlert } from '#/components/uix/alert';
import { Description } from '#/components/uix/label';
import { m } from '#/paraglide/messages.js';

export function ErrorCard(p: ErrorComponentProps) {
	// const t = useTranslations();
	// useEffect(() => {
	//   // Log the error to an error reporting service
	//   console.error(error)
	// }, [error])
	return (
		<div class={'grid place-items-center  w-full h-full my-auto'}>
			<main class="bg-card rounded-md shadow-lg p-4 h-fit sm:max-w-md w-full flex flex-col gap-3">
				{/* <h2>Something went wrong!</h2> */}
				<h2>{p.error.name}</h2>
				<UxAlert variant={'destructive'} title={p.error.message} />
				原因: <Description>{String(p.error.cause)}</Description>
				<Description>{p.info?.componentStack}</Description>
				<Description>{p.error.stack}</Description>
				<div class="grid grid-cols-2 gap-3 mt-2 ">
					<Button variant="secondary" onClick={() => window.history.back()}>
						<ArrowLeft />
						{m.goBack()}
					</Button>
					<Button  onClick={p.reset}>
						<RotateCw />
						{m.tryAgain()}
					</Button>
				</div>
			</main>
		</div>
	);
}
