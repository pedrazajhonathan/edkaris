let texto = "bb, tu eres la chica mas hermosa que conozco, te amo, este años sera lleno de bendiciones para toda tu familia y para nosotros dos bb, juntos como uno solo, porque nos amamos y seremos pareja bb, y como dijiste no novios pero no disponibles jajaja, amor te amor tanto, eres mi vida ensherio, gracias a dios por todo y porque te conoci a ti, TE AMOOOOO."

let i = 0
let speed = 150
let h1 = document.getElementById("texto")

setInterval(() => {
    if(i < texto.length){
        h1.textContent += texto.charAt(i)
        i++
    }
}, speed)