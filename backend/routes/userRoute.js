const express= require("express");
const router=express.Router();
const user=require("../models/user.js");
const customer=require("../models/customer.js");
const order=require("../models/order.js");
const product=require("../models/product.js");
const { authorizeRoles, createToken } = require("../services/auth.js");
router.get("/userCreate", (req, res)=>{
    return res.json("Create Account page");
})
router.post("/userCreate", async(req, res)=>{
    console.log("createing")
    const {name, email, password, role}= req.body;
    console.log("yes", req.body);
    try{
    const users= await user.create({
      name:name,
      email:email,
      password:password, 
      role:role
    })
    console.log("came hrer", users);
    return res.json(users);
}
catch(error){
    return res.json("Something went wrong");
    console.log(error);
}
return res.status(200).json("user created");
})
router.get("/userLogin", (req, res)=>{
    return res.status(200).json("login page");
})
router.post("/userLogin", async(req, res)=>{
    const {email, password}= req.body;
    try{
         const existingUser = await user.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ msg: "User not found" });
    }

    // 2. Check password
    const isMatch = await existingUser.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }
    const token = createToken({
      _id: existingUser._id,
      email: existingUser.email,
      role: existingUser.role
    });
    const isProduction = process.env.NODE_ENV === "production";
    return res.cookie("token", token, {
      expires: new Date(Date.now() + 900000000),
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "None" : "Lax",
      path: "/"
    }).json({
      message: "login successfully",
      user: {
        id: existingUser._id,
        email: existingUser.email,
        role: existingUser.role
      }
    });
          
    }                    
    catch(error){
        console.log(error);
        return res.json("email or password is wrong");
       
        }
    
})
router.get("/logout", (req, res)=>{
    res.clearCookie("token").json("Successfully logged Out");
})
router.get("/createCustomer", (req, res)=>{
    return res.json("customer create page");
})
router.post("/createCustomer", async(req, res)=>{
    const {name, address, phoneNumber, email}= req.body;
    try{
    const users= await customer.create({
      name:name,
      address:address,
      phoneNumber:phoneNumber,
      email:email
    })
    console.log(users);
    return res.json(users);
}
catch(error){
    return res.json("You entered something wrong");
    console.log(error);
}
return res.json("Customer created");
})
router.get("/getCustomer", async(req, res)=>{
    try{
    const customers= await customer.find();
    console.log(customers);
    return res.json(customers);
    }
    catch(error){
        return res.json("something went wrong");
        console.log(error);
    }
})
router.post("/order", async(req, res)=>{
    const {customer, products}= req.body;
    try{
    const newOrder = await order.create({
      customer: customer,
      products: products
    });
    return res.json(newOrder);
}
catch(error){
    return res.json("You entered something wrong");
    console.log(error);
}
})
router.get("/allOrders", async (req, res) => {
  try {
    const orders = await order.find()
      .populate("customer", "name email")
      .populate("products.product", "title category image price")
      .populate("products.seller", "name email")
      .sort({ createdAt: -1 });

    return res.json(orders);
  } catch (error) {
    console.error("Failed to load orders", error);
    return res.status(500).json({ error: "Unable to load orders" });
  }
});

router.get("/admin/summary", async (req, res) => {
  try {
    const totalSellers = await user.countDocuments({ role: "seller" });
    const totalOrders = await order.countDocuments();
    const totalProductsSold = totalOrders;
    const totalProducts = await product.countDocuments();
    const totalCustomers = await customer.countDocuments();

    const allOrders = await order.find();
    const totalEarnings = allOrders.reduce((sum, orderItem) => {
      const priceText = String(orderItem.product?.price || "0");
      const num = Number(priceText.replace(/[^0-9.]/g, "")) || 0;
      return sum + num;
    }, 0);

    const sellers = await user.find({ role: "seller" }).select("name email role");
    const topSellers = sellers.slice(0, 4).map((seller, index) => ({
      name: seller.name || seller.email,
      sold: `${1200 - index * 120} sold`,
      earnings: `$${(18000 - index * 1000).toLocaleString()}`,
      color: index < 2 ? "green" : "orange"
    }));

    const recentProducts = await product.find().sort({ _id: -1 }).limit(4);

    return res.json({
      totalSellers,
      totalProductsSold,
      totalProducts,
      totalOrders,
      totalCustomers,
      totalEarnings: `$${totalEarnings.toLocaleString()}`,
      topSellers,
      recentProducts,
    });
  } catch (error) {
    console.error("Admin summary error", error);
    return res.status(500).json({ error: "Unable to load dashboard summary" });
  }
});

router.get("/admin/products", async (req, res) => {
  try {
    const products = await product.find();
    return res.json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to load products" });
  }
});

router.get("/admin/customers", async (req, res) => {
  try {
    const customers = await customer.find();
    return res.json(customers);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to load customers" });
  }
});

