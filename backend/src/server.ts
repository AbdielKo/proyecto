import app from './app';
import { env } from './config/env';
import { sequelize } from './db/models';

(async () => {
  try {
    await sequelize.authenticate();
    console.log('🔌 Conexión a Postgres OK');
    app.listen(env.port, () => {
      console.log(`🚍 API lista en http://localhost:${env.port}`);
    });
  } catch (e) {
    console.error('❌ Error conectando a la DB:', e);
    process.exit(1);
  }
})();
