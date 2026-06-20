const express = require("express");
const router = express.Router();
const order = require("../models/order.js");
const customer = require("../models/customer.js");
const product = require("../models/product.js");

// Create order from cart
router.post("/create", async (req, res) => {
  try {
    const { products, totalAmount, customerId } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ msg: "Cart is empty" });
    }

    if (!customerId) {
      return res.status(400).json({ msg: "Customer ID is required" });
    }

    // Validate customer exists
    const customerExists = await customer.findById(customerId);
    if (!customerExists) {
      return res.status(404).json({ msg: "Customer not found" });
    }

    // Process each product
    const processedProducts = [];
    for (const item of products) {
      const prod = await product.findById(item.productId);
      
      if (prod) {
        processedProducts.push({
          product: item.productId,
          quantity: item.quantity,
          price: item.price || prod.price,
          seller: prod.seller || null, // Assuming product has seller field
        });
      }
    }

    if (processedProducts.length === 0) {
      return res.status(400).json({ msg: "No valid products in cart" });
    }

    // Create order
    const newOrder = await order.create({
      customer: customerId,
      products: processedProducts,
      status: "pending"
    });

    return res.status(201).json({
      msg: "Order created successfully",
      order: newOrder
    });
  } catch (error) {
    console.error("Order creation error:", error);
    return res.status(500).json({ msg: "Error creating order", error: error.message });
  }
});

// Get all orders
router.get("/all", async (req, res) => {
  try {
    const orders = await order.find()
      .populate("customer", "name email phoneNumber")
      .populate("products.product", "title price image")
      .sort({ createdAt: -1 });

    return res.json(orders);
  } catch (error) {
    console.error("Failed to load orders:", error);
    return res.status(500).json({ msg: "Unable to load orders" });
  }
});

// Get order by ID
router.get("/:id", async (req, res) => {
  try {
    const orderData = await order.findById(req.params.id)
      .populate("customer", "name email phoneNumber address")
      .populate("products.product", "title price image category");

    if (!orderData) {
      return res.status(404).json({ msg: "Order not found" });
    }

    return res.json(orderData);
  } catch (error) {
    console.error("Error fetching order:", error);
    return res.status(500).json({ msg: "Error fetching order" });
  }
});

// Get orders by customer ID
router.get("/customer/:customerId", async (req, res) => {
  try {
    const orders = await order.find({ customer: req.params.customerId })
      .populate("products.product", "title price image")
      .sort({ createdAt: -1 });

    return res.json(orders);
  } catch (error) {
    console.error("Error fetching customer orders:", error);
    return res.status(500).json({ msg: "Error fetching orders" });
  }
});

// Update order status
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["pending", "confirmed", "shipped", "delivered"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const updatedOrder = await order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ msg: "Order not found" });
    }

    return res.json({
      msg: "Order status updated",
      order: updatedOrder
    });
  } catch (error) {
    console.error("Error updating order status:", error);
    return res.status(500).json({ msg: "Error updating order" });
  }
});

// Cancel order
router.delete("/:id", async (req, res) => {
  try {
    const orderData = await order.findById(req.params.id);

    if (!orderData) {
      return res.status(404).json({ msg: "Order not found" });
    }

    if (orderData.status !== "pending") {
      return res.status(400).json({ msg: "Only pending orders can be cancelled" });
    }

    await order.findByIdAndDelete(req.params.id);

    return res.json({ msg: "Order cancelled successfully" });
  } catch (error) {
    console.error("Error cancelling order:", error);
    return res.status(500).json({ msg: "Error cancelling order" });
  }
});

module.exports = router;