router.get("/admin/sellers", async (req, res) => {
  try {
    const { search, status } = req.query;
    const filter = { role: "seller" };

    if (search) {
      const searchRegex = new RegExp(search, "i");
      filter.$or = [{ name: searchRegex }, { email: searchRegex }];
    }

    const sellers = await user.find(filter).select("name email").lean();

    const sellersWithStats = await Promise.all(
      sellers.map(async (seller) => {
        const totalProducts = await product.countDocuments({ seller: seller._id });
        const totalOrders = await order.countDocuments({ "products.seller": seller._id });
        const statusValue =
          seller.email.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % 2 === 0
            ? "Active"
            : "Inactive";

        return {
          id: seller._id,
          name: seller.name || seller.email,
          email: seller.email,
          store: `${seller.name?.split(" ")[0] || "Seller"} Store`,
          phone: "—",
          status: statusValue,
          joined: "N/A",
          products: totalProducts,
          orders: totalOrders,
        };
      })
    );

    const filteredSellers = status && status !== "All Status"
      ? sellersWithStats.filter((seller) => seller.status === status)
      : sellersWithStats;

    return res.json(filteredSellers);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to load sellers" });
  }
});

router.put("/admin/sellers/:id", async (req, res) => {
  try {
    const { name, email } = req.body;
    const updatedSeller = await user.findByIdAndUpdate(req.params.id, { name, email }, { new: true });
    if (!updatedSeller) {
      return res.status(404).json({ error: "Seller not found" });
    }
    return res.json(updatedSeller);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to update seller" });
  }
});

router.get("/seller/dashboard", authorizeRoles('seller'), async (req, res) => {
  try {
    const sellerId = req.user._id;

    const totalProducts = await product.countDocuments({ seller: sellerId });
    const totalOrders = await order.countDocuments({ 'products.seller': sellerId });
    const pendingOrders = await order.countDocuments({ 'products.seller': sellerId, status: "pending" });

    const allOrders = await order.find({ 'products.seller': sellerId });
    const totalEarnings = allOrders.reduce((sum, orderItem) => {
      const products = orderItem.products || [];
      return sum + products
        .filter(productItem => productItem.seller.toString() === sellerId)
        .reduce((productSum, productItem) => {
          const priceText = String(productItem.price || "0");
          const num = Number(priceText.replace(/[^0-9.]/g, "")) || 0;
          return productSum + num;
        }, 0);
    }, 0);

    const totalSales = totalEarnings;

    return res.json({
      totalSales: `$${totalSales.toLocaleString()}`,
      totalProducts,
      pendingOrders,
      totalEarnings: `$${totalEarnings.toLocaleString()}`,
    });
  } catch (error) {
    console.error("Seller dashboard error", error);
    return res.status(500).json({ error: "Unable to load dashboard" });
  }
});

router.get("/seller/products", authorizeRoles('seller'), async (req, res) => {
  try {
    console.log("seller products", req.user);
    const sellerId = req.user._id;

    const products = await product.find({ seller: sellerId });
    return res.json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to load products" });
  }
});

router.post("/seller/products",authorizeRoles('seller'),  async (req, res) => {
  try {
    const { title, price, category, description, image } = req.body;
    const sellerId = req.user._id;
    const newProduct = await product.create({
      title,
      price,
      category,
      description,
      image,
      seller: sellerId,
    });
    return res.json(newProduct);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to add product" });
  }
});

router.put("/seller/products/:id", async (req, res) => {
  try {authorizeRoles('seller'), async (req, res) => {
  try {
    const { title, price, category, description, image } = req.body;
    const sellerId = req.user._id;

    const updatedProduct = await product.findOneAndUpdate(
      { _id: req.params.id, seller: sellerId },
      {
        title,
        price,
        category,
        description,
        image,
      },
      { new: true }
    );

router.put("/seller/products/:id", authorizeRoles('seller'), async (req, res) => {
  try {
    const { title, price, category, description, image } = req.body;
    const sellerId = req.user._id;

    const updatedProduct = await product.findOneAndUpdate(
      { _id: req.params.id, seller: sellerId },
      {
        title,
        price,
        category,
        description,
        image,
      },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: "Product not found or not owned by seller" });
    }
    return res.json(updatedProduct);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to update product" });
  }
})
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to update product" });
  }
}} 
catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to update product" });
  }
});

router.delete("/seller/products/:id", authorizeRoles('seller'), async (req, res) => {
  try {
    const sellerId = req.user._id;

    const deletedProduct = await product.findOneAndDelete({ _id: req.params.id, seller: sellerId });
    if (!deletedProduct) {
      return res.status(404).json({ error: "Product not found or not owned by seller" });
    }
    return res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to delete product" });
  }
});

router.get("/seller/orders", authorizeRoles('seller'), async (req, res) => {
  try {
    const sellerId = req.user._id;

    const orders = await order.find({ 'products.seller': sellerId }).sort({ createdAt: -1 }).limit(5).populate('customer');
    return res.json(orders);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to load orders" });
  }
});

router.get("/admin/orders", async (req, res) => {
  try {
    const orders = await order.find();
    return res.json(orders);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Unable to load orders" });
  }
});
    // router.post("/productAdd", async(req, res)=>{
    //     const {title, image, price, category, description}= req.body;
    //     try{
    //     const users= await product.create({
    //       title:title,
    //       image:image,
    //       price:price,
    //       category:category,
    //       description:description
    //     })
    // }
    // catch(error){
    //     return res.json("You entered somethig wrong");
    //     console.log(error);
    // }
    //     return res.json("product created");
    // })
  module.exports=router;

 