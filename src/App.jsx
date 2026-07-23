import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <Card
          title="HTML"
          description="Structure of web pages."
        />

        <Card
          title="CSS"
          description="Used to style web pages."
        />

        <Card
          title="JavaScript"
          description="Adds interactivity to websites."
        />

        <Button text="Learn More" />

        <Form />
      </main>

      <Footer />
    </>
  );
}

export default App;