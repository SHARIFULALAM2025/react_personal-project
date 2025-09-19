import { Suspense } from 'react'
import './App.css'
import Project from './Project'

function App() {

  const allImage = fetch('https://fakestoreapi.com/products').then((res) =>
    res.json()
  )


  return (
    <>
      <Suspense fallback={<p>waiting  for data .......</p>}>
        <Project allImage={allImage}></Project>
      </Suspense>
    </>
  )
}

export default App
