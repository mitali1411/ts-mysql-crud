const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8000

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/users', require('./routes/userRoutes'));

app.listen(PORT, ()=>{
    console.log(`Server is running at port ${PORT}`)
});