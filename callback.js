function register(){
    setTimeout(()=>{
       console.log("register here");
    },1000)
    
}
function Login(){
    setTimeout(()=>{
       console.log("login here");
    },1000)
}
function fetch(){
    setTimeout(()=>{
       console.log("fetch here");
    },1000)
}
function display(){
    setTimeout(()=>{
       console.log("display here");
    },1000)
}
register(()=>{
    login(()=>{
        fetch(()=>{
            display()
        })
    })
});
Login();
fetch();
display();
console.log("call another App");