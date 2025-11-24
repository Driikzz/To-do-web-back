import mongoose from 'mongoose';
import env from './env';

const connectDatabase = async () => {
  try {
    await mongoose.connect(env.mongoUri);
    console.log('MongoDB connecté');
  } catch (error) {
    console.error('Échec connexion MongoDB', error);
    process.exit(1);
  }
};

export default connectDatabase;

