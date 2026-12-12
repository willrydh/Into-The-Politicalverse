import { insightPath, insightSource, type InsightKind } from "./insights";

type GoogleWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
const advertisementsDenied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };

// Called only after the shared consent and authenticated-admin checks pass.
// Google never receives query strings, candidate names, search text or page titles.
export function startGoogleAnalytics(id: unknown, allowed: () => boolean) {
    if (location.origin !== "https://politicalverse.se" || typeof id !== "string" || !/^G-[A-Z0-9]{6,20}$/.test(id) || !allowed())
        return null;
    const target = window as GoogleWindow;
    let stopped = false, path = insightPath(location.pathname);
    const referringSource = insightSource(document.referrer);
    let referrer = ["direct", "other"].includes(referringSource) ? "" : `https://${referringSource}/`;
    target.dataLayer ??= [];
    // gtag requires an Arguments command, rather than a GTM-style array.
    // eslint-disable-next-line prefer-rest-params
    target.gtag ??= function () { target.dataLayer!.push(arguments); };
    const tag = (...args: unknown[]) => { if (!stopped && allowed()) target.gtag!(...args); };
    const pageParameters = () => ({ page_location: `https://politicalverse.se${path}`, page_referrer: referrer, page_title: `Politicalverse · ${path}` });
    Reflect.set(target, `ga-disable-${id}`, false);
    tag("consent", "default", { ...advertisementsDenied, analytics_storage: "denied" });
    tag("consent", "update", { ...advertisementsDenied, analytics_storage: "granted" });
    tag("js", new Date());
    tag("config", id, { ...pageParameters(), send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 60 * 86400, cookie_update: false });
    if (!document.getElementById("pv-ga4")) {
        const script = document.createElement("script");
        script.id = "pv-ga4";
        script.async = true;
        script.referrerPolicy = "no-referrer";
        script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
        document.head.appendChild(script);
    }
    return {
        page(next: string) {
            const sanitized = insightPath(next);
            if (sanitized !== path) referrer = `https://politicalverse.se${path}`;
            path = sanitized;
            tag("set", pageParameters());
            tag("event", "page_view", { ...pageParameters(), send_to: id });
        },
        event(kind: InsightKind, label: string, value: number) {
            const names: Partial<Record<InsightKind, string>> = { pocketpolitics: "pocketpolitics_click", source_open: "source_open", filter_change: "filter_change", table_sort: "table_sort", search: "search_used", scroll: "scroll_depth", LCP: "web_vital", INP: "web_vital", CLS: "web_vital", script_error: "script_error", resource_error: "resource_error" };
            const name = names[kind];
            if (!name) return;
            const parameters: Record<string, string | number> = { ...pageParameters(), send_to: id };
            if (kind === "scroll" && ["50", "90"].includes(label)) parameters.percent_scrolled = Number(label);
            if (kind === "source_open" && ["val.se", "historik.val.se", "valresultat.svt.se", "scb.se"].includes(label)) parameters.source_domain = label;
            if (["LCP", "INP", "CLS"].includes(kind) && Number.isFinite(value)) { parameters.metric_name = kind; parameters.value = value; }
            tag("event", name, parameters);
        },
        stop() {
            stopped = true;
            Reflect.set(target, `ga-disable-${id}`, true);
            // Also drop events queued before a blocked/slow tag finishes loading.
            if (!allowed()) target.dataLayer?.splice(0);
        },
    };
}
