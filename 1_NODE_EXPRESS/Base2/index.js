require('dotenv').config()
const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/listen', (req, res) => {
  res.send('Hello  Anuj!')
})

app.get('/youtube',(req,res)=>{
    res.send("<h2>chai aur code </h2>")
})

app.listen(process.env.PORT, () => {
  console.log(` server started ${port}`)
}) 