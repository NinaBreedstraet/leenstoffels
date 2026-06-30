import style from "./nav.module.scss";

const Footer = () => {
  return (
    <footer className={style.footer}>
      <img src="/images/Logo2-48.png" alt="Logo" className={style.footerLogo} />
      <p className={style.footerText}>
        &copy; {new Date().getFullYear()} Leen Stoffels
      </p>
    </footer>
  );
};

export default Footer;
