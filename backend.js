import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import formModel from "./model/formModel.js"


dotenv.config()
const app=express();

mongoose.connect(process.env.MONGO_URI,{
    dbName:"project"
})
.then(()=>console.log("MongoDB Atlas connected"))
.catch((err)=>console.log("MongoDB connection error",err))


app.use(cors());
app.set("view engine","ejs");
app.use(express.json())
app.use(express.urlencoded({extended:true}));


app.get("/",(req,resp)=>{
    resp.render("form",{data:null})
})

app.post("/add-data",async (req,resp)=>{
    try{
        const storedData=await formModel.create(req.body);
        resp.render("success",{id:storedData._id});
    }catch(err){
        resp.send("<h1>Error:Unable to store data</h1>",err);
    }
})

app.get("/edit/:id",async (req,resp)=>{
    try{
        const data=await formModel.findById(req.params.id);
        resp.render("form",{data});
    }catch(err){
        resp.send("<h1>Error:Data not found</h1>");
    }
})

app.post("/update/:id",async (req,resp)=>{
    const id=req.params.id;
    try{
        const data=await formModel.findByIdAndUpdate(id,req.body,{new:true});
        if(data){
            resp.render("updateSuccess",{id: data._id});
        }else{
            resp.send("<h1>Please try again</h1>");
        }
    }catch(err){
        resp.send("<h1>Error: Unable to update data</h1>");
    }
})

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});