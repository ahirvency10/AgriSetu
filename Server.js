require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

connectDB();

const cors = require("cors");
const path = require("path");

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= ROUTES =================

// Login JWT
const authRoutes = require("./routes/loginRoute");
app.use("/api/login", authRoutes);

//For canvas captcha
const captchaRoute = require("./routes/captchaRoute");
app.use("/api", captchaRoute);

// Forgot password — shared for farmer and customer
const forgotPasswordRoute = require("./routes/forgotPasswordRoute");
app.use("/api/forgot-password", forgotPasswordRoute);

// Contact
const contactRoutes = require("./routes/contactRoute");
app.use("/api", contactRoutes);

// Feedback
const feedbackRoutes = require("./routes/feedbackRoute");
app.use("/api", feedbackRoutes);

// Admin
const adminRoutes = require("./routes/adminRoute");
app.use("/api/admin", adminRoutes);

// Category
const categoryRoutes = require("./routes/categoryRoute");
app.use("/api/category", categoryRoutes);

// Government Schemes
const schemeRoutes = require("./routes/schemeRoute");
app.use("/api/schemes", schemeRoutes);

// Farmer
const farmerRoutes = require("./routes/farmerRoute");
app.use("/api/farmer", farmerRoutes);

//farmer resg + profile 
const farmerResgRoute = require("./routes/farmerResgRoute");
app.use("/api/farmer" , farmerResgRoute)

// Farmer Products also display product
const farmerAddProductRoute = require("./routes/farmerAddProductRoute");
app.use("/api/products", farmerAddProductRoute);

// Customer Login
const customerLoginRoute = require("./routes/customerLoginRoute");
app.use("/api/customer/login", customerLoginRoute);

// Customer Register + Profile Routes
const customerRoutes = require("./routes/customerRoute");
app.use("/api/customer", customerRoutes);

//for orders 
const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders",orderRoutes);

// //Product Display
// const productRoutes = require("./routes/productRoute");
// app.use("/api", productRoutes);

// product display 
const productRoutes = require("./routes/productRoute");
app.use("/api/products", productRoutes);  

//Payment
const paymentRoutes = require("./routes/paymentRoute");
app.use("/api/payment", paymentRoutes);

//for order details
const orderDetailRoutes = require("./routes/orderDetailRoute");
app.use("/api/orderDetails", require("./routes/orderDetailRoute"));


//for farmer to get order details 
const farmerOrderRoutes = require("./routes/farmerOrderRoute");
app.use("/api/farmer", farmerOrderRoutes);

//farmer all orders report
const farmerReportRoutes = require("./routes/farmerReportRoute");
app.use("/api/farmer/reports", farmerReportRoutes);

// admin reports (user management + product)
const adminReportRoutes = require("./routes/adminReportRoute");
app.use("/api/admin/reports", adminReportRoutes);

// ================= STATIC IMAGE ACCESS =================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ================= START SERVER =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

