import './App.css'
import Header from './components/Header'
import Landing from './components/Landing'
import Categories from './components/Categories'
import Produits from './components/Produits'
import Footer from './components/Footer'
import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router'



function App() {
  const [isLiked1, setIsLiked1] = useState(false);
  const [isLiked2, setIsLiked2]=useState(false);
  const [isLiked3, setIsLiked3]= useState(false);
  const [panierCount , setPanierCount] = useState(()=> {
    const valeurSauvegardee = localStorage.getItem('shoping-panier-count')
    return valeurSauvegardee === null ? 0 :
    Number(valeurSauvegardee)
  })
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

  useEffect(() => {
    localStorage.setItem('shoping-panier-count', String(panierCount))
  }, [panierCount])

  return (
    <>
      <Header panierCount={panierCount} />
      
        <Routes>
  <Route
    path="/"
    element={
      <>
        <Landing />
        
      </>
    }
  />
  <Route path="/categories" element={<Categories />} />

  <Route
    path="/produits"
    element={
      
      <Produits
        weAdd={ajouterAuPanier}
        onToggleLike1={basculerJaime1}
        isLiked1={isLiked1}
        onToggleLike2={basculerJaime2}
        isLiked2={isLiked2}
        onToggleLike3={basculerJaime3}
        isLiked3={isLiked3}
      />
    }
    />

    <Route
      path="/panier"
      element={<h1>La page du panier est à construire</h1>}
      />
     </Routes>

      <Footer />
    </>
  )
}

export default App
