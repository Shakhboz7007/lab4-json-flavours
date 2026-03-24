async function loadFlavours() {
  try {
    const response = await fetch("data/flavours.json");
    const data = await response.json();

    const container = document.getElementById("flavourContainer");

    data.forEach(flavour => {
      const div = document.createElement("div");

      div.innerHTML = `
        <h3>${flavour.name}</h3>
        <p>Calories: ${flavour.calories}</p>
        <p>Type: ${flavour.type}</p>
      `;

      container.appendChild(div);
    });

  } catch (error) {
    console.log("Error:", error);
  }
}

loadFlavours();