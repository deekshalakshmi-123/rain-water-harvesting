//let btn=document.querySelector('#btn')
//btn.addEventListener('click',()=>{
    //alert('JS is working');
//});
const form=document.querySelector('register-form');
form.addEventListener('click',function(event){
   event.preventDefault();
const name=document.getElementById('name').value.trim();
const email=document.getElementById('name').value.trim();
const password=document.getElementById('name').value.trim();
notnull=true;
if(name===''||!email.includes('@')||password.length<4){
    alert("enter the valid detailes");
    notnull=false;
}
if(notnull){
    alert('submitted sucessfully');
    from.reset()
}

});
