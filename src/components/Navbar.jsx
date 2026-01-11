const Navbar = () => {
  const styles = "max-w-full flex flex-row gap-1 flex-wrap justify-center";
  const anchor_styles = "hover:underline";

  return (
    <nav className={styles}>
      <a href="#inicio" className={anchor_styles}>
        Inicio
      </a>
      <a href="#experiencia" className={anchor_styles}>
        Experiencia
      </a>
      <a href="#proyectos" className={anchor_styles}>
        Proyectos
      </a>
      <a href="#sobre-mi" className={anchor_styles}>
        Sobre mí
      </a>
      <a href="#contacto" className={anchor_styles}>
        Contacto
      </a>
    </nav>
  );
};

export default Navbar;
