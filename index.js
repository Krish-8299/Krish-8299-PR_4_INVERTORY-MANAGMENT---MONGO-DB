const express = require("express");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const app = express();
const PORT = 5000;

connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("home");
});

app.get("/product/add", (req, res) => {
  res.render("form", {
    title: "Add Product",
    product: null,
  });
});

app.post("/product/save", async (req, res) => {
  try {
    const { name, category, quantity, price } = req.body;

    await Product.create({
      name,
      category,
      quantity,
      price,
    });

    res.redirect("/inventory");
  } catch (error) {
    console.log(error);
    res.send("Product save failed!");
  }
});

app.get("/inventory", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render("inventory-all", { products });
  } catch (error) {
    console.log(error);
    res.send("Inventory data not found!");
  }
});

app.get("/product/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.redirect("/inventory");
    res.render("inventory", { product });
  } catch (error) {
    console.log(error);
    res.redirect("/inventory");
  }
});

app.get("/edit/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.redirect("/inventory");
    res.render("form", { title: "Update Product", product });
  } catch (error) {
    console.log(error);
    res.redirect("/inventory");
  }
});

app.post("/update/:id", async (req, res) => {
  try {
    const { name, category, quantity, price } = req.body;

    await Product.findByIdAndUpdate(req.params.id, {
      name,
      category,
      quantity,
      price,
    });

    res.redirect("/inventory");
  } catch (error) {
    console.log(error);
    res.send("Product update failed!");
  }
});

app.get("/delete/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/inventory");
  } catch (error) {
    console.log(error);
    res.redirect("/inventory");
  }
});

app.listen(PORT, () => {
  console.log(`Server Running On http://localhost:${PORT}`);
});
