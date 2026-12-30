import { Route, Routes } from "react-router";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import DetailPage from "./pages/DetailPage";
import MainPage from "./pages/MainPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
 return (
  <>
   <Header />
   <Routes>
    <Route path="/" element={<MainPage />} />
    <Route path="/detail/:id" element={<DetailPage />} />
    <Route path="*" element={<NotFoundPage />} />
   </Routes>
   <Footer />
  </>
 );
}

export default App;
