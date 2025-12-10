import { entradas } from "./data/entradas";
import './App.css'
import type { Entrada } from "./types/entrada";
import Header from './components/Header';
import Footer from './components/footer';
import BlogPost from "./components/BlogPost";

const App = () => {
  const entrada: Entrada = entradas[0];

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        { entrada == undefined ? <p>La entrada no existe</p> : 
        <>
          <BlogPost entradaMostrada={entrada} />
        </>
        }
      </main>
      <Footer />
    </div>
  );
};

export default App;
