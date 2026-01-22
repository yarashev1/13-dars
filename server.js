import express from "express"
import {engine} from "express-handlebars"

const app=express()
app.engine('hbs', engine({defaultLayout:false}));
app.set("view engine", "hbs")
const users=[
    
{ 
        id:1,
    name:"ali",
    age:23

},
{ 
        id:1,
    name:"ali",
    age:23

},
{ 
        id:1,
    name:"ali",
    age:23

}

]

app.get("/",(req,res)=>{
    res.render("home",{title:"All Users",users})

})


app.listen(4545,()=>console.log("server is run"))