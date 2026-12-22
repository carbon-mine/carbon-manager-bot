import { Client, Collection } from 'discord.js';

export interface BotClient extends Client {
    commands: Collection<string, any>;
    subCommands: Collection<string, any>;
}
