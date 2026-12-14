import "./App.css";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";


const App = () => {
  return (
    <div className="app">
      <Header businessName = "Farmacia Fraternidad " isOpen={true} ></Header>
        <main className="catalog">

        <h2 className="catalog-title">Nuestros productos</h2>

        <div className="product-container">

          <ProductCard
            name="Jeringa desechable 10 ml"
            price={9.20}
            inStock={true}
          />

          <ProductCard
            name="Electrolit Uva pediátrico 500 ml"
            price={104}
            inStock={true}
          />

          <ProductCard
            name="Algodón 50 gramos"
            price={30.36}
            inStock={false}
          />

          <ProductCard
            name="Alcohol clínico 70% 1000 ml"
            price={140.17}
            inStock={true}
          />

        </div>
      </main>
    </div>
  );
};
export default App;