import "./App.css";
import Header from "./components/Header";
import Landing from "./components/Landing";
import Categories from "./components/Categories";
import Produits from "./components/Produits";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router";

function App() {
  const navigate = useNavigate();

  const [isLiked1, setIsLiked1] = useState(false);
  const [isLiked2, setIsLiked2] = useState(false);
  const [isLiked3, setIsLiked3] = useState(false);

  const [panierCount, setPanierCount] = useState(() => {
    const valeurSauvegardee = localStorage.getItem("shoping-panier-count");
    return valeurSauvegardee === null ? 0 : Number(valeurSauvegardee);
  });

  function ajouterAuPanier() {
    setPanierCount((lastNumber) => lastNumber + 1);
  }

  function basculerJaime1() {
    setIsLiked1((oldValue1) => !oldValue1);
  }

  function basculerJaime2() {
    setIsLiked2((oldValue2) => !oldValue2);
  }

  function basculerJaime3() {
    setIsLiked3((oldValue3) => !oldValue3);
  }

  useEffect(() => {
    localStorage.setItem("shoping-panier-count", String(panierCount));
  }, [panierCount]);

  return (
    <>
      <Header panierCount={panierCount} />

      <Routes>
        <Route path="/" element={<Landing />} />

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
          element={
            <main className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-900 px-4 py-16 text-white">
              <section className="mx-auto max-w-2xl rounded-xl border border-white/10 bg-white/5 p-8 shadow-xl sm:p-10">
                <h1 className="text-3xl font-bold tracking-tight text-amber-400 sm:text-4xl">
                  Mon panier
                </h1>

                <p className="mt-4 text-lg text-zinc-300">
                  Vous avez{" "}
                  <span className="font-semibold text-white">
                    {panierCount}
                  </span>{" "}
                  article(s) dans votre panier.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/produits")}
                  className="mt-8 rounded-md bg-amber-400 px-5 py-3 font-semibold text-zinc-950 transition-colors hover:bg-amber-300"
                >
                  Continuer vos achats
                </button>
              </section>
            </main>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;