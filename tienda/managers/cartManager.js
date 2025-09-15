import fs from "fs/promises";
import crypto from "crypto";
import path from "path";

export default class CartManager {
  constructor(filePath) {
    this.path = filePath;
  }

  async _readFile() {
    try {
      const content = await fs.readFile(this.path, "utf-8");
      return JSON.parse(content);
    } catch (err) {
      if (err.code === "ENOENT") {
        await this._writeFile([]);
        return [];
      }
      throw err;
    }
  }

  async _writeFile(data) {
    await fs.mkdir(path.dirname(this.path), { recursive: true });
    await fs.writeFile(this.path, JSON.stringify(data, null, 2), "utf-8");
  }

  _generateId() {
    return crypto.randomUUID();
  }

  async createCart() {
    const carts = await this._readFile();
    const newCart = {
      id: this._generateId(),
      products: [] 
    };
    carts.push(newCart);
    await this._writeFile(carts);
    return newCart;
  }

  async getCartById(cid) {
    const carts = await this._readFile();
    return carts.find((c) => String(c.id) === String(cid)) || null;
  }

  async addProductToCart(cid, pid) {
    const carts = await this._readFile();
    const idx = carts.findIndex((c) => String(c.id) === String(cid));
    if (idx === -1) return { error: "Carrito no encontrado" };

    const cart = carts[idx];
    const prodIdx = cart.products.findIndex((p) => String(p.product) === String(pid));
    if (prodIdx === -1) {
      cart.products.push({ product: String(pid), quantity: 1 });
    } else {
      cart.products[prodIdx].quantity += 1;
    }

    carts[idx] = cart;
    await this._writeFile(carts);
    return cart;
  }
}
