import { app } from "./app";
import { AppDataSource } from "./config/data-source";
import { env } from "./config/env";

async function bootstrap() {
  await AppDataSource.initialize();
  console.log("Database connected");

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
}

bootstrap();
