// Copyright (c) 2026 Cloudflare, Inc.
// Licensed under the Apache 2.0 license found in the LICENSE file or at:
//     https://opensource.org/licenses/Apache-2.0

import { Button, DropdownMenu } from "@cloudflare/kumo";
import { CaretDownIcon, GlobeIcon } from "@phosphor-icons/react";
import { LOCALES, LOCALE_META, useI18n, type Locale } from "~/i18n";
import { isLocale } from "~/i18n/locales";

export default function LanguageSelector() {
	const { locale, setLocale, t } = useI18n();

	return (
		<DropdownMenu>
			<DropdownMenu.Trigger aria-label={t("language.select")}>
				<Button variant="secondary" icon={<GlobeIcon size={16} />}>
					{LOCALE_META[locale].nativeName}
					<CaretDownIcon size={12} className="text-kumo-subtle" />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end">
				<DropdownMenu.RadioGroup
					value={locale}
					onValueChange={(value) => {
						if (typeof value === "string" && isLocale(value)) {
							setLocale(value as Locale);
						}
					}}
				>
					{LOCALES.map((code) => (
						<DropdownMenu.RadioItem key={code} value={code}>
							<span className={code === locale ? "font-semibold" : undefined}>
								{LOCALE_META[code].nativeName}
							</span>
							<DropdownMenu.RadioItemIndicator />
						</DropdownMenu.RadioItem>
					))}
				</DropdownMenu.RadioGroup>
			</DropdownMenu.Content>
		</DropdownMenu>
	);
}
