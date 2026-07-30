import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";
import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  addDoc 
} from "firebase/firestore";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// 1. Initialize Firebase from config file
const configPath = path.join(process.cwd(), "firebase-applet-config.json");
let db: any = null;

if (fs.existsSync(configPath)) {
  try {
    const firebaseConfig = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    const fbApp = initializeApp(firebaseConfig);
    db = getFirestore(fbApp, firebaseConfig.firestoreDatabaseId);
    console.log("Firebase initialized successfully with DB ID:", firebaseConfig.firestoreDatabaseId);
  } catch (error) {
    console.error("Error reading or initializing Firebase config:", error);
  }
} else {
  console.error("firebase-applet-config.json not found! Unable to connect to Firebase.");
}

// Simple salt for hashing
const PASSWORD_SALT = "shopease-salt-123";

// Native hashing helper
function hashPassword(password: string): string {
  return crypto.pbkdf2Sync(password, PASSWORD_SALT, 1000, 64, "sha512").toString("hex");
}

// Seeding Helper: Run on startup to populate collections if they are empty
async function seedDatabaseIfEmpty() {
  if (!db) return;

  try {
    // 1. Seed Products
    const productsColRef = collection(db, "Products");
    const productsSnapshot = await getDocs(productsColRef);
    if (productsSnapshot.empty) {
      console.log("Seeding initial products into Firestore...");
      const { INITIAL_PRODUCTS } = await import("./src/mockData.js" as any).catch(() => {
        // Fallback or read from mockData file manually if ESM issues occur
        return { INITIAL_PRODUCTS: [] };
      });

      const seedProducts = INITIAL_PRODUCTS && INITIAL_PRODUCTS.length > 0 ? INITIAL_PRODUCTS : [
        {
          id: 'prod_1',
          name: 'Aether Sound Pro Wireless ANC',
          description: 'Immerse yourself in pure auditory bliss. Featuring Active Noise Cancellation and 45-hour battery life.',
          price: 14999,
          category: 'Electronics',
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
          rating: 4.8,
          reviewCount: 124,
          stock: 15,
          sellerId: 'sell_1',
          featured: true,
          specs: { 'Driver Size': '40mm Dynamic', 'ANC Depth': '-40dB' }
        },
        {
          id: 'prod_2',
          name: 'Vortex Mechanical Keyboard',
          description: 'A tactical typing masterpiece with hot-swappable tactile switches and aluminum frame.',
          price: 8499,
          category: 'Electronics',
          image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
          rating: 4.6,
          reviewCount: 89,
          stock: 22,
          sellerId: 'sell_1',
          featured: true,
          specs: { 'Form Factor': '75% Layout', 'Switches': 'Gateron Brown' }
        },
        {
          id: 'prod_3',
          name: 'NeoGlow Smart Ambient Lamp',
          description: 'Transform your room with beautiful, diffused gradient illumination.',
          price: 4299,
          category: 'Home & Living',
          image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
          rating: 4.5,
          reviewCount: 45,
          stock: 30,
          sellerId: 'sell_1',
          specs: { 'Colors': '16 Million' }
        },
        {
          id: 'prod_4',
          name: 'Violet Nebula Designer Hoodie',
          description: 'Cozy meets avant-garde. Premium heavyweight organic cotton hoodie.',
          price: 3499,
          category: 'Fashion',
          image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80',
          rating: 4.7,
          reviewCount: 56,
          stock: 8,
          sellerId: 'sell_1',
          featured: true,
          specs: { 'Material': '100% Cotton' }
        },
        {
          id: 'prod_5',
          name: 'Prism Glass French Press',
          description: 'Brew the perfect morning cup. Heat-resistant borosilicate glass with custom rose-gold steel hardware.',
          price: 1999,
          category: 'Home & Living',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
          rating: 4.3,
          reviewCount: 34,
          stock: 18,
          sellerId: 'sell_1',
          specs: { 'Capacity': '800ml' }
        },
        {
          id: 'prod_6',
          name: 'Cyberpunk Minimalist Sunglasses',
          description: 'Protect your eyes with future-proof style. Full UV protection with violet acrylic frame.',
          price: 2499,
          category: 'Accessories',
          image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
          rating: 4.4,
          reviewCount: 67,
          stock: 40,
          sellerId: 'sell_1',
          specs: { 'UV Protection': 'UV400' }
        }
      ];

      for (const prod of seedProducts) {
        await setDoc(doc(db, "Products", prod.id), prod);
      }
      console.log("Seeded", seedProducts.length, "products.");
    }

    // 2. Seed Preset Users (so users can login using default credentials instantly!)
    const usersColRef = collection(db, "Users");
    const usersSnapshot = await getDocs(usersColRef);
    if (usersSnapshot.empty) {
      console.log("Seeding preset users into Firestore...");
      const seededUsers = [
        {
          id: "cust_1",
          name: "Aarav Sharma",
          email: "aarav@shopease.in",
          passwordHash: hashPassword("password"), // Default password: "password"
          role: "customer",
          phone: "+91 98765 43210",
          avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
          savedAddress: {
            fullName: "Aarav Sharma",
            addressLine: "Apt 4B, Skyview Towers, Sector 62",
            city: "Noida",
            state: "Uttar Pradesh",
            postalCode: "201301",
            phone: "+91 98765 43210"
          },
          createdAt: new Date().toISOString()
        },
        {
          id: "sell_1",
          name: "Vikram Mehta (Apex Retail)",
          email: "vikram@shopease.in",
          passwordHash: hashPassword("password"), // Default password: "password"
          role: "seller",
          phone: "+91 91234 56789",
          avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80",
          createdAt: new Date().toISOString()
        }
      ];

      for (const u of seededUsers) {
        await setDoc(doc(db, "Users", u.id), u);
      }

      // Seed preset seller details
      await setDoc(doc(db, "Sellers", "sell_1"), {
        userId: "sell_1",
        shopName: "Apex Retailers",
        gstin: "07AAAAA1111A1Z1",
        payoutInfo: "State Bank of India (A/C ...4829)",
        verificationStatus: "Approved"
      });

      console.log("Seeded preset users & seller info.");
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}

// Call seeding helper
seedDatabaseIfEmpty();

// --- BACKEND API ENDPOINTS ---

// Signup Route
app.post("/api/auth/signup", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { name, email, password, role, phone, shopName, gstin, payoutInfo } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: "Missing required registration parameters." });
  }

  try {
    const userQuery = query(collection(db, "Users"), where("email", "==", email.toLowerCase()));
    const userSnapshot = await getDocs(userQuery);
    if (!userSnapshot.empty) {
      return res.status(400).json({ error: "Account with this email already exists." });
    }

    const userId = "u_" + Math.random().toString(36).substring(2, 11);
    const userRecord = {
      id: userId,
      name,
      email: email.toLowerCase(),
      passwordHash: hashPassword(password),
      role,
      phone: phone || "",
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`,
      createdAt: new Date().toISOString(),
      savedAddress: role === "customer" ? {
        fullName: name,
        addressLine: "",
        city: "",
        state: "",
        postalCode: "",
        phone: phone || ""
      } : null
    };

    // Save User
    await setDoc(doc(db, "Users", userId), userRecord);

    // Save Seller details if role is seller
    if (role === "seller") {
      await setDoc(doc(db, "Sellers", userId), {
        userId,
        shopName: shopName || `${name}'s Shop`,
        gstin: gstin || "",
        payoutInfo: payoutInfo || "",
        verificationStatus: "Approved"
      });
    }

    const { passwordHash, ...safeUser } = userRecord as any;
    res.status(201).json({ user: safeUser });
  } catch (err: any) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Registration failed. Please try again." });
  }
});

