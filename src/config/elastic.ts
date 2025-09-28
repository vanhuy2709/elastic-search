import { Client } from "@elastic/elasticsearch";
import dotenv from "dotenv";

dotenv.config({ path: ".env.development" });

export const esClient = new Client({
  node: process.env.ES_NODE || "http://localhost:9200",
});
