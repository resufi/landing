import {
	APP_URL,
	DEFILLAMA_URL,
	GITHUB_URL,
	TELEGRAM_URL,
	X_URL,
	asset,
} from "@/lib/config";
import css from "./Footer.module.css";

/**
 * Social glyphs are drawn as paths rather than pulled from an icon package so
 * the footer stays a handful of bytes and inherits the text colour in both
 * themes. Most marks are 24×24; the DefiLlama llama keeps its native 64×64
 * artwork so it stays recognisable at footer size. The llama path is the
 * monochrome cut of the official mark from DefiLlama's og-cards-v2 logo:
 * the D is drawn in currentColor and the llama head plus rays are knocked out
 * (single evenodd path), which keeps it legible in black and white.
 */
const ICONS = [
	{
		label: "X",
		href: X_URL,
		viewBox: "0 0 24 24",
		size: 18,
		path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z",
	},
	{
		label: "GitHub",
		href: GITHUB_URL,
		viewBox: "0 0 24 24",
		size: 18,
		path: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
	},
	{
		label: "Telegram",
		href: TELEGRAM_URL,
		viewBox: "0 0 24 24",
		size: 18,
		path: "M21.94 4.6 18.7 19.9c-.24 1.08-.88 1.35-1.78.84l-4.9-3.62-2.36 2.28c-.26.26-.48.48-.98.48l.35-4.99 9.1-8.22c.4-.35-.09-.55-.62-.2L6.24 13.2 1.41 11.7c-1.05-.33-1.07-1.05.22-1.55l18.9-7.28c.87-.32 1.63.2 1.41 1.73Z",
	},
	{
		label: "DefiLlama",
		href: DEFILLAMA_URL,
		viewBox: "0 0 64 64",
		size: 20,
		fillRule: "evenodd" as const,
		path: "M24.76 20.83a9 9 0 0 0-1.17 3.15c-1.27.36-2.25 1.9-2.25 3.76v.01c0 1.65.77 3.07 1.84 3.6l-.6 18.05-.36 10.59h-9.97a5.05 5.05 0 0 1-5.05-5.04V9.05A5.05 5.05 0 0 1 12.25 4H28.8a28 28 0 0 1 12.75 3.06l2.41 1.4h.01A28 28 0 0 1 56.8 32a28 28 0 0 1-15.1 24.84l-.84-25.23v-.27l.18-.1c.99-.6 1.67-1.94 1.67-3.5l-.03-.55c-.17-1.61-1.07-2.9-2.22-3.2a8 8 0 0 0-1.17-3.17 1.9 1.9 0 0 0 1.39-.88c1.15-1.7 2.7-3.47 3.9-6.24l.05-.12a1 1 0 0 0-.13-1.06h-.01a1 1 0 0 0-.23-.23c-.42-.3-1-.24-1.35.13-1.78 1.7-3.8 2.05-4.96 3.63a3 3 0 0 0-.35-.57 2.7 2.7 0 0 0-1.28-.89 2.4 2.4 0 0 0-1.77.09 2.64 2.64 0 0 0-5.06 0 2.6 2.6 0 0 0-3.05.8l-.22.3-.13.27c-1.23-1.68-3.46-2.2-5.31-3.96a.74.74 0 0 0-1.05-.05l-.1.1a1.5 1.5 0 0 0-.17 1.52q.72 1.66 1.54 2.9c.72 1.13 1.45 2.07 2.1 2.97l.28.41q.1.15.22.29.47.5 1.16.6m19.46 2.07.06.09c.4.56 1.18.7 1.74.3l3.16-2.28a.85.85 0 0 0 .3-1.18.85.85 0 0 0-1.16-.31l-3.55 1.6-.12.06c-.49.3-.7.87-.56 1.4q.04.16.13.32m-29.28 8.46a1.5 1.5 0 0 0-1.84-.75l-1.36.47a1.04 1.04 0 0 0 0 1.96l1.36.46c.46.16.98.09 1.38-.2.61-.44.8-1.26.46-1.94m-.77 13.3c.22.39.7.55 1.1.36l3.54-1.6.12-.07a1.24 1.24 0 0 0 .45-1.7l-.06-.1a1.25 1.25 0 0 0-1.75-.28l-3.15 2.27a.85.85 0 0 0-.24 1.12zm5.22-21.77.06-.12a1.24 1.24 0 0 0-.63-1.64l-3.55-1.59a.84.84 0 1 0-.85 1.46l3.15 2.29q.45.33 1 .2.52-.13.81-.6zm33.6 9.17a1 1 0 0 0-.7-.98l-1.36-.47a1.53 1.53 0 1 0 0 2.89l1.36-.46a1 1 0 0 0 .7-.98m-3.56 12.6a.85.85 0 0 0-.24-1.12l-3.16-2.27-.11-.07a1.24 1.24 0 0 0-1.7.45l-.06.13c-.27.62 0 1.35.63 1.63l3.55 1.6c.4.18.86.03 1.08-.35zM34.55 28.37l-1.42 1.3a1 1 0 0 0-.25.43l-.43 1.81a.4.4 0 0 1-.43.33.4.4 0 0 1-.42-.33l-.45-1.8a1 1 0 0 0-.25-.43l-1.42-1.3a.43.43 0 0 1 0-.6.4.4 0 0 1 .36-.14l2.13.29h.11l.17-.02 1.96-.27a.4.4 0 0 1 .43.24.4.4 0 0 1-.1.5z",
	},
] as const;

export function Footer() {
	return (
		<footer className={css.footer}>
			<a className={css.brand} href={APP_URL}>
				<img className={css.mark} src={asset("/favicon.svg")} alt="" width={22} height={22} />
				<span className={css.wordmark}>Resu</span>
			</a>

			<nav className={css.social} aria-label="Resu elsewhere">
				{ICONS.map((icon) => (
					<a
						key={icon.label}
						className={css.icon}
						href={icon.href}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={icon.label}
						title={icon.label}
					>
						<svg viewBox={icon.viewBox} width={icon.size} height={icon.size} aria-hidden="true">
							<path
								d={icon.path}
								fill="currentColor"
								fillRule={"fillRule" in icon ? icon.fillRule : "nonzero"}
							/>
						</svg>
					</a>
				))}
			</nav>
		</footer>
	);
}
