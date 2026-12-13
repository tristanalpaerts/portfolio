const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");
const dropdown = document.getElementById("project-dropdown");

const basisPad = window.location.pathname.includes("/projecten/") ? "../" : "";

const pad = basisPad + "json/projecten.json";

fetch(pad)
  .then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then((data) => {
    // Projectkaarten vullen
    if (lijst && sjabloon) {
      melding.textContent = "";

      for (const project of data.projecten) {
        const kaartje = sjabloon.content.cloneNode(true);
        const titel = project.titel;

        const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');

        afbeelding.src = basisPad + project.afbeelding;
        afbeelding.alt = project.alt;

        kaartje.querySelector('[data-veld="titel"]').textContent = titel;
        kaartje.querySelector('[data-veld="samenvatting"]').textContent =
          project.samenvatting;

        const link = kaartje.querySelector('[data-veld="link"]');
        link.href = basisPad + project.link;
        link.textContent = titel;

        lijst.append(kaartje);
      }
    }

    // Dropdownmenu vullen
    if (dropdown) {
      for (const project of data.projecten) {
        const lijstItem = document.createElement("li");
        const link = document.createElement("a");

        link.href = basisPad + project.link;
        link.textContent = project.titel;

        link.className = "block px-4 py-2 text-[#0c2340] hover:bg-[#D6E4EE]";

        lijstItem.append(link);
        dropdown.append(lijstItem);
      }
    }
  })
  .catch((fout) => {
    if (melding) {
      melding.textContent =
        "De projecten konden niet worden geladen. Probeer het later opnieuw.";
    }

    console.error("Fout bij het ophalen: " + fout);
  });
