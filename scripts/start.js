require('colors')
const os = require('os')
const { execSync } = require('child_process')
const { Logger } = require('@nestjs/common')

const fileStartApplication = {
    build: 'dist/main/main.js',
    default: 'src/main/main.ts'
}

const commandArgs = ['--no-warnings']
const flagArgs = process.argv

const hasFlagBuildApp = flagArgs.find(flag => flag === '--build')
if (!hasFlagBuildApp) commandArgs.push('-r ts-node/register')

const logApplicationStart = new Logger('NodeApplicationStart')

logApplicationStart.log(`Node Application Start in version ${process.version.magenta}`)

const totalMemory = os.totalmem()
const totalMemoryGB = (totalMemory / (1024 * 1024 * 1024)).toFixed(1)
const maxOldSpaceSizeDefaultMachine = Math.floor(totalMemory * 0.8 / (1024 * 1024))
const maxOldSpaceSize = process.env.MAX_OLD_SPACE_SIZE || maxOldSpaceSizeDefaultMachine
const maxOldSpaceSizeGB = (maxOldSpaceSize / 1024).toFixed(1)
logApplicationStart.log(`Max Old Space Size: ${maxOldSpaceSizeGB.magenta}/${totalMemoryGB.white} ${'GB'.green}`)
commandArgs.push( `--max-old-space-size=${maxOldSpaceSize}`)

const hasEnvFlag = flagArgs.find(flag => /--env(=.*)?/.test(flag));
if (hasEnvFlag && hasEnvFlag.split('=')[1]) {
    const getEnv = hasEnvFlag.split('=')[1]
    commandArgs.push(`--env-file=.env.${getEnv}`)
} else {
    commandArgs.push(`--env-file=.env.development`)
}

const hasFlagDebugger = flagArgs.find(flag => flag === '--debug');
if (hasFlagDebugger) commandArgs.push('--inspect')

const isFlagWatchFiles = flagArgs.find(flag => flag === '--watch')
if (isFlagWatchFiles) commandArgs.push('--watch')

if (hasFlagBuildApp) commandArgs.push(fileStartApplication.build)
else commandArgs.push(fileStartApplication.default)


const child = execSync('node ' + commandArgs.join(' '), {
    stdio: 'inherit',
    shell: true,
    cwd: process.cwd()
})

child.on('error', (error) => {
    logApplicationStart.error(`Error: ${error.message}`);
});

child.on('exit', (code) => {
    logApplicationStart.warn(`Process exited with code: ${code}`);
});