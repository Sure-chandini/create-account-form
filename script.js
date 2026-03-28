function submitForm(){
  let username = document.getElementById("username").value;
  let usernumber = document.getElementById("usernumber").value;
  let usermail = document.getElementById("usermail").value;
  if(username==""){
    document.getElementById("message1").innerHTML ="Kindly Enter the Name"
    return false;
  }
  else{
    document.getElementById("message1").innerHTML =""
  }
  if(usernumber==""){
    document.getElementById("message2").innerHTML ="Kindly Enter the Number"
    return false;
  }
  else{ 
    document.getElementById("message2").innerHTML =""
  }
  if(usermail==""){
    document.getElementById("message3").innerHTML ="Kindly Enter the mail"
    return false;
  }
  else{
    document.getElementById("message3").innerHTML =""
  }
  alert("Form is submitted")
  return true;
}
