 import { Header } from "./components/Header"
 import { Footer } from "./components/Footer"
 import { Interface } from "./components/Interface"
 import { Services } from "./components/Services"
 import { Contacts } from "./components/Contacts"
 import { About } from "./components/About"
import { Form } from "./components/Form"
import { Seo } from "./components/Seo"
import { FloatingWhatsApp } from "./components/FloatingWhatsApp"
import { CallToAction } from "./components/CallToAction"
import { FAQ } from "./components/FAQ"
import { CarBrandsCarousel } from "./components/CarBrandsCarousel"


function App() {
 

  return (
    <>
      <Seo />
      <Header/>
      <main id="main-content">
        <Interface/>
        <CarBrandsCarousel />
        <About/>
        <Services/>
        <CallToAction />
        <FAQ />
        <Contacts/>
        <section className="px-6 pb-20" aria-labelledby="contact-form-title">
          <Form />
        </section>
      </main>
      <Footer/>
        <FloatingWhatsApp />
    </>
  )
}

export default App
