const express = require("express");
const path = require("path");
const cookieParser = require('cookie-parser');
const {connectToMongoDB} = require("./connect");
const urlRoute = require("./routes/url");
const staticRoute = require('./routes/staticRouter');
const userRoute = require('./routes/user');
const { restrictTologgedinUserOnly,checkAuth } = require("./middleware/auth");

const app = express();
const PORT = 8001;

connectToMongoDB('mongodb://localhost:27017/short-url')
.then(() => console.log('Mongodb connected'));

app.set("view engine","ejs");
app.set('views',path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());

app.use("/url",restrictTologgedinUserOnly, urlRoute);
app.use("/", checkAuth, staticRoute);
app.use('/user', userRoute);

app.listen(PORT,()=>console.log(`Server Started at PORT ${PORT}`));
