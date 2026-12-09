import Navbar from "./component/Navbar.jsx";
import Footer from "./component/Footer.jsx";
import Hero from "./component/home-page/Hero.jsx";
import Menu from "./component/home-page/Menu.jsx";
import Service from "./component/home-page/Service.jsx";
import Gallery from "./component/home-page/Gallery.jsx";
import Reviews from "./component/home-page/Reviews.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Service />
        <Gallery />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
