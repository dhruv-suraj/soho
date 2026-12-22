interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const columns: FooterColumn[] = [
  {
    heading: "Studio",
    links: [
      { label: "Projects", href: "#projects" },
      { label: "Gallery", href: "#gallery" },
      { label: "Philosophy", href: "#philosophy" },
      { label: "Services", href: "#services" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "Our Story", href: "#philosophy" },
      { label: "Process", href: "#services" },
      { label: "Press", href: "#journal" },
      { label: "Careers", href: "#contact" },
    ],
  },
  {
    heading: "Clients",
    links: [
      { label: "Start a Project", href: "#contact" },
      { label: "FAQ", href: "#contact" },
      { label: "Trade Program", href: "#contact" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  {
    heading: "Follow",
    links: [
      { label: "Instagram", href: "#" },
      { label: "Pinterest", href: "#" },
      { label: "Newsletter", href: "#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#top" className="logo">
            SOHO
          </a>
          <p>© 2026 SOHO Studio. All rights reserved.</p>
        </div>
        <div className="footer-cols">
          {columns.map((col) => (
            <div key={col.heading}>
              <h4>{col.heading}</h4>
              {col.links.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
