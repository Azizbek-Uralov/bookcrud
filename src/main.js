import express from 'express';
import {env} from './config/index.js';
import { connectDB } from './config/db.js';
import router from './router/author.route.js';
import bookRouter from './router/book.route.js'

const app = express()
 
app.use(express.json());

await connectDB()

app.use('/author', router);
app.use('/book', bookRouter);

app.listen(env.PORT, ()=> console.log('Server on running..'));