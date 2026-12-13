const kaart = L.map("kaart").setView(
  [51.13550290619405, 4.4459463498105665],
  13,
);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers',
}).addTo(kaart);

const logo = L.icon({
  iconUrl: "assets/images/favicon.svg",
  iconSize: [48, 48],
  iconAnchor: [24, 24],
  popupAnchor: [0, -26],
});

L.marker([51.13550290619405, 4.4459463498105665], {
  icon: logo,
  alt: "Gemeentehuis Kontich",
  title: "Gemeentehuis Kontich",
})
  .addTo(kaart)
  .bindPopup("Gemeentehuis Kontich, Gemeenteplein 15")
  .openPopup();
