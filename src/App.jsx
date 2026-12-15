import Background from './components/Background.jsx';
import Navbar from './components/Navbar.jsx';
import { Hero, Pricing, Roadmap, WhyAI, About, Founder } from './components/Sections.jsx';
import ApplyForm from './components/ApplyForm.jsx';
import { FAQ, Contact, Footer } from './components/FaqContactFooter.jsx';

export default function App() {
  return (
    <>
      <Background />
      <Navbar />
      <main>
        <Hero /><Pricing /><Roadmap /><WhyAI /><About /><Founder /><ApplyForm /><FAQ /><Contact />
      </main>
      <Footer />
    </>
  );
}
