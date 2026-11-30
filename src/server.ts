import app from "./app";
import { initDB } from "./config/db";
import config from "./config/env";

const main = async () => {
  try {
    await initDB();

    app.listen(config.port, () => {
      console.log(`Server running on this ${config.port} port`);
    });
  } catch (error) {
    console.error(error);
  }
};
main();
