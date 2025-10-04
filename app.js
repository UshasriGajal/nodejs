// var http = require('http')

// http.createServer(function(req,res){
//     // res.write('hellloooo')/
//     res.writeHead(200, 'content')
// // res.writeHead(statusCode, statusMessage?, headers?)
// // statusCode → The HTTP status code (e.g., 200, 404, 500).
// // statusMessage (optional) → Custom message instead of the default (e.g., "OK", "Not Found").
// // headers (optional) → An object with key-value pairs of headers.

//     res.end()
// }).listen(8080)



// using fs modules

var fs = require('fs')

fs.readFile('write1.js','utf8', (err,data)=>{
    if(err)
        console.log(err)
    else
        console.log(data)
})



// fs.writeFile('write1.js','console.log("write1 content")', function(error){
//     console.log('data in write1')   // if there is no file then in creates file 
// })                                  // if there is a file then it replace the whole content

// var fs = require('fs')
// fs.appendFile('write1.js', 'console.log("appended data")', function(error){
//     console.log('appeneded data')
// })


// var fs = require('fs')
// fs.unlink('deleting.js', function(error){
//     console.log('deleted data')  // it deletes the file
// })


// var fs = require('fs')
// fs.access('deleting.js', function(error){
//     if(error)
//         console.log('file does not exist')
//     else
//         console.log('accessed data')  // it deletes the file
// })


// // creating directories/ folder
// fs.mkdir('newFolder', (err) => {
//     if (err) throw err;
//     console.log('Folder created!');
// });


// // removing a directory
// fs.rmdir('oldFolder', (err) => {
//     if (err) throw err;
//     console.log('Folder removed!');
// });
