// Copyright (c) 2026 Cloudflare, Inc.
// Licensed under the Apache 2.0 license found in the LICENSE file or at:
//     https://opensource.org/licenses/Apache-2.0

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useLayoutEffect,
	useState,
	type ReactNode,
} from "react";
import { Folders } from "shared/folders";
import type { MessageKey } from "./en";
import {
	DEFAULT_LOCALE,
	LOCALE_META,
	persistLocale,
	readStoredLocale,
	type Locale,
} from "./locales";
import { applyLocaleFont } from "./fonts";
import { translate, type TranslateVars } from "./messages";

const SYSTEM_FOLDER_KEYS = {
	[Folders.INBOX]: "folders.inbox",
	[Folders.SENT]: "folders.sent",
	[Folders.DRAFT]: "folders.draft",
	[Folders.ARCHIVE]: "folders.archive",
	[Folders.TRASH]: "folders.trash",
	[Folders.SPAM]: "folders.spam",
} as const satisfies Record<string, MessageKey>;

interface I18nContextValue {
	locale: Locale;
	setLocale: (locale: Locale) => void;
	t: (key: MessageKey, vars?: TranslateVars) => string;
	folderLabel: (folderId: string, fallbackName?: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const useIsomorphicLayoutEffect =
	typeof window === "undefined" ? useEffect : useLayoutEffect;

export function I18nProvider({ children }: { children: ReactNode }) {
	const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
	const [hydrated, setHydrated] = useState(false);

	useIsomorphicLayoutEffect(() => {
		const stored = readStoredLocale();
		setLocaleState(stored);
		// Load the stored locale's font immediately so we never fetch the
		// default English family first.
		applyLocaleFont(stored);
		setHydrated(true);
	}, []);

	useEffect(() => {
		document.documentElement.lang = LOCALE_META[locale].htmlLang;
		document.title = translate(locale, "app.title");
		if (hydrated) applyLocaleFont(locale);
	}, [locale, hydrated]);

	const setLocale = (next: Locale) => {
		persistLocale(next);
		setLocaleState(next);
	};

	const t = useCallback(
		(key: MessageKey, vars?: TranslateVars) => translate(locale, key, vars),
		[locale],
	);

	const folderLabel = useCallback(
		(folderId: string, fallbackName?: string) => {
			const key =
				SYSTEM_FOLDER_KEYS[
					folderId.toLowerCase() as keyof typeof SYSTEM_FOLDER_KEYS
				];
			if (key) return t(key);
			if (fallbackName) return fallbackName;
			return folderId.charAt(0).toUpperCase() + folderId.slice(1);
		},
		[t],
	);

	return (
		<I18nContext.Provider value={{ locale, setLocale, t, folderLabel }}>
			{children}
		</I18nContext.Provider>
	);
}

export function useI18n() {
	const value = useContext(I18nContext);
	if (!value) {
		throw new Error("useI18n must be used within I18nProvider");
	}
	return value;
}

export type { Locale, MessageKey };
export { LOCALES, LOCALE_META } from "./locales";
