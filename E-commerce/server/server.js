// Importación de módulos
const express = require("express");
const cors = require("cors");
const path = require("path");

// Importación SDK MercadoPago v2.x
const { MercadoPagoConfig, Preference } = require("mercadopago");

const app = express();

// Configuración del cliente de MercadoPago (SDK v2)
const client = new MercadoPagoConfig({
  accessToken:
    "Aca va tu Access Token ",     
});

// Middlewares
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "../Client")));
app.use(cors());

// Ruta principal para servir el archivo HTML
app.get("/", (req, res) => {
  res.sendFile(path.resolve(__dirname, "..", "Client", "media", "index.html"));
});

// Endpoint para crear una preferencia de pago
// route to create preference
app.post("/create_preference", async (req, res) => {
  const preference = new Preference(client);
  preference.create({
      body: {
        items: [
          {
          title: req.body.description,
          quantity: Number(req.body.quantity),
          currency_id: "ARS",
          unit_price: Number(req.body.price),
          },
        ],
        back_urls: {
        success: "http://localhost:8080/feedback", 
        failure: "http://localhost:8080/feedback",
        pending: "http://localhost:8080/feedback",
      },
        
      },
    })
    
    .then((data) => {
      console.log(data);
      // Object data contains all information about our Preference
      res.status(200).json({
        preference_id: data.id,
        preference_url: data.init_point,
      });
    })
    .catch(() => {
      res.status(500).json({ error: "error creating preference" });
    });
});

// Iniciar servidor
app.listen(8080, () => {
  console.log("Servidor corriendo en http://localhost:8080 🚀");
});