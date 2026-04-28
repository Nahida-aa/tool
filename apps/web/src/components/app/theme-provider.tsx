import {
	createContext,
	createEffect,
	createSignal,
	type JSX,
	onCleanup,
	onMount,
	useContext,
} from 'solid-js';
import { isServer } from 'solid-js/web';

export type Theme = 'dark' | 'light' | 'system';

type ThemeProviderState = {
	theme: () => Theme;
	setTheme: (theme: Theme) => void;
	systemTheme: () => 'light' | 'dark';
};

const ThemeProviderContext = createContext<ThemeProviderState>();

export function ThemeProvider(props: {
	children: JSX.Element;
	defaultTheme?: Theme;
	storageKey?: string;
}) {
	const storageKey = props.storageKey ?? 'vite-ui-theme';

	const [theme, _setTheme] = createSignal<Theme>(
		props.defaultTheme ?? 'system',
	);

	const [systemTheme, setSystemTheme] = createSignal<'light' | 'dark'>(
		'light',
	);

	const [mounted, setMounted] = createSignal(!isServer);

	onMount(() => {
		setMounted(true);

		const savedTheme = localStorage.getItem(storageKey) as Theme;
		if (savedTheme) {
			_setTheme(savedTheme);
		}

		setSystemTheme(
			window.matchMedia('(prefers-color-scheme: dark)').matches
				? 'dark'
				: 'light',
		);

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleChange = () =>
			setSystemTheme(mediaQuery.matches ? 'dark' : 'light');

		mediaQuery.addEventListener('change', handleChange);
		onCleanup(() => mediaQuery.removeEventListener('change', handleChange));
	});

	createEffect(() => {
		if (!mounted()) return;

		const root = window.document.documentElement;
		const activeTheme = theme() === 'system' ? systemTheme() : theme();

		root.classList.remove('light', 'dark');
		root.classList.add(activeTheme);
	});

	const value = {
		theme,
		setTheme: (newTheme: Theme) => {
			localStorage.setItem(storageKey, newTheme);
			_setTheme(newTheme);
		},
		systemTheme,
	};

	return (
		<ThemeProviderContext.Provider value={value}>
			{props.children}
		</ThemeProviderContext.Provider>
	);
}

export const useTheme = () => {
	const context = useContext(ThemeProviderContext);
	if (!context) throw new Error('useTheme must be used within a ThemeProvider');
	return context;
};
