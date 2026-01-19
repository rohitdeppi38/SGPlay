import { type JSX } from 'react'
import Header from './components/header.tsx';
import { Outlet } from 'react-router-dom';
import Footer from './components/footer.tsx';

function App():JSX.Element {

  return (
    <div className='bg-gray-900 min-h-screen w-screen'>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  ) 
}

export default App
