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

app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name || 'gajal' // from request body
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

app.patch('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  if (req.body.name) {
    user.name = req.body.name;
  }

  res.json(user);
});

app.delete('/users/:id',(req,res)=>{
  const id = req.params.id
  const user = users.findIndex((u)=> u.id == id)
 if (user === -1) return res.status(404).send("User not found");
  const deleteuser = users.splice(user,1)
  res.json(deleteuser)
})


app.put('/users/:id',(req, res)=>{
  const id = parseInt(req.params.id)
  const name = req.body.name
 const user = users.find((u) => u.id === id);
if (!user) return res.status(404).send("User not found");

  user.name = name
  res.json(user)
})



// app.get('/users', (req, res) => {
//   res.json(users);
// });


app.listen(9000, () => {
  console.log('Server running on http://localhost:9000');
});