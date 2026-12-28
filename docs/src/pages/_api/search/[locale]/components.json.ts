import { type Locale, locales } from "@/i18n/config";
import { getLocalizedComponentDocs } from "@/i18n/localized-component-docs";

export function getConfig() {
  return { render: "static", staticPaths: [...locales] };
}

export function GET(_request: Request, { params }: { params: { locale: Locale } }) {
  const docs = getLocalizedComponentDocs(params.locale);
  return Response.json(
    Object.fromEntries(
      docs.map(({ slug, description, props, accessibility }) => [
        slug,
        {
          description,
          props: props.map(({ name, description }) => ({ name, description })),
          accessibility,
        },
      ]),
    ),
  );
}
