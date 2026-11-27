import './App.css'
import Header from './components/Header'
import Landing from './components/Landing'
import Categories from './components/Categories'
import Produits from './components/Produits'
import Footer from './components/Footer'
import { useState } from 'react'


function App() {
  const [isLiked1, setIsLiked1] = useState(false);
  const [isLiked2, setIsLiked2]=useState(false);
  const [isLiked3, setIsLiked3]= useState(false);
  const [panierCount,setPanierCount] = useState(0);

  function ajouterAuPanier(){
    setPanierCount((lastNumber)=> lastNumber+1)
  }
  function basculerJaime1() {
  setIsLiked1((oldValue1) => !oldValue1)
  }
  function basculerJaime2(){
    setIsLiked2((oldValue2)=> !oldValue2)
  }
  function basculerJaime3(){
    setIsLiked3((oldValue3)=> !oldValue3)
  }

  return (
    <>
      <Header panierCount={panierCount} />
      
      <Landing />

      <Categories />

      <Produits 
           weAdd={ajouterAuPanier} 
           onToggleLike1={basculerJaime1}
           isLiked1={isLiked1}
           onToggleLike2={basculerJaime2}
           isLiked2={isLiked2}
           onToggleLike3={basculerJaime3}
           isLiked3={isLiked3}
       />

      <Footer />
    </>
  )
}

export default App
