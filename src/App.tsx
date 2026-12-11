import Hero from './components/hero'
import Navbar from './components/navbar'
import Footer from './components/footer.tsx'
import Featured from './components/featProj.tsx'

function App() {

  return (
    <div>
      <Navbar/>

      <div className='p-15'>
        <div className='w-full h-full'>
          <Hero/>
        </div>
        <div id='projects' className='pt-10'>
          <Featured/>
        </div>
      </div>
      
      <Footer/>
    </div>
        
  )
}

export default App
