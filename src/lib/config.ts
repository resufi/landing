export const APP_URL = "https://app.resu.finance";
/** Mixpanel project token (public by design: it ships in the page). EU region. */
export const MIXPANEL_TOKEN = "ca2dfe38c80b5aabe5abfae773fed336";
export const GITHUB_URL = "https://github.com/resufi";
export const X_URL = "https://x.com/ResuProtocol";
export const TELEGRAM_URL = "https://t.me/Resu_Protocol";
export const DEFILLAMA_URL = "https://defillama.com/protocol/resu";

export const TAGLINE = "Resu — choose your risk on any asset";

export const DESCRIPTION =
	"Risk-graded yield, built for tokenized real-world assets — and ETH, " +
	"staking tokens and more. Deposit once and choose a tier: protected and " +
	"steady, or aggressive and high-upside. Live on 7 chains.";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: `/${string}`): string {
	return `${BASE_PATH}${path}`;
}
