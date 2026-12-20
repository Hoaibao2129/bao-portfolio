import { Footer, Header } from './components/layout';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Stack } from './sections/Stack';
import styles from './App.module.css';

export function App() {
  return (
    <>
      <Header />
      <Hero />
      <main className={styles.main}>
        <About />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
