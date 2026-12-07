/* Speculation Rules — tells supporting browsers (Chrome) to prefetch same-origin
   pages when the user hovers or starts to click a link ("moderate" eagerness),
   so navigations to the contact/quote page and nav links feel instant.
   Prefetch only (never prerender) so analytics/consent code never fires before
   an actual click. Browsers without support ignore this block. */
export default function SpeculationRules() {
  const rules = {
    prefetch: [
      {
        source: 'document',
        where: {
          and: [{ href_matches: '/*' }, { not: { href_matches: '/api/*' } }],
        },
        eagerness: 'moderate',
      },
    ],
  };

  return (
    <script
      type="speculationrules"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(rules) }}
    />
  );
}
