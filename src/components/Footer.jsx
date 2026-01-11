const Footer = () => {
  const styles = "w-full text-center";
  const anchor_styles = "hover:underline";

  return (
    <footer className={styles}>
      <p>
        &copy; 2025{" "}
        <a href="" target="_blank" className={anchor_styles}>
          Benjamín Poggio
        </a>
        . Todos los derechos reservados.
      </p>
    </footer>
  );
};

export default Footer;
