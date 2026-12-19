import "dotenv/config";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { createEnquiryApp } from "./server/enquiry.js";

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: "hsons-enquiry-api",
      configureServer(server) {
        server.middlewares.use("/api/enquiry", createEnquiryApp());
      },
    },
  ],
});
