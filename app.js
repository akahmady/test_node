const express = require('express')
const app = express()
const port = 3000

let req_counter = 0
app.get('/', (req, res) => {
  console.log("req  "+ req_counter++)
  res.send(`<h1>ak ahmad req num ${req_counter} تجربة عدد الريكويست</h1>`)

})

app.listen(port, '0.0.0.0', () => {
  console.log(`Example app listening on port ${port}`)
})