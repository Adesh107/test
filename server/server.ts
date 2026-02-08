import express, { Request, Response } from 'express';
import 'dotenv/config'
import cors from 'cors';
import userRouter from './routes/userRoutes.js';
import projectRouter from './routes/projectRoutes.js';

// We don't need real auth routes anymore
// import { toNodeHandler } from 'better-auth/node'; 
// import { auth } from './lib/auth.js';

const app = express();
const port = 3000;

// Allow Frontend Connection
const corsOptions = {
    origin: ["http://localhost:5173", "http://localhost:3000"], 
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json({limit:'50mb'}))

// --- REMOVED THE CRASHING AUTH ROUTE ---
// app.all(/^\/api\/auth\/.*/, toNodeHandler(auth)); 

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live (Auth Bypassed)!');
});

app.use('/api/user', userRouter);
app.use('/api/projects', projectRouter);

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
    console.log(`🔓 Auth is bypassed: Everyone is now "Demo User"`);
});