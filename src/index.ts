import "reflect-metadata";
import express from "express";
import dotenv from "dotenv";
import { useExpressServer, useContainer } from "routing-controllers";
import { Container } from "typedi";
import path from "path";

import { AppDataSource } from "@config/data-source";
import { esClient } from "@config/elastic";

dotenv.config({ path: ".env.development" });

useContainer(Container);

const app = express();
const PORT = process.env.PORT || 3001;

// Setup routing-controllers
async function bootstrap() {
  try {
    // 1. Init database
    await AppDataSource.initialize();
    console.log("✅ Database connected");

    // 2. Ensure Elasticsearch index
    const index = "users"; 

    const exists = await esClient.indices.exists({ index });

    if (!exists) {
      await esClient.indices.create({ 
        index,
        mappings: {
          properties: {
            id: { type: "integer" },
            name: { type: "text" },
            email: { type: "keyword" },
          },
        },
      });
      console.log("✅ Elasticsearch index created:", index);
    } else {
      console.log("ℹ️ Elasticsearch index already exists:", index);
    }

    // 3. Setup Express with controllers
    useExpressServer(app, {
      controllers: [path.join(__dirname, "/controllers/**/*.ts")],
    });

    // 4. Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ App bootstrap failed:", error);
    process.exit(1); // dừng hẳn app nếu lỗi
  }
}

bootstrap();
