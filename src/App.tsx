import {Navbar} from "./components/layout/Navbar"
import { Hero } from "./components/layout/Hero"

function App() {
  return (
    <>
    <main className="relative md:h-screen h-5/12 max-h-[1440px] overflow-x-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="relative w-full overflow-clip h-full  flex before:h-full before:w-full before:absolute before:hero-gradient before:-z-10">
          <img
            src="./images/background.jpg"
            alt="background image"
            className="absolute inset-0 md:scale-105 scale-100 w-full h-full object-cover xl:object-[100px_-370px] 2xl:object-[center_center] -z-20"/>
        </div>
    
        </div>
        <Navbar />

        <Hero />
        
    </main>
    <div className="text-white bg-amber-600 h-60">Rest of the content</div>
    </>
  )
}



export default App
