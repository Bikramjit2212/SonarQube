const express = require('express')
const app = express()//server

//api
app.get('/',(req,res)=>{
    const tm= "not-used variable"
    let output=''
    //duplicate the logic
    for (let i=0; i<5, i++){
        output+='Hello'
    }
    res.send(output)
})
//Unused Function
function debugLog(msg){
    console.log('DEBUG: ',msg)
}

//security problem
const dbUser='admin'
const dbPassword='password123'

//server starting
app.listen(3000,()=>console.log('server started'))