// Login Route
app.post("/api/auth/login", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Please provide email and password." });
  }

  try {
    const userQuery = query(collection(db, "Users"), where("email", "==", email.toLowerCase()));
    const userSnapshot = await getDocs(userQuery);

    if (userSnapshot.empty) {
      return res.status(401).json({ error: "Incorrect email or password." });
    }

    const userDoc = userSnapshot.docs[0];
    const userData = userDoc.data();

    // Verify Password
    const matched = hashPassword(password) === userData.passwordHash;
    if (!matched) {
      return res.status(401).json({ error: "Incorrect email or password." });
    }

    let sellerDetails = null;
    if (userData.role === "seller") {
      const sellerDoc = await getDoc(doc(db, "Sellers", userData.id));
      if (sellerDoc.exists()) {
        sellerDetails = sellerDoc.data();
      }
    }

    const { passwordHash, ...safeUser } = userData as any;
    res.json({ user: { ...safeUser, sellerDetails } });
  } catch (err: any) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed. Please try again." });
  }
});

// User Update / Profile Route
app.put("/api/users/:id", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  try {
    const { id } = req.params;
    const { name, phone, savedAddress, shopName, gstin, payoutInfo } = req.body;

    const userRef = doc(db, "Users", id);
    const userDoc = await getDoc(userRef);
    if (!userDoc.exists()) {
      return res.status(404).json({ error: "User not found." });
    }

    const updates: any = {};
    if (name) updates.name = name;
    if (phone) updates.phone = phone;
    if (savedAddress) updates.savedAddress = savedAddress;

    await updateDoc(userRef, updates);

    // If seller updates details
    if (userDoc.data().role === "seller") {
      const sellerRef = doc(db, "Sellers", id);
      const sellerUpdates: any = {};
      if (shopName) sellerUpdates.shopName = shopName;
      if (gstin) sellerUpdates.gstin = gstin;
      if (payoutInfo) sellerUpdates.payoutInfo = payoutInfo;

      await setDoc(sellerRef, { userId: id, ...sellerUpdates }, { merge: true });
    }

    // Return updated user
    const updatedUserDoc = await getDoc(userRef);
    let sellerDetails = null;
    if (updatedUserDoc.data()?.role === "seller") {
      const sellerDoc = await getDoc(doc(db, "Sellers", id));
      if (sellerDoc.exists()) {
        sellerDetails = sellerDoc.data();
      }
    }

    const { passwordHash, ...safeUser } = updatedUserDoc.data() as any;
    res.json({ user: { ...safeUser, sellerDetails } });
  } catch (err: any) {
    console.error("Profile update error:", err);
    res.status(500).json({ error: "Update failed." });
  }
});

