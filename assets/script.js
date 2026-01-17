// vérification du chargement 
console.log("chargement js OK")

// récupération des éléments flèches
const leftArrow = document.querySelector(".arrow_left")
console.log(leftArrow)
const rightArrow = document.querySelector(".arrow_right")
console.log(rightArrow)

//récupération du container des dots (attention : doit être dans le html)
const dotsContainer = document.querySelector(".dots")



// compter les éléments du slider avec l'indice (dots et images) (ajouter dans l'écouteur)
let indice = 0
console.log ("indice visualisé:", indice)


// récupération des éléments image + texte
const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]


// création des dots 
slides.forEach((slide, index) => {
	const dot = document.createElement("div")
	dot.classList.add("dot")
// condition pour relier l'ajout de la class dot_selected avec l'indice 
	if (index===0) {
		dot.classList.add("dot_selected")

	}
	dotsContainer.appendChild(dot)
})

//récupération des dots après création 
const dots = document.querySelectorAll(".dot")

// déclarer l'image +texte sur le slider 
const bannerImage = document.querySelector(".banner-img")
const bannerText = document.querySelector("#banner p")

// événement au clic sur les flèches (déclarer en fin de fichier js quand tous les éléments sont récupérés)
leftArrow.addEventListener('click', () => {
	indice--;
	// ajout de la condition if 
	if (indice < 0) {
		indice = slides.length - 1;
	}
	updateSlide()
    console.log("leftArrow click");
});

rightArrow.addEventListener('click', () => {
	indice++;
	if (indice>=slides.length) indice = 0;
	updateSlide()
    console.log("rightArrow click");
});

//mise à jour du slider - texte, image et dots correspondant à l'indice 
function updateSlide () {
	bannerText.innerHTML = slides[indice].tagLine
	bannerImage.src = "/assets/images/slideshow/"+ slides[indice].image
	dots.forEach(dot => dot.classList.remove("dot_selected"))
	dots[indice].classList.add("dot_selected")
}