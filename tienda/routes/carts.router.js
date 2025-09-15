import { Router } from "express";

export default function createCartsRouter(cartManager, productManager) {
  const router = Router();

  //se crea carrito nuevo
  router.post("/", async (req, res) => {
    try {
      const cart = await cartManager.createCart();
      res.status(201).json(cart);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // lista de productos del carrito
  router.get("/:cid", async (req, res) => {
    try {
      const cid = req.params.cid;
      const cart = await cartManager.getCartById(cid);
      if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

      
      res.json(cart.products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // agregar producto al carrito 
  router.post("/:cid/product/:pid", async (req, res) => {
    try {
      const { cid, pid } = req.params;
      // acá se verifica que el producto exista
      const product = await productManager.getById(pid);
      if (!product) return res.status(404).json({ error: "Producto no existe" });

      const updatedCart = await cartManager.addProductToCart(cid, pid);
      if (updatedCart.error) return res.status(404).json({ error: updatedCart.error });
      res.json(updatedCart);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