// Products: Get All
app.get("/api/products", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  try {
    const productsSnapshot = await getDocs(collection(db, "Products"));
    const products = productsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(products);
  } catch (err) {
    console.error("Get products error:", err);
    res.status(500).json({ error: "Failed to retrieve products." });
  }
});

// Products: Add Product
app.post("/api/products", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { name, description, price, category, image, stock, sellerId, specs } = req.body;

  if (!name || !price || !category || !sellerId) {
    return res.status(400).json({ error: "Missing required product fields." });
  }

  try {
    const prodId = "prod_" + Date.now();
    const newProduct = {
      id: prodId,
      name,
      description: description || "",
      price: Number(price),
      category,
      image: image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      rating: 5.0,
      reviewCount: 0,
      stock: Number(stock) || 1,
      sellerId,
      featured: false,
      specs: specs || {},
      createdAt: new Date().toISOString()
    };

    await setDoc(doc(db, "Products", prodId), newProduct);
    res.status(201).json(newProduct);
  } catch (err) {
    console.error("Add product error:", err);
    res.status(500).json({ error: "Failed to create product." });
  }
});

// Products: Update Product
app.put("/api/products/:id", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { id } = req.params;
  try {
    const prodRef = doc(db, "Products", id);
    const prodDoc = await getDoc(prodRef);
    if (!prodDoc.exists()) {
      return res.status(404).json({ error: "Product not found." });
    }

    const { name, description, price, category, image, stock, specs, rating, reviewCount } = req.body;
    const updates: any = {};
    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (price !== undefined) updates.price = Number(price);
    if (category !== undefined) updates.category = category;
    if (image !== undefined) updates.image = image;
    if (stock !== undefined) updates.stock = Number(stock);
    if (specs !== undefined) updates.specs = specs;
    if (rating !== undefined) updates.rating = Number(rating);
    if (reviewCount !== undefined) updates.reviewCount = Number(reviewCount);

    await updateDoc(prodRef, updates);
    res.json({ id, ...prodDoc.data(), ...updates });
  } catch (err) {
    console.error("Update product error:", err);
    res.status(500).json({ error: "Failed to update product." });
  }
});

