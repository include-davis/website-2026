import Image from "next/image";
import Link from "next/link";
import { footerLinks, contactEmail } from "@/data/navLinks";
import { InstagramIcon, MailIcon, LinkedInIcon } from "./socialIcons";
import styles from "./Footer.module.scss";

const socials = [
  { href: "https://www.instagram.com/includedavis/", label: "Instagram", Icon: InstagramIcon },
  { href: `mailto:${contactEmail}`, label: "Email", Icon: MailIcon },
  { href: "https://www.linkedin.com/company/includedavis/", label: "LinkedIn", Icon: LinkedInIcon },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <Image
            src="/images/footer-mascot-logo.png"
            alt="#include home"
            width={200}
            height={234}
          />
        </Link>

        <div className={styles.connect}>
          <h2 className={styles.heading}>Let’s Connect</h2>
          <p className={styles.text}>
            Want to work with us? Contact us at{" "}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>!
          </p>

          <ul className={styles.socials}>
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  className={styles.socialButton}
                  aria-label={label}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>

          <p className={styles.text}>
            Made with <span aria-label="love">💜</span> by #include at UC Davis
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            {footerLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}