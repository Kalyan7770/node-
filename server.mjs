import http from "http";
import { json } from "stream/consumers";
let toDos = [
    {
        id:1,
        title:"to do demo",
    },
];
const server = http.createServer((req,res) =>{
    console path = req.url;
    console method = req.method;
    res.setHeader("Content-type","application/json")
    if (method == 'Get'){
        //http;//localhost;3000/todos
if (path =="/todos"){
    res.end(JSON.stringify(toDos));

}
    }
});
   server.listen(3000, () => console.log("server is up and running on port 30000"));