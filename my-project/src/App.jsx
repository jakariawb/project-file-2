
import { Suspense } from 'react'
import './App.css'
import Bottles from './component/Bottles'

function App() {
  
  const bottlesPromise = fetch('./bottles.json').then(res=>res.json())

  return (
    <>
      <h1>Vite + React</h1>

      <Suspense fallback={<h1>bottles lode ....</h1>}>

        <Bottles 
        
        bottlesPromise={bottlesPromise} />
      </Suspense>
    </>
  )
}

export default App
