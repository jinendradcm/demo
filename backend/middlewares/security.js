const helmet = require("helmet");
const hpp = require("hpp");
const cors = require("cors");
const express = require("express");
const cookieParser = require("cookie-parser");

function applySecurity(app) {
  app.set("trust proxy", 1);

  app.use(helmet());
  app.use(hpp());

  app.use(express.json({ limit: "500mb" }));
  app.use(express.urlencoded({ limit: "500mb", extended: true }));
  app.use(cookieParser());

  const corsOptions = {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
      "Accept",
      "X-CSRF-Token",
      "csrf-token",
    ],
  };

  app.use(cors(corsOptions));

  // Important: handle preflight requests
  app.options("*", cors(corsOptions));
}

module.exports = applySecurity;
