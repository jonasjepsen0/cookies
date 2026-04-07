const setCookie = (name, value, days = 7) => {
  const expires = new Date(Date.now() + days * 86400000).toUTCString()
  document.cookie = `${name}=${value}; expires=${expires}; path=/`
}


if (document.cookie.includes("true")) {
document.getElementById("cookieboks").style.display = "none"
}

document.getElementById("accept").addEventListener("click", () => {
    setCookie("cookieConsent", "true", "7")
    document.getElementById("cookieboks").style.display = "none"
    console.log("cookie accepteret")
})

document.getElementById("afvis").addEventListener("click", () => {
    setCookie("cookieConsent", "false", "7")
    document.getElementById("cookieboks").style.display = "inline"
    console.log("cookie afvist")
})

document.getElementById("cookieboks").style.border = "2px solid black"
document.getElementById("cookieboks").style.width = "20vw"