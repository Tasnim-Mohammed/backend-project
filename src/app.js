const express = require("express")
const path = require ("path")
const app = express()
const port = process.env.PORT || 3000;

const publicDirectory =  path.join(__dirname , "../public")
app.use (express.static (publicDirectory))

app.set('view engine', 'hbs');

const geocode=require("./tools/geocode")
const forecast=require("./tools/forecast")


const viewsDirectory = path.join (__dirname , '../views')
app.set('views', viewsDirectory);

app.get('/',(req,res)=>{
    res.render('index')
})


app.get('/weather',(req,res)=>{
    if(!req.query.address){
        return res.send({
            error:"you must provide an address"
        })
    }
    geocode(req.query.address,(error,data)=>{
        if(error){
            return res.send({error})
        }
        forecast(data.longitude,data.latitude,(error,dataforcast)=>{
            if(error){
                return res.send({error})
            }
            res.send({
                location:req.query.address,
                longitude:data.longitude,
                latitude:data.latitude,
                forecast:dataforcast
            })
        })
    })
})

            
app.get('*' , (req , res)=> {
    res.send('404 Page Not Founded')
})

app.listen(port,()=>{
    console.log("server is running on port "+port)
});