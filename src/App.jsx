
import { Suspense } from 'react'
import './App.css'
import Bottles from './Components/Bottles/Bottles'


const bottlesPromise = fetch("../public/bottles.json")
.then(res => res.json());

function App() {

  return (
    <>
      <h1 className='text-3xl md:text-[36px] text-[#30025c] text-center font-bold mt-[100px] mb-[40px]'><span className='text-5xl md:text-6xl'>🍶</span> Buy A Awesome Bottle <span><img src="./assets/btl.png" alt="" /></span></h1>
      
      <Suspense fallback={<p>All Bottles Loading....</p>}>
      <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
      
    </>
  )
}

export default App
