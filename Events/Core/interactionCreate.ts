import type { ChatInputCommandInteraction } from 'discord.js';
import type { BotClient } from '../../types.ts';

const developerIds = new Set(
    (process.env['DEV_IDS'] ?? '')
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean)
);

export default {
    name: 'interactionCreate',
    async execute(interaction: ChatInputCommandInteraction, client: BotClient) {
        if (!interaction.isChatInputCommand()) return;

        const command = client.commands.get(interaction.commandName);
        if (!command) {
            console.error(`No command registered for "${interaction.commandName}".`);
            return;
        }

        if (command.developerOnly && !developerIds.has(interaction.user.id)) {
            await interaction.reply({
                content: 'This command is restricted to developers.',
                ephemeral: true,
            });
            return;
        }

        try {
            await command.execute(interaction, client);
        } catch (error) {
            console.error(`Command "${interaction.commandName}" failed:`, error);
            const reply = {
                content: 'There was an error while running this command.',
                ephemeral: true,
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(reply);
            } else {
                await interaction.reply(reply);
            }
        }
    },
};
