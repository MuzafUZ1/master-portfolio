import './App.css';


import { Header } from './components/Header/Header'
import { Nav } from './components/Navs/Nav'
import { About } from './components/Abouts/About'
import { Skills } from './components/Skilbox/Skills'
import { Service } from './components/Services/Service'
import { Recent } from './components/RecentWork/Recent'
import { Contact } from './components/Footer/Contact'

function App() { 
  return (
    <div className="App">

      {/* Header */}
      <Header/>

      {/* Navmain */}
      <Nav/>

      {/* About box */}
      <About/>
      
      {/* My skills */}
      <Skills/>

      {/* Services Menu */}
      <Service/>

      {/*Recent Works*/}
      <Recent/>

      {/* Contact FT */}
      <Contact/>
      
    </div>


  );
}

export default App;