// Products: Delete Product
app.delete("/api/products/:id", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { id } = req.params;
  try {
    await deleteDoc(doc(db, "Products", id));
    res.json({ success: true, message: "Product deleted successfully." });
  } catch (err) {
    console.error("Delete product error:", err);
    res.status(500).json({ error: "Failed to delete product." });
  }
});

// Orders: Get All
app.get("/api/orders", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  try {
    const { customerId, sellerId } = req.query;
    const ordersSnapshot = await getDocs(collection(db, "Orders"));
    let orders = ordersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    if (customerId) {
      orders = orders.filter((o: any) => o.customerId === customerId);
    } else if (sellerId) {
      // Seller can see orders containing their products
      orders = orders.filter((o: any) => 
        o.items && o.items.some((item: any) => item.product.sellerId === sellerId)
      );
    }

    // Sort newest first
    orders.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
    res.json(orders);
  } catch (err) {
    console.error("Get orders error:", err);
    res.status(500).json({ error: "Failed to fetch orders." });
  }
});

// Operational email notification helper
async function sendOrderNotificationEmail(order: any, customerDetails: any) {
  const ownerEmail = process.env.SHOPEASE_OWNER_EMAIL || "owner@shopease.in";
  console.log(`[Order Email Alert] Dispatching operational notification for Order #${order.id} to site owner: ${ownerEmail}`);

  // Create transporter (fallback to log if no smtp secret is provided)
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  const emailSubject = `[ShopEase Order Alert] New Order Placed: #${order.id}`;
  const emailBody = `
    <h2>New Order Placed on ShopEase</h2>
    <p><strong>Order ID:</strong> ${order.id}</p>
    <p><strong>Customer Name:</strong> ${customerDetails.name} (${customerDetails.email})</p>
    <p><strong>Total Amount Paid:</strong> ₹${order.total.toLocaleString('en-IN')}</p>
    <p><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}</p>
    <p><strong>Shipping Address:</strong> ${order.shippingAddress?.addressLine || ""}, ${order.shippingAddress?.city || ""} - ${order.shippingAddress?.postalCode || ""}</p>
    <h3>Items:</h3>
    <ul>
      ${order.items.map((item: any) => `<li>${item.product.name} (Qty: ${item.quantity}) - ₹${(item.product.price * item.quantity).toLocaleString('en-IN')}</li>`).join("")}
    </ul>
  `;

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(smtpPort) || 587,
        secure: smtpPort === "465",
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });

      await transporter.sendMail({
        from: `"ShopEase System" <${smtpUser}>`,
        to: ownerEmail,
        subject: emailSubject,
        html: emailBody
      });
      console.log(`[Order Email Alert] Email sent successfully to ${ownerEmail}`);
    } catch (err) {
      console.error("[Order Email Alert] Failed to send email via SMTP:", err);
    }
  } else {
    console.log("[Order Email Alert] SMTP credentials not fully configured. Outputting email details to server console:");
    console.log("Subject:", emailSubject);
    console.log("Body HTML:\n", emailBody);
  }
}

