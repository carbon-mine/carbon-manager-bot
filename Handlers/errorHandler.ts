export function processErrorHandler(): void {
    process.on('unhandledRejection', (reason) => {
        console.error('Unhandled promise rejection:', reason);
    });

    process.on('uncaughtException', (error) => {
        console.error('Uncaught exception:', error);
        process.exitCode = 1;
    });
}
