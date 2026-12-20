function RssIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="5" cy="19" r="2" />
      <path d="M3 10v3a8 8 0 0 1 8 8h3A11 11 0 0 0 3 10Z" />
      <path d="M3 3v3c8.284 0 15 6.716 15 15h3C21 11.059 12.941 3 3 3Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        transform="translate(1.2 1.2) scale(0.9)"
        d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 1.8 3.3 1.28.1-.73.4-1.22.73-1.5-2.51-.29-5.15-1.26-5.15-5.59 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.44.11-3 0 0 .95-.3 3.1 1.16a10.75 10.75 0 0 1 5.64 0c2.16-1.46 3.1-1.16 3.1-1.16.62 1.56.23 2.72.12 3 .72.79 1.15 1.8 1.15 3.03 0 4.34-2.64 5.3-5.16 5.58.41.36.78 1.04.78 2.1v3.13c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"
      />
    </svg>
  );
}

function ZennIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path
        transform="translate(2.64 2.64) scale(0.78)"
        d="M.264 23.771h4.984c.264 0 .498-.147.645-.352L19.614.874c.176-.293-.029-.645-.381-.645h-4.72c-.235 0-.44.117-.557.323L.03 23.361c-.088.176.029.41.234.41zM17.445 23.419l6.479-10.408c.205-.323-.029-.733-.41-.733h-4.691c-.176 0-.352.088-.44.235l-6.655 10.643c-.176.264.029.616.352.616h4.779c.234-.001.468-.118.586-.353z"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.4.51A3 3 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3 3 0 0 0 2.1 2.12c1.85.51 9.4.51 9.4.51s7.55 0 9.4-.51a3 3 0 0 0 2.1-2.12c.5-1.88.5-5.8.5-5.8s0-3.92-.5-5.8ZM9.55 15.6V8.4L15.8 12l-6.25 3.6Z" />
    </svg>
  );
}

const socialLinks = [
  {
    href: "https://github.com/bafubafu-bafuu",
    label: "GitHub",
    Icon: GitHubIcon,
  },
  {
    href: "https://zenn.dev/bafubafu_bafuu",
    label: "Zenn",
    Icon: ZennIcon,
  },
  {
    href: "https://www.youtube.com/@bafubafu_bafuu",
    label: "YouTube",
    Icon: YouTubeIcon,
  },
];

export default function ContactSection() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <h2 className="section-title" id="contact-title">
        Contact
      </h2>
      <div className="section-content contact-content">
        <p className="contact-note">お仕事のご相談やご質問など、お気軽にどうぞ。</p>
        <a className="contact-primary" href="mailto:bafubafu_bafuu@puripuri.dev">
          bafubafu_bafuu@puripuri.dev <span aria-hidden="true">↗</span>
        </a>
        <div className="contact-links">
          <a className="social-link" href="/feed.xml" aria-label="RSSフィードを購読" title="RSSフィードを購読">
            <RssIcon />
          </a>
          {socialLinks.map(({ href, label, Icon }) => (
            <a
              className="social-link"
              href={href}
              key={label}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
