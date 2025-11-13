function signup(userName) {
    
    let users = ["asmitha", "john", "alice", "mike"];
    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}


console.log(signup("john"));   
console.log(signup("newUser"));  
