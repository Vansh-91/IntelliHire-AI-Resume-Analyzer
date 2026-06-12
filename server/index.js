const express=require('express')
const app=express();
app.use(express.json());
const mongoose=require('mongoose');
const cors=require('cors');
app.use(cors());
const userroutes=require('./Routes/userRoutes');
const resumeroutes=require('./Routes/resumeRoutes')

//Connect Database
mongoose.connect("mongodb+srv://vanshgarg2345_db_user:123@cluster0.rpgtx39.mongodb.net/?appName=Cluster0").then((res)=>{
    console.log("mongo db connected succesfully");
}).catch(err=>{
console.log("something error occured",err);
})

// this is known as JSon Middleware ,without tis req.body will be undefined

app.use('/api/user',userroutes);
app.use('/api/resume',resumeroutes);
const PORT=3000;
app.listen(PORT,()=>{
console.log("backend is running at PORT",PORT);
})