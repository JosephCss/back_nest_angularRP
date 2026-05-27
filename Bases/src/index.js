 const express=require("express"); // importamos
 const app=express() // arrancamos
 
app.get("/blog",function(req,res){
    return res.json({Mensaje:"Saludos desde NodeJS al blog"})
})

 app.listen(3000, function(){ //levantamos el servidor
    console.log("Mi servidor de NodeJs");
 })
