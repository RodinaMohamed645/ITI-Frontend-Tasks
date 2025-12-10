var refreshCount=1;
function createCookie()
{
 setCookie(document.getElementById("name").name,document.getElementById("name").value)
 setCookie(document.getElementById("age").name,document.getElementById("age").value)
 setCookie(document.getElementById("color").name,document.getElementById("color").value)
 
 var gender = document.querySelector('input[name="Gender"]:checked');
  
  if (gender) {
    setCookie("Gender", gender.value);
  } else {
    alert("Please select a gender.");
  }
  //setCookie("Gender",gender.value)
  setCookie("refreshCounter",refreshCount)
  window.location.href = "welcome.html";
}
//getCookie
//console.log(getCookie("username"));
//deleteCookie
//deleteCookie("color")
