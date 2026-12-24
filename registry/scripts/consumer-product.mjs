export const product = {
  activity: (aliases) =>
    'import {ReleaseActivityChart as Activity} from "' +
    aliases.components +
    '/blocks/release-activity-chart";',
  records: () => "@/records",
  style: "base-nova",
  ui: (aliases) => aliases.ui,
  themeRoot: "html",
  baseToken: "--neu-surface",
  theme: "style-sage",
  initUtils: true,
  customAliases: true,
  customCss: ":root, .dark { --neu-radius-control: 13px; }",
  fixture({ aliases, existing }) {
    if (!existing) return { imports: "" };
    return {
      imports: `import {RevenueChart} from "${aliases.components}/blocks/revenue-chart";
import {summarizeAnalytics} from "${aliases.lib}/analytics-model";`,
      content:
        '<section aria-label="Installed chart"><RevenueChart data={summarizeAnalytics([{date:"2026-03-01",channel:"Direct",visits:10,convertedVisits:2,revenueCents:120000,targetCents:100000}],1)} /></section>',
    };
  },
  async verify({ scenario, button, page, expect }) {
    await expect(button).toHaveCSS("border-top-width", "1px");
    if (scenario !== "existing") return;
    await expect(button).toHaveCSS("border-radius", "13px");
    const chart = page.getByRole("region", { name: "Installed chart" });
    const toggle = chart.getByRole("checkbox");
    const checked = await toggle.isChecked();
    await toggle.click();
    await expect(toggle).toBeChecked({ checked: !checked });
    await chart.locator("summary").click();
    await expect(chart.locator("tbody tr")).toHaveCount(1);
    await expect(chart.locator("tbody")).toContainText("1,200");
  },
};