// Orders: Place Order
app.post("/api/orders", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { order } = req.body;

  if (!order || !order.id || !order.items || order.items.length === 0) {
    return res.status(400).json({ error: "Invalid order data." });
  }

  try {
    // 1. Save Order in Firestore
    await setDoc(doc(db, "Orders", order.id), order);

    // 2. Decrement Stocks in Products Collection
    for (const item of order.items) {
      const prodRef = doc(db, "Products", item.product.id);
      const prodDoc = await getDoc(prodRef);
      if (prodDoc.exists()) {
        const currentStock = prodDoc.data().stock;
        const newStock = Math.max(0, currentStock - item.quantity);
        await updateDoc(prodRef, { stock: newStock });
      }
    }

    // 3. Get customer email details from Users table
    let customerDetails = {
      name: order.customerName,
      email: "unknown@shopease.in",
      phone: order.shippingAddress?.phone || ""
    };

    const customerDoc = await getDoc(doc(db, "Users", order.customerId));
    if (customerDoc.exists()) {
      customerDetails.email = customerDoc.data().email;
    }

    // 4. Send operational backend email to site owner!
    await sendOrderNotificationEmail(order, customerDetails);

    res.status(201).json({ success: true, order });
  } catch (err) {
    console.error("Place order error:", err);
    res.status(500).json({ error: "Failed to process order." });
  }
});

// Orders: Update Order Status
app.put("/api/orders/:id", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: "Status value is required." });
  }

  try {
    const orderRef = doc(db, "Orders", id);
    const orderDoc = await getDoc(orderRef);
    if (!orderDoc.exists()) {
      return res.status(404).json({ error: "Order not found." });
    }

    await updateDoc(orderRef, { status });
    res.json({ success: true, id, status });
  } catch (err) {
    console.error("Update order error:", err);
    res.status(500).json({ error: "Failed to update order status." });
  }
});

// Cart: Get Cart
app.get("/api/cart", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: "UserId is required." });

  try {
    const cartDoc = await getDoc(doc(db, "Cart", userId));
    if (cartDoc.exists()) {
      res.json(cartDoc.data().items || []);
    } else {
      res.json([]);
    }
  } catch (err) {
    console.error("Get cart error:", err);
    res.status(500).json({ error: "Failed to retrieve cart." });
  }
});

// Cart: Save Cart
app.post("/api/cart", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { userId, items } = req.body;
  if (!userId || !items) return res.status(400).json({ error: "UserId and items are required." });

  try {
    await setDoc(doc(db, "Cart", userId), { userId, items });
    res.json({ success: true });
  } catch (err) {
    console.error("Save cart error:", err);
    res.status(500).json({ error: "Failed to save cart." });
  }
});

// Wishlist: Get Wishlist
app.get("/api/wishlist", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: "UserId is required." });

  try {
    const wishlistDoc = await getDoc(doc(db, "Wishlist", userId));
    if (wishlistDoc.exists()) {
      res.json(wishlistDoc.data().productIds || []);
    } else {
      res.json([]);
    }
  } catch (err) {
    console.error("Get wishlist error:", err);
    res.status(500).json({ error: "Failed to retrieve wishlist." });
  }
});

// Wishlist: Save Wishlist
app.post("/api/wishlist", async (req: any, res: any) => {
  if (!db) return res.status(500).json({ error: "Database not connected." });
  const { userId, productIds } = req.body;
  if (!userId || !productIds) return res.status(400).json({ error: "UserId and productIds are required." });

  try {
    await setDoc(doc(db, "Wishlist", userId), { userId, productIds });
    res.json({ success: true });
  } catch (err) {
    console.error("Save wishlist error:", err);
    res.status(500).json({ error: "Failed to save wishlist." });
  }
});

// Integrations & Vite Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
