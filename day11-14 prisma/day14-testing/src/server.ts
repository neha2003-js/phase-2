import 'dotenv/config';
import { createApp } from './app';
import { close } from './db';
import { repo } from './repository';
import { createService } from './service';

const server = createApp(createService(repo)).listen(3000, () => console.log('http://localhost:3000'));
process.on('SIGINT', () => server.close(async () => { await close(); process.exit(0); }));
