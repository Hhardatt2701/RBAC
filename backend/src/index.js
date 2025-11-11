require('dotenv').config();
const express=require('express');
const cors = require('cors');

const dbConnect=require('./config/dbConnect');
const authRoutes=require('./routes/authRoutes');
const userRoutes=require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');

dbConnect();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

const PORT=process.env.PORT || 7002;

app.listen(PORT,()=>{
console.log(`Server is running on port ${PORT}`);
});
