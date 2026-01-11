import ContactForm from "./ContactForm";
import ContactList from "./ContactList";

const Content = () => {
  const styles = "w-full max-w-2xl mx-auto flex flex-col gap-8";
  const heading_styles = "text-2xl";

  return (
    <main className={styles}>
      <section id="inicio">
        <h1 className="text-4xl">Benjamín Poggio</h1>
        <p className="text-xl">Desarrollador web frontend</p>
        <ContactList />
      </section>
      <section id="experiencia">
        <h2 className={heading_styles}>Experiencia</h2>
      </section>
      <section id="proyectos">
        <h2 className={heading_styles}>Proyectos</h2>
      </section>
      <section id="sobre-mi">
        <h2 className={heading_styles}>Sobre mí</h2>
        <div>
          <p className="max-w-[50ch]">
            Soy un desarrollador web frontend certificado por Meta.
          </p>
          <p className="max-w-[50ch]">
            Mis habilidades se basan en React y JavaScript.
          </p>
          <p className="max-w-[50ch]">
            Tengo un Bachiller de Informática realizado en UTU.
          </p>
        </div>
      </section>
      <section id="contacto">
        <h2 className={heading_styles}>Contacto</h2>
        <ContactForm />
        <ContactList />
      </section>
    </main>
  );
};

export default Content;
