const express = require('express');

const app = express();

// app.get('/', (req, res) => {
//     res.send('Hello World')
//   })

app.get('/', function (req, res) {
    res.send( 'Welcome to my hotel... How i ca help you ?')
    })
app.get('/chicken' ,(req, res)=>{
    res.send('sure sir, i would love to serve chicken')
})
app.get('/idli' ,(req, res)=>{
    var customisedIdli = {
        name: "idli",
        price: 50,
        inStock : true,
        withSambhar : false
    }
    res.send(customisedIdli);
})
app.post('/login' ,(req, res)=>{
    res.send('logged in successfully')})
// app.listen(3000); // port number 3000; server listens on this port number.
// // this makes up a server
// console.log("server is listening on port 3000");
// // get,post,patch,delete - method to send/recieve data from server

// instead of doing the above - we can use simply callabck function

app.listen(3000, function () {console.log("server is listening on port 3000")});