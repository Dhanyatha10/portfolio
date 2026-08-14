import { profile } from "../data/content";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar__brand" href="#top">
        {profile.name}
      </a>
      <nav className="navbar__links">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className="navbar__resume" href="/resume.pdf" target="_blank" rel="noreferrer">
          Resume
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
