// this is tp apply middleware to whole project 


// const express = require('express')

// const app = express()

// const port = 5000

// app.use((req, res, next) => {
//     if (10 < 20) {
//         next()
//     }
// })

// app.get('/home', (req, res) => {
//     res.send('hello , im home page')
// })

// app.get('/about', (req, res) => {
//     res.send('hello , im about page')
// })

// app.get('/user/121',(req, res)=>{
//     res.send('hello , im user page')
// })

// app.listen(port, () => {
//     console.log(`Server running on http://localhost:${port}`)
// })



// This is to applu middleware to separte functions


const express = require('express')

const app = express()

const port = 5000

const firstHandler = ((req, res, next) => {
    if (10 < 20) {
        next()
    }
})

app.get('/home',firstHandler , (req, res ) => {
    res.send('hello , im home page')
})

app.get('/about',firstHandler, (req, res) => {
    res.send('hello , im about page')
})

app.get('/user/121',(req, res)=>{
    res.send('hello , im user page')
})

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
})

