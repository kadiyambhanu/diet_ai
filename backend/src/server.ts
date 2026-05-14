import "dotenv/config";
import app from "./app";
import { connectDB } from "./config/db";

const port = Number(process.env.PORT) || 5000;

async function main() {
  await connectDB();
  app.listen(port, () => {
    console.log(`NutriAI API listening on port ${port}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
