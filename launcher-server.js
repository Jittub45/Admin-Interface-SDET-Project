import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'online' });
});

// Endpoint to run the automation
app.get('/api/run-automation', (req, res) => {
    console.log('Received request to run automation...');

    // Execute the npm run demo command
    exec('npm run demo', { cwd: __dirname }, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error executing automation: ${error}`);
            // Don't crash the server on error, just log it. 
            return;
        }
        console.log(`Automation Output: ${stdout}`);
    });

    res.json({ message: 'Automation started! Check the browser window.' });
});

app.listen(PORT, () => {
    console.log(`Launcher Server running on http://localhost:${PORT}`);
});
