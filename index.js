const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const userRouter = require('./router/userRouter');
const dotenv = require('dotenv');

app.use(express.json());
app.use(cors());
dotenv.config();


mongoose.connect(process.env.DB_URL)
.then(() => {
  console.log('Connecting to the MongoDB');
})
.catch((err) => {
  console.log(err);
})

app.use('/user', userRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});