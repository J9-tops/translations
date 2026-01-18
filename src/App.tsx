import { useIntlayer } from "react-intlayer";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import './App.css'

function App() {
  const { heroSection, featuresSection } = useIntlayer("landing-page");

  return (
    <>
      <LanguageSwitcher />
      <div className="container" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <section className="hero" style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <h1>{heroSection.title}</h1>
          <p style={{ fontSize: '1.2rem', color: '#666' }}>{heroSection.subtitle}</p>
        </section>
        
        <section className="features" style={{ padding: '2rem', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          <h2>{featuresSection.title}</h2>
          <p>{featuresSection.description}</p>
        </section>
      </div>
    </>
  )
}

export default App
