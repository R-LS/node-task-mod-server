import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectToDatabase, getClient } from './config/database.js';
import taskRoutes from './routes/tasks.js';

// Get current file's directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'static')));

// API routes
app.use('/api/tasks', taskRoutes);

// Centralized error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: err.message || 'Something went wrong!' });
});

// Serve frontend for any other route
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'static', 'index.html'));
});

async function startServer() {
    await connectToDatabase();
    
    app.listen(port, () => {
        console.log(`Server is listening on port ${port}`);
    });
}
  
// Handle application termination
process.on('SIGINT', async () => {
    const client = getClient();
    await client.close();
    console.log('MongoDB connection closed due to app termination');
    process.exit(0);
});
  
// Start the server
startServer();