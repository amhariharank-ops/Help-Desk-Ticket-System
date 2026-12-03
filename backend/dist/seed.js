"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const seed_service_1 = require("./database/seeds/seed.service");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const seeder = app.get(seed_service_1.SeedService);
    await seeder.seedDatabase();
    await app.close();
    process.exit(0);
}
bootstrap();
//# sourceMappingURL=seed.js.map