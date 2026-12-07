const express = require("express");
const app = express();

const targets = ["https://orders.example.com/paystack", "https://crm.example.com/paystack"];

app.post("/paystack", express.raw({ type: "application/json" }), (req, res) => {
  // Answer Paystack first, then forward.
  res.sendStatus(200);

  // Pass the signature headers on so each server can check them.
  const headers = { "content-type": "application/json" };
  for (const name of ["paystack-signature", "x-paystack-signature"]) {
    if (req.headers[name]) headers[name] = req.headers[name];
  }

  for (const url of targets) {
    fetch(url, {
      method: "POST",
      headers,
      body: req.body, // the raw bytes: re-encoding the JSON breaks the signature
    }).catch((error) => console.error(url, error));
  }
});

app.listen(3000);
