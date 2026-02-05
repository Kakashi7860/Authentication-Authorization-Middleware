const express = require("express")
const app = express();

app.use(express.json());

const user = {
    username: "admin",
    password: "1234",
    role: "admin"
};

//Authentication = LOGIN
app.post("/login",(req,res)=>{
    const {username,password} = req.body;

    if(username === user.username && password === user.password ){
        res.send("login successful")
    }else{
        res.send("invalid credentials")
    }
})

//Authorization Middleware = PERMISSION
function checkAdmin(req,res,next){
    const role = req.query.role;

    if(role === "admin"){
        next();

    }else{
        res.send("only admin Allowed")
    }

}

app.get("/adminDashboard",checkAdmin,(req,res)=>{
    res.send("welcome admin")
})

app.listen(9000,()=>{
    console.log("server is ruuning")
})
//Authentication = LOGIN
////Authorization Middleware = PERMISSION