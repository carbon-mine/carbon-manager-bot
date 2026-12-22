import { SlashCommandBuilder, type ChatInputCommandInteraction } from 'discord.js';
import type { BotClient } from '../../types.ts';

export default {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Check whether the bot is online.'),
    async execute(interaction: ChatInputCommandInteraction, client: BotClient) {
        await interaction.reply({ content: `Pong! Gateway latency: ${client.ws.ping}ms` });
    },
};
