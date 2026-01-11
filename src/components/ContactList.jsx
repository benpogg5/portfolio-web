const ContactList = () => {
  const styles = "flex flex-row gap-1 flex-wrap justify-center";
  const anchor_styles = "hover:underline";

  return (
    <ul className={styles}>
      <li>
        <a href="" target="_blank" className={anchor_styles}>
          Email
        </a>
      </li>
      <li>
        <a href="" target="_blank" className={anchor_styles}>
          LinkedIn
        </a>
      </li>
      <li>
        <a href="" target="_blank" className={anchor_styles}>
          GitHub
        </a>
      </li>
    </ul>
  );
};

export default ContactList;
