// Copyright (c) 2026 Cloudflare, Inc.
// Licensed under the Apache 2.0 license found in the LICENSE file or at:
//     https://opensource.org/licenses/Apache-2.0

import { de } from "./de";
import { en, type MessageKey, type Messages } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { ja } from "./ja";
import { ko } from "./ko";
import type { Locale } from "./locales";
import { ptBR } from "./pt-BR";
import { zhCN } from "./zh-CN";
import { zhTW } from "./zh-TW";

export const messages: Record<Locale, Messages> = {
	en,
	ko,
	ja,
	"zh-CN": zhCN,
	"zh-TW": zhTW,
	es,
	fr,
	de,
	"pt-BR": ptBR,
};

export type TranslateVars = Record<string, string | number>;

export function translate(
	locale: Locale,
	key: MessageKey,
	vars?: TranslateVars,
): string {
	const template = messages[locale][key] ?? messages.en[key] ?? key;
	if (!vars) return template;
	return template.replace(/\{(\w+)\}/g, (_, name: string) =>
		vars[name] == null ? `{${name}}` : String(vars[name]),
	);
}
