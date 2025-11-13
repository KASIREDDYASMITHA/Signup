function login(userName, password) {
    
    let users = ["asmitha", "john", "alice", "mike"];

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    }

    if (password === "Emp@123") {
        return "Login Successful...";
    } else {
        return "Wrong Password....";
    }
}


console.log(login("john", "Emp@123"));  
console.log(login("john", "wrongPass")); 
console.log(login("newUser", "Emp@123"));
