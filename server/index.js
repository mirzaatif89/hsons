import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createEnquiryRouter } from "./enquiry.js";

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(currentDirectory, "..");
const distDirectory = path.join(projectRoot, "dist");
const port = Number(process.env.PORT || 3000);

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use("/api/enquiry", createEnquiryRouter());

app.use(express.static(distDirectory, { index: false }));
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api/")) return next();
  return res.sendFile(path.join(distDirectory, "index.html"), (error) => {
    if (error && !res.headersSent) next(error);
  });
});

app.use((req, res) => {
  if (req.path.startsWith("/api/")) return res.status(404).json({ message: "Endpoint not found." });
  return res.status(404).send("Not found");
});

app.use((error, req, res, _next) => {
  console.error("[server] Request failed", { message: error?.message, code: error?.code });
  if (req.path.startsWith("/api/")) {
    return res.status(500).json({ message: "Something went wrong while processing your enquiry. Please try again." });
  }
  return res.status(500).send("The page could not be loaded.");
});

app.listen(port, "0.0.0.0", () => {
  console.log(`[server] HSONS site listening on port ${port}`);
});
