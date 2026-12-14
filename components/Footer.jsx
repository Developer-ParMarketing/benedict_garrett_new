import {
  FaFacebookF,
  FaImdb,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="sprockets" />
      <h3>Benedict Garrett</h3>
      <p>British Actor • Media Personality • Public Speaker</p>
      <p>Mumbai | London | Los Angeles | New York</p>
      <ul className="social">
        <li>
          <a href="https://www.facebook.com/benedictpgarrett" target="_blank">
            <FaFacebookF />
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/benedictgarrett" target="_blank">
            <FaInstagram />
          </a>
        </li>
        <li>
          <a href="https://www.imdb.com/name/nm3181496" target="_blank">
            <FaImdb />
          </a>
        </li>
        <li>
          <a href="https://www.youtube.com/@bendi_g" target="_blank">
            <FaYoutube />
          </a>
        </li>
        <li>
          <a href="https://x.com/BenedictGarrett" target="_blank">
            <FaXTwitter />
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/benedictgarrett?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
          >
            <FaLinkedin />
          </a>
        </li>
      </ul>
      <small>© 2026 Benedict Garrett. All Rights Reserved.</small>
    </footer>
  );
}
