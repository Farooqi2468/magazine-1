export const users = [];

export const addUser = (user) => {
    const existingUser = users.find (u => u.username === user.username || u.email === user.email);

    if (existingUser){
        alert("user name already exits")
    }


    users.push(user);
    return user
}