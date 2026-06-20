// import the fs module 
const fs = require('fs')

//read the text cotent from the file

// fs.readFile('./input.txt','utf-8',(err,data) => {
    // fs.writeFile('./output.txt' ,'Hai How are your..!', (err) =>
        // fs.appendFile('./output.txt', '\nto be append to the new line',(err) =>
            fs.unlink('./output.txt',(err) =>
        
        {

    if (err){
        console.log('There is some error in the txt file')
        console.log('Error', err)
        return
    }
    // console.log(data)
    // console.log(data.split('\n'))
    // let lines = 0;
    // data
    //     .split('\n')
    //     .forEach((line) =>
    //     {
    //         lines++
    //     })
    //     //console.log(`The text has ${lines} lines`)
    //     console.log(data.split('\n')[data.split('\n').length-3].split(' '))
})