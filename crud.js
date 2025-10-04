const express = require ('express')

const app = express()

app.use(express.json());

let users = [
  { id: 1, name: "Usha" },
  { id: 2, name: "Sri" }
];


app.get('/users',(req, res)=>{
    res.json(users)
})


app.listen(9000, () => {
  console.log('Server running on http://localhost:9000');
});