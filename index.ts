import 'dotenv/config';
import { Client, Collection, GatewayIntentBits } from 'discord.js';
import mongoose from 'mongoose';
import { loadCommands } from './Handlers/commandHandler.ts';
import { loadEvents } from './Handlers/eventHandler.ts';
import { processErrorHandler } from './Handlers/errorHandler.ts';
import type { BotClient } from './types.ts';

const token = process.env['DISCORD_TOKEN'];
if (!token) {
    throw new Error('DISCORD_TOKEN is not defined. Add it to your .env file.');
}

const client = new Client({
    intents: [GatewayIntentBits.Guilds],
}) as BotClient;

client.commands = new Collection();
client.subCommands = new Collection();

processErrorHandler();

const mongoUrl = process.env['MONGODB_URL'];
if (mongoUrl) {
    await mongoose.connect(mongoUrl);
    console.log('Connected to MongoDB.');
}

await loadCommands(client);
await loadEvents(client);
await client.login(token);
