import express from "express";
import path from "path";
import ProductManager from "./managers/productManager.js";
import CartManager from "./managers/cartManager.js";
import createProductsRouter from "./routes/products.router.js";
import createCartsRouter from "./routes/carts.router.js";

const app = express();
const PORT = 8080;

// middlewares
app.use(express.json());

// rutas estáticas o health
app.get("/", (req, res) => res.send("API Products & Carts - Servidor arriba"));

// inicializar managers (archivos en carpeta data/)
const dataDir = path.resolve("./data");
const productsFile = path.join(dataDir, "products.json");
const cartsFile = path.join(dataDir, "carts.json");

const productManager = new ProductManager(productsFile);
const cartManager = new CartManager(cartsFile);

// Routers prefijados según consigna: /api/products y /api/carts
app.use("/api/products", createProductsRouter(productManager));
app.use("/api/carts", createCartsRouter(cartManager, productManager));

// error handler básico
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error del servidor" });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
