import { Link } from 'react-router'

function Header({panierCount}) {
  return (
    <header className="border-b  border-zinc-800 text-white bg-gradient-to-br  via-black to-zinc-950">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/"
          
          className="text-3xl font-bold tracking-tight text-amber-400"
        >
          Shopp.ing
        </Link>

        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-white">
          <Link to="/categories" className="transition-colors hover:text-amber-400">
          
            PC portables
          </Link>
          <Link to="/produits"
            
            className="transition-colors hover:text-amber-400"
          >
            PC Gaming
          </Link>
          
          
        </nav>

        <form className="flex min-w-48 flex-1 items-center gap-2 sm:max-w-xs">
          <input
            type="search"
            placeholder="Rechercher un produit"
            aria-label="Rechercher un produit"
            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-amber-400"
          />
        </form>

        <Link
          to="/panier"
          type="button"
          className="rounded-md bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-300"
        >
          Panier {panierCount}
        </Link>
      </div>
    </header>
  );
}

export default Header;