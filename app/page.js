import Navbar   from '../components/Navbar'
import Hero     from '../components/Hero'
import About    from '../components/About'
import Features from '../components/Features'
import Demo     from '../components/Demo'
import Tests    from '../components/Tests'
import Stack    from '../components/Stack'
import Footer   from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar   />
      <Hero     />
      <About    />
      <Features />
      <Demo     />
      <Tests    />
      <Stack    />
      <Footer   />
    </main>
  )
}
