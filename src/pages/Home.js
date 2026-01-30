import Header from "../components/Header/Header";
import About from "../components/About/about"
import Project from "../components/projects/projects"
import Contact from "../components/Contacts/contact";
import Banner from "../components/Banner/banner";
import Footer from "../components/Footer/footer";

function Home() {
  return (
    <>
      <Header />
      <Banner />
      <About/>
      <Project/>
      <Contact />
      <Footer/>
    </>
  );
}

export default Home;
