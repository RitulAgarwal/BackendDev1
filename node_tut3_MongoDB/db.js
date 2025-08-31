const mongoose = require('mongoose');
const mongourl = 'mongodb://127.0.0.1:27017/hotels'
// mongoose.connect(mongourl).then(()=>{
//     console.log('connected to mongoDB');
// }
// ).catch((e)=>{
//     console.log('error', e);
// }
// );
mongoose.connect(mongourl);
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
