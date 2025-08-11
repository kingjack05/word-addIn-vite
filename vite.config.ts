import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// import viteBasicSslPlugin from "@vitejs/plugin-basic-ssl";
import devCerts from "office-addin-dev-certs";

async function getHttpsOptions() {
  const httpsOptions = await devCerts.getHttpsServerOptions();
  return {
    ca: httpsOptions.ca,
    key: httpsOptions.key,
    cert: httpsOptions.cert,
  };
}

// https://vite.dev/config/
export default defineConfig({
  server: { https: await getHttpsOptions(), port: 3333 },
  plugins: [react()],
});
