const fs = require('fs');
const path = require('path');
const readline = require('readline');

const configPath = path.join(__dirname, 'config.js');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('--- Update Z-Library URL ---');
console.log('Please check https://x.com/Z_Lib_official for the latest URL.');

rl.question('Enter the new URL (e.g., https://singlelogin.re): ', (newUrl) => {
    if (!newUrl) {
        console.log('No URL entered. Exiting.');
        rl.close();
        return;
    }

    // Basic validation
    if (!newUrl.startsWith('http')) {
        console.warn('Warning: URL should start with http:// or https://');
    }

    try {
        let fileContent = fs.readFileSync(configPath, 'utf8');

        // Extract JSON part using regex
        const jsonMatch = fileContent.match(/const ZLIB_CONFIG = ({[\s\S]*?});/);

        if (jsonMatch && jsonMatch[1]) {
            const config = JSON.parse(jsonMatch[1]);
            config.url = newUrl.trim();
            config.lastUpdated = new Date().toISOString();

            const newFileContent = `const ZLIB_CONFIG = ${JSON.stringify(config, null, 2)};\n`;
            fs.writeFileSync(configPath, newFileContent);
            console.log(`Success! URL updated to: ${config.url}`);
        } else {
            console.error('Error: Could not parse config.js structure.');
        }

    } catch (err) {
        console.error('Error updating config file:', err.message);
    }

    rl.close();
});
