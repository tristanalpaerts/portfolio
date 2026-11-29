const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("json/projecten.json")
  .then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then((data) => {
    melding.textContent = "";

    for (const project of data.projecten) {
      const kaartje = sjabloon.content.cloneNode(true);
      const titel = project.titel;

      const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
      afbeelding.src = project.afbeelding;
      afbeelding.alt = project.alt;

      kaartje.querySelector('[data-veld="titel"]').textContent = titel;
      kaartje.querySelector('[data-veld="samenvatting"]').textContent =
        project.samenvatting;

      const link = kaartje.querySelector('[data-veld="link"]');
      link.href = project.link;
      link.textContent = titel;

      lijst.append(kaartje);
    }
  })
  .catch((fout) => {
    melding.textContent =
      "De projecten konden niet worden geladen. Probeer het later opnieuw.";
    console.error("Fout bij het ophalen: " + fout);
  });
