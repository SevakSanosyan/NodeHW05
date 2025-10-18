//4 էջ ամեն հարցումը տանի այդ էջ
//մի հատ json ֆորմատի ֆայլ մեջը user-ներ
 //եթե օրինակ գրեն users/1 պիտի տանի 1 այդի ուզերին ցույց տա
 //  մի հատ էլ էրրոր էջ


 let fs = require('fs').promises
 let path = require('path')
 let http = require('http')

    let users = fs.readFile(path.join('DB', 'data.json'), 'utf-8')
    .then(data => JSON.parse(data))

 let server = http.createServer(function(req, res) {
    if(req.url === '/users') {
    //     users.then( usersData => {
    //         res.write(JSON.stringify(usersData))
    //         res.end()
    //     }

    //     )
    users.then(usersData => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(usersData));
    })

    }


    

 })


 server.listen(8000, (err) => {
    if(!err) {
        console.log('ok');
        
    }
 })