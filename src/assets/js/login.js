const loginForm = document.getElementById("loginForm")

loginForm.addEventListener("submit", (event)=>{
    event.preventDefault()
    
    const email = document.getElementById("email").value 
    const password = document.getElementById("password").value
    
    if(email==="admin@gamil.com" && password==="123456789012"){
        //un payload es la informcion que almaceno en un Token 
        const payload = {
            email: email,
            rol: "admin",
            exp: Date.now() + (60000*15)
        }
        //Ahora crearemos el token con su informacion
        const Token = btoa(JSON.stringify(payload) )
        localStorage.setItem("token", token)
        window.location.href = "src/admin/admin.html"
    }

})