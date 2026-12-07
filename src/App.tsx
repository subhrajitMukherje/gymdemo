import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Timetable } from '@/components/Timetable';
import { Fees } from '@/components/Fees';
import { Coaches } from '@/components/Coaches';
import { Gallery } from '@/components/Gallery';
import { Enquiry } from '@/components/Enquiry';
import { Faq } from '@/components/Faq';
import { Location } from '@/components/Location';
import { StickyBar } from '@/components/StickyBar';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Timetable />
        <Fees />
        <Coaches />
        <Gallery />
        <Enquiry />
        <Faq />
        <Location />
      </main>
      <Footer />
      <StickyBar />
    </div>
  );
}

export default App;
