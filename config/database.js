const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        console.log(process.env.DB_CONNECTION);
        await mongoose.connect(process.env.DB_CONNECTION);

        console.log('MongoDB Connected');
    }
    catch(err) {
        console.log(err);
    }
};

module.exports = connectDB;