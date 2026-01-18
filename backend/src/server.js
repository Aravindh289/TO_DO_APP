import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import express from 'express';

import notesRouter from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';

const app = express();

//middleware
app.use(express.json());
app.use(cors(
  {
    origin:"http://localhost:5173",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
  }
));
app.use(rateLimiter);

app.use('/api/notes', notesRouter);

const PORT = process.env.PORT;

await connectDB()
.then()
{
  app.listen(PORT,async () => { 
    console.log(`Server is running on port ${PORT}`);
  });
} 