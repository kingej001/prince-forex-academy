import logo from './logo.svg';
import './App.css';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import CoursesSection from './components/CoursesSection/CoursesSection';
import AboutSection from './components/AboutSection/AboutSection';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import Footer from './components/Footer/Footer';
function App() {
  return (
    <div className="App">
      <header className="App-header">
      <Header />
      <HeroSection />
      <AboutSection />
      <CoursesSection />
      <WhyChooseUs />
      <Footer/>
      </header>
    </div>
  );
}

export default App;
