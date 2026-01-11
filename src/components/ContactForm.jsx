const ContactForm = () => {
  const styles = "";
  const input_styles = "block";

  return (
    <form className={styles}>
      <div>
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          name="nombre"
          id="nombre"
          required
          className={input_styles}
        />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          required
          className={input_styles}
        />
      </div>
      <div>
        <label htmlFor="motivo">Motivo</label>
        <select name="motivo" id="motivo" required className={input_styles}>
          <option value="" selected disabled>
            Seleccione una opción
          </option>
          <option value="">Colaboración</option>
          <option value="">Trabajo</option>
          <option value="">Otro</option>
        </select>
      </div>
      <div>
        <label htmlFor="mensaje">Mensaje (opcional)</label>
        <textarea
          name="mensaje"
          id="mensaje"
          className={input_styles}
        ></textarea>
      </div>
      <div>
        <button type="submit">Enviar</button>
      </div>
    </form>
  );
};

export default ContactForm;
