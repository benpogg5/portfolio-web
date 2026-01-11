import Content from "./components/Content";
import Footer from "./components/Footer";
import Header from "./components/Header";

const App = () => {
  const styles =
    "text-base font-mono grid grid-rows-[auto_1fr_auto] gap-2 min-h-dvh p-2";

  return (
    <div className={styles}>
      <Header />
      <Content />
      <Footer />
    </div>
  );
};

export default App;
