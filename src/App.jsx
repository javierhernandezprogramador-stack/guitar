import { useState, useEffect, use } from "react";
import Header from "./components/Header";
import Guitar from "./components/Guitar";
import { db } from "./data/db";

function App() {
  const initialCar = () => {
    const localStorageCar = localStorage.getItem("car");

    return localStorageCar ? JSON.parse(localStorageCar) : [];
  };

  const [data, setData] = useState(db);
  const [car, setCar] = useState(initialCar);

  const MAX_ITEMS = 5;
  const MIN_ITEMS = 1;

  useEffect(() => {
    localStorage.setItem("car", JSON.stringify(car));
  }, [car]);

  function addToCar(item) {
    const itemExists = car.findIndex((guitar) => guitar.id === item.id);

    if (itemExists >= 0) {
      // Elemento existe en el carrito
      if (car[itemExists].quantity >= MAX_ITEMS) return;
      const updateCar = [...car];
      updateCar[itemExists].quantity++;
      setCar(updateCar);
    } else {
      item.quantity = 1;
      setCar((prevItem) => [...prevItem, item]);
    }
  }

  function removeFromCar(id) {
    setCar((prevItem) => prevItem.filter((guitar) => guitar.id !== id));
  }

  function increseQuantity(id) {
    const updateCar = car.map((item) => {
      if (item.id === id && item.quantity < MAX_ITEMS) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }

      return item;
    });

    setCar(updateCar);
  }

  function decreseQuantity(id) {
    const updateCar = car.map((item) => {
      if (item.id === id && item.quantity > MIN_ITEMS) {
        return {
          ...item,
          quantity: item.quantity - 1,
        };
      }

      return item;
    });

    setCar(updateCar);
  }

  function clearCar() {
    setCar([]);
  }

  return (
    <>
      <Header
        car={car}
        removeFromCar={removeFromCar}
        increseQuantity={increseQuantity}
        decreseQuantity={decreseQuantity}
        clearCar={clearCar}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              setCar={setCar}
              addToCar={addToCar}
            />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
