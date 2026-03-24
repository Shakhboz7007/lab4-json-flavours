async function loadFlavours() {
  try {
    const response = await fetch("data/flavours.json");
    const data = await response.json();

    const container = document.getElementById("flavourContainer");
    container.innerHTML = "";

    data.forEach(flavour => {
      const div = document.createElement("div");
      div.style.border = "1px solid #ddd";

      let level = "";

      if (flavour.calories < 180) {
        level = "Low";
      } else if (flavour.calories <= 240) {
        level = "Medium";
      } else {
        level = "High";
      }

      div.innerHTML = `
        <h3>${flavour.name}</h3>
        <p>Calories: ${flavour.calories}</p>
        <p>Level: ${level}</p>
        <p>Type: <span class="${flavour.type}">${flavour.type}</span></p>
      `;

      container.appendChild(div);
    });

    const summary = document.getElementById("summary");
    summary.innerHTML = `
      <h2>Total Flavours: ${data.length}</h2>
    `;
  } catch (error) {
    console.log("Error:", error);
  }
}

loadFlavours();