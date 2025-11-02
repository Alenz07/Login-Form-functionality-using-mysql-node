console.log("Yees connected")
authenticate =  async (event)=>{
event.preventDefault()
alert("data sent")

obj = {
    email: document.getElementById("email").value,
    password: document.querySelector("#password").value
}
try {
    console.log("yes function is working")
    await axios.post("http://localhost:2000/auth", obj)
    console.log(` data is sent ${obj.email}`)
    alert("response.data")
} catch (error) {
alert(error.response.data)
}

} 