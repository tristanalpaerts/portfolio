const kaart = L.map("kaart").setView(
  [51.13550290619405, 4.4459463498105665],
  13,
);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers',
}).addTo(kaart);

L.marker([51.13550290619405, 4.4459463498105665])
  .addTo(kaart)
  .bindPopup("Gemeentehuis Kontich, Gemeenteplein 15")
  .openPopup();
