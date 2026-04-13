const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

let rentals = [];

// Obtener alquileres
app.get("/api/rentals", (req, res) => {
  res.json(rentals);
});

// Alquilar planta
app.post("/api/rent", (req, res) => {
  const { plant } = req.body;

  if (!plant) {
    return res.status(400).json({ message: "Planta requerida" });
  }

  rentals.push({
    plant,
    date: new Date().toLocaleString()
  });

  res.json({ message: "Planta alquilada con éxito" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});