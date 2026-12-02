const axios = require("axios");
//axios and fetch
// cons

// async function main() {
//     let todo = await fetch("https://dummyjson.com/todos");
//     let res = await todo.json();
//     console.log(res.todos[0]);
// }



async function axiosMain() {
    let todo = await axios.get("https://dummyjson.com/todos");
    console.log(todo.data.todos[0]);
}
// main();
axiosMain()