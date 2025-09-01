const mongoose = require('mongoose');
// require('dotenv').config(); 
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongourlLocal = process.env.MONGO_URL_LOCAL // local

const mongourl = process.env.MONGO_URL; // from .env file 

console.log('MONGO_URL:', mongourl);

mongoose.connect(mongourl);

// mongoose.connect(mongourl).then(()=>{
//     console.log('connected to mongoDB');
// }
// ).catch((e)=>{
//     console.log('error', e);
// }
// );
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('connected', ()=>{
    console.log('Connected to MongoDB');
}
);
db.once('disconnected', ()=>{
    console.log('Disconnected from MongoDB');
}
);
// export the db connection
module.exports = db;
