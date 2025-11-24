import app from './app';
import env from './config/env';
import connectDatabase from './config/database';

const start = async () => {
  await connectDatabase();

  app.listen(env.port, () => {
    console.log(`API démarrée sur le port ${env.port}`);
  });
};

start().catch((error) => {
  console.error('Impossible de démarrer le serveur', error);
  process.exit(1);
});

