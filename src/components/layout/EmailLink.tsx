// Cloudflare otherwise replaces mailto links with a JavaScript-only decoder.
// Only these fixed literals may be inserted between its opt-out markers.
const links = {
  nav: '<a class="write" href="mailto:dhiman.seal@hotmail.com">Email ↗</a>',
  action:
    '<a class="primary" href="mailto:dhiman.seal@hotmail.com">Email me ↗</a>',
  address:
    '<a href="mailto:dhiman.seal@hotmail.com">dhiman.seal@hotmail.com</a>',
};

export function EmailLink({ variant }: { variant: keyof typeof links }) {
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: `<!--email_off-->${links[variant]}<!--/email_off-->`,
      }}
    />
  );
}
