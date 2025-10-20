import { BrowserRouter, Route } from 'react-router-dom';
import './App.css';
import projetos from './DATA/projetos';
import Footer from './componentes/Footer';
const imgLogo = require("./22d662450b064fccc2ea5231e8febd7e-removebg-preview.png")
const imgInsta = require("./instagram.png")
const imgFacebook = require("./10462343.png")
const imgLinkedin = require("./linkedin.png")


function App() {
  return (
    <div>
      <div className='header'>
      </div>
      <BrowserRouter>
      <Routes>
      <Route path='/' element={<Projetos />} />
      <Route path='/projetos' element={<Projetos />} />
      <Route path='/servicos' element={<Servicos />} />
      <Route path='/contato' element={<Contato />} />
      </Routes>
      </BrowserRouter>
      <div className='name'>
      </div>
      <Footer />

    </div>
  );
}

export default App;
