import React from "react";
import ReactDOM from "react-dom/client";

function Pizza() { 
  return (
    <div>
      <h1>Shem's Pizzeria</h1> 
      <PizzaImage pizza="/pizza.jpg" />
      <Details
        name="Italian Pizza" 
        ingredients="Tomato sauce, Olives, Chicken, Greens"
        price = "10" />
      <p></p>
      <PizzaImage pizza="/sausagepizza.png" />
      <Details 
        name="Sausage Pizza" 
        ingredients="Tomato sauce, Onions, Sausage, Parsley" 
        price = "12"
      />
    </div>
  ); 
}

function Details({ name, ingredients, price}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{ingredients}</p>
      <p>{price}</p>
    </div>
  );
}

function PizzaImage({ pizza }) {
  return (
    <img 
      src={pizza} 
      alt="Pizza" 
      width="300"
    />
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Pizza />);