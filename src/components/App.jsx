import React, { useEffect, useState } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

const TOYS_URL = "http://localhost:3001/toys";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [toys, setToys] = useState([]);

  useEffect(() => {
    fetch(TOYS_URL)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch toys");
        return response.json();
      })
      .then((data) => setToys(data))
      .catch((error) => console.error(error));
  }, []);

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  function handleAddToy(newToy) {
    const toyToPost = { ...newToy, likes: 0 };

    fetch(TOYS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(toyToPost),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to create toy");
        return response.json();
      })
      .then((createdToy) => {
        setToys((toys) => [...toys, createdToy]);
      })
      .catch((error) => console.error(error));
  }

  function handleLikeToy(toyId) {
    const toy = toys.find((toyItem) => toyItem.id === toyId);
    if (!toy) return;

    const updatedLikes = toy.likes + 1;

    fetch(`${TOYS_URL}/${toyId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ likes: updatedLikes }),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to like toy");
        return response.json();
      })
      .then((updatedToy) => {
        setToys((toys) =>
          toys.map((toyItem) =>
            toyItem.id === toyId ? { ...toyItem, likes: updatedToy.likes } : toyItem
          )
        );
      })
      .catch((error) => console.error(error));
  }

  function handleDeleteToy(toyId) {
    fetch(`${TOYS_URL}/${toyId}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to delete toy");
        setToys((toys) => toys.filter((toyItem) => toyItem.id !== toyId));
      })
      .catch((error) => console.error(error));
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer
        toys={toys}
        onLikeToy={handleLikeToy}
        onDeleteToy={handleDeleteToy}
      />
    </>
  );
}

export default App;
