import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Footer from './components/layaut/Footer'
import Header from './components/layaut/Header'
import Main from './components/layaut/Main'

function App() {

  return (
    <>
    
      <BrowserRouter>
        <Header></Header>
        <Main />
        <Footer />
      </BrowserRouter>
  
    </>
  )
}

export default App
