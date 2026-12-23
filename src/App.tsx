import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";

function App() {
 return (
  <>
   <Header />
   <main className="pt-header">
    <Hero />
   </main>
   <Footer />
  </>
 );
}

export default App;
