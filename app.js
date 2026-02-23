class User {
    constructor(login, password, username) {
        this.login = login;
        this.password = password;
        this.username = username;
    }
}

const users = [
    new User("admin", "1234", "Администратор"),
    new User("john", "1111", "John Smith"),
    new User("anna", "2222", "Anna Brown")
];

function login() {
    const loginValue = document.getElementById("login").value;
    const passwordValue = document.getElementById("password").value;

    const foundUser = users.find(user =>
        user.login === loginValue && user.password === passwordValue
    );

    if (foundUser) {
        Swal.fire({
            icon: 'success',
            title: `Добро пожаловать, ${foundUser.username}!`,
            confirmButtonText: 'ОК'
        });
    } else {
        Swal.fire({
            icon: 'error',
            title: 'Ошибка',
            text: 'Неверный логин или пароль'
        });
    }
}