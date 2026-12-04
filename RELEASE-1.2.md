# Alta Mare 1.2

Published to the [Webflow staging subdomain](https://alta-mare-yacht-services.webflow.io/) on 2026-12-04. Webflow task `145eb710-8d34-4bdd-8f1f-c7f7e5f85bb3`.

Ten Head style injectors are served by three immutable bundles under dist/layout. The original slot and style order is preserved. Rollback uses release/1.1 and the original Webflow registered script list. Revert the native image loading settings to auto on the Services and Projects Selected Works cards and Journal Post Related cards when rolling back those changes.

Services, Projects, and Journal retain their Webflow CMS field bindings. Below-fold CMS card loading uses native lazy loading. Tested CMS images lack srcset. Source assets and dimensions are preserved.

Cold Chromium, 850px high, unthrottled, no scroll. Image transfer over 6.5s, before → after: Home 1440px 877995 → 877694 bytes, Marine Leather 390px 9381416 → 956233 bytes, Interior 390px 1502103 → 823560 bytes. Blocking Head scripts including captcha 14 → 7 Home, 11 → 6 internal. Home LCP 3.048 → 2.700 s. Safari and Lighthouse Mobile acceptance are still open. One Interior DOMContentLoaded run timed out, followed by a successful rerun.
