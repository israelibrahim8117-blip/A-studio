emailjs.init("YOUR_PUBLIC_KEY");

const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", function(e){
e.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const subject = document.getElementById("subject").value.trim();
const message = document.getElementById("message").value.trim();

if(name === ""){
status.innerHTML="Enter your name.";
status.style.color="red";
return;
}

if(email===""){
status.innerHTML="Enter your email.";
status.style.color="red";
return;
}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){
status.innerHTML="Invalid email address.";
status.style.color="red";
return;
}

if(subject===""){
status.innerHTML="Enter a subject.";
status.style.color="red";
return;
}

if(message===""){
status.innerHTML="Enter your message.";
status.style.color="red";
return;
}

status.innerHTML="Sending...";

status.style.color="blue";

emailjs.sendForm(
"service_f30txdj",
"YOUR_TEMPLATE_ID",
form
)

.then(function(){

status.innerHTML="Message sent successfully!";
status.style.color="green";
form.reset();
})

.catch(function(){
status.innerHTML="Something went wrong.";
status.style.color="red";
});

});