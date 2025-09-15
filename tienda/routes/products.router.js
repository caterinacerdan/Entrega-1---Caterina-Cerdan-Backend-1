import { Router } from "express";

export default function createProductsRouter(productManager) {
  const router = Router();

  // trae todos los productos
  router.get("/", async (req, res) => {
    try {
      const products = await productManager.getAll();
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  //  trae por id
  router.get("/:pid", async (req, res) => {
    try {
      const pid = req.params.pid;
      const product = await productManager.getById(pid);
      if (!product) return res.status(404).json({ error: "Producto no encontrado" });
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // agrega
  router.post("/", async (req, res) => {
    try {
      const productData = req.body;
      const product = await productManager.addProduct(productData);
      res.status(201).json(product);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // actualiza
  router.put("/:pid", async (req, res) => {
    try {
      const pid = req.params.pid;
      const updateData = req.body;
      if ("id" in updateData) delete updateData.id;
      const updated = await productManager.updateProduct(pid, updateData);
      if (!updated) return res.status(404).json({ error: "Producto no encontrado" });
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // elimina producto 
  router.delete("/:pid", async (req, res) => {
    try {
      const pid = req.params.pid;
      const deleted = await productManager.deleteProduct(pid);
      if (!deleted) return res.status(404).json({ error: "Producto no encontrado" });
      res.json({ message: "Producto eliminado" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
