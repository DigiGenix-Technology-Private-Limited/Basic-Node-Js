require("dotenv").config(); 
const cors = require("cors");
const express = require("express"); 
const connectDB = require("./config/db"); 
 
const app = express(); 
app.use(cors());
app.use(express.json()); 

connectDB(); 
// Routes 
app.use("/api/students", require("./routes/studentRoutes")); 
app.get("/", (req, res) => { 
res.send("Student API Running"); 
}); 
const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => { 
console.log(`Server running on port ${PORT}`); 
}); 