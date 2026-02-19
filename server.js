import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

app.post("/withdraw", async (req, res) => {

  const { userWallet, amount } = req.body;

  if (!userWallet || !amount) {
    return res.status(400).json({ error: "Missing data" });
  }

  // TODO: Add TON payout logic here

  console.log("Withdraw request:", userWallet, amount);

  res.json({ status: "Withdraw request received" });
});

app.get("/", (req, res) => {
  res.send("TON FLAP Backend Running");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server started");
});
