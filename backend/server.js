const express = require('express')
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const app = express()
const port = 3000


app.get('/', (req, res) => {
  res.send('Hello World!')
})

// books
app.post( '/addbook' , (req,res) =>{

  const { title ,summary , isbn , url,authorId,genres } = req.body 

  if ( !title || !summary || !isbn || !url || !authorId || !genres){\
    res.send("Some data is missing")
  }

      const user = await prisma.user.create({
          data: {
            title:title , 
            summary:summary,
            isbn:isbn,
            url:url,
            authorId:authorId ,
            genres:genres
          },
        })
  
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
