import BrandMark from "../common/BrandMark";

const Footer = () => {
  return (
    <footer className="footer">
      <h3 className="footer-brand">
        <BrandMark className="brand-mark--inverse" />
      </h3>
      <p>
        A connected hospital care platform for patients and clinical teams.
      </p>
      <p className="copyright">
        © {new Date().getFullYear()} Vitaora Health. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;