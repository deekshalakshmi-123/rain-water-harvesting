// let btn = document.querySelector('#btn');
// btn.addEventListener('click', () => {
//     alert('JS is working');
// });

const form = document.querySelector('#register-form');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    let notnull = true;

    if (name === '' || !email.includes('@') || password.length < 4) {
        alert("Enter valid details");
        notnull = false;
    }

    if (notnull) {
        alert('Submitted successfully');
        form.reset();
    }
});
