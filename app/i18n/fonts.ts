// Copyright (c) 2026 Cloudflare, Inc.
// Licensed under the Apache 2.0 license found in the LICENSE file or at:
//     https://opensource.org/licenses/Apache-2.0

import type { Locale } from "./locales";

const FONT_LINK_ID = "locale-font";
const FONT_CSS_VAR = "--font-ui";

/** Google Fonts family optimized for each UI locale. */
export const LOCALE_FONT_FAMILY: Record<Locale, string> = {
	en: "Noto Sans",
	ko: "Noto Sans KR",
	ja: "Noto Sans JP",
	"zh-CN": "Noto Sans SC",
	"zh-TW": "Noto Sans TC",
	es: "Noto Sans",
	fr: "Noto Sans",
	de: "Noto Sans",
	"pt-BR": "Noto Sans",
};

export function localeFontHref(locale: Locale): string {
	const family = LOCALE_FONT_FAMILY[locale].replace(/ /g, "+");
	return `https://fonts.googleapis.com/css2?family=${family}:wght@400;500;600;700&display=swap`;
}

export function applyLocaleFont(locale: Locale) {
	if (typeof document === "undefined") return;

	const family = LOCALE_FONT_FAMILY[locale];
	document.documentElement.style.setProperty(FONT_CSS_VAR, `"${family}"`);

	const href = localeFontHref(locale);
	let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
	if (!link) {
		link = document.createElement("link");
		link.id = FONT_LINK_ID;
		link.rel = "stylesheet";
		document.head.appendChild(link);
	}
	if (link.getAttribute("href") !== href) {
		link.setAttribute("href", href);
	}
}
