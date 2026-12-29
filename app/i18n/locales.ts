// Copyright (c) 2026 Cloudflare, Inc.
// Licensed under the Apache 2.0 license found in the LICENSE file or at:
//     https://opensource.org/licenses/Apache-2.0

export const LOCALES = [
	"en",
	"ko",
	"ja",
	"zh-CN",
	"zh-TW",
	"es",
	"fr",
	"de",
	"pt-BR",
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_STORAGE_KEY = "agentic-inbox.locale";

export const LOCALE_META: Record<
	Locale,
	{ nativeName: string; htmlLang: string }
> = {
	en: { nativeName: "English", htmlLang: "en" },
	ko: { nativeName: "한국어", htmlLang: "ko" },
	ja: { nativeName: "日本語", htmlLang: "ja" },
	"zh-CN": { nativeName: "简体中文", htmlLang: "zh-CN" },
	"zh-TW": { nativeName: "繁體中文", htmlLang: "zh-TW" },
	es: { nativeName: "Español", htmlLang: "es" },
	fr: { nativeName: "Français", htmlLang: "fr" },
	de: { nativeName: "Deutsch", htmlLang: "de" },
	"pt-BR": { nativeName: "Português (Brasil)", htmlLang: "pt-BR" },
};

export function isLocale(value: string | null | undefined): value is Locale {
	return !!value && (LOCALES as readonly string[]).includes(value);
}

export function readStoredLocale(): Locale {
	if (typeof window === "undefined") return DEFAULT_LOCALE;
	try {
		const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
		return isLocale(stored) ? stored : DEFAULT_LOCALE;
	} catch {
		return DEFAULT_LOCALE;
	}
}

export function persistLocale(locale: Locale) {
	try {
		window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
	} catch {
		// Ignore quota / private-mode failures.
	}
}
