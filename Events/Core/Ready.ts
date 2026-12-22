import { ActivityType, type Client } from 'discord.js';
import { syncCommands } from '../../Handlers/commandHandler.ts';
import type { BotClient } from '../../types.ts';

export default {
    name: 'clientReady',
    once: true,
    async execute(client: Client<true>) {
        await syncCommands(client as BotClient);
        client.user.setActivity('your commands', { type: ActivityType.Listening });
        console.log(`Ready as ${client.user.tag}`);
    },
};
