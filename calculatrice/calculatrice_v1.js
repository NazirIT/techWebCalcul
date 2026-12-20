const buttons = document.querySelectorAll("table td button");

const nombres = [3,4,5,7,8,9,11,12,13,15];
let saisies = document.querySelectorAll("table input");
let affichage = saisies[0];
let affichage1 = saisies[1];

// evenements des nbres
for (let index = 0; index < nombres.length; index++) {
    buttons[nombres[index]].addEventListener('click',(e)=>{
        if(affichage.value=='0'){
            affichage.value = e.target.textContent;
        }else{
            affichage.value += e.target.textContent;
        }
    });
    
}

// evenement cancel et del
buttons[0].addEventListener('click',(e)=>{
    affichage.value = '';
});
// buttons[1].addEventListener('click',(e)=>{
//     affichage.value = affichage.value.slice(0,-1);
// });

buttons[1].addEventListener('click',(e)=>{
    let chaineVoulue = '';
    for (let index = 0; index < affichage.value.length-1; index++) {
            chaineVoulue += affichage.value[index];
    }       
    affichage.value = chaineVoulue;
});

// evenements points
buttons[16].addEventListener('click',(e)=>{
    let pointDejaPresent;
    for (let index = 0; index <= affichage.value.length-1; index++) {
        if(affichage.value[index]=='.') {
            pointDejaPresent = true;
            break;
        }
    }
    if(!pointDejaPresent){
        affichage.value+='.';
    }
});

// evenements operateurs
let operateurs = [2,6,10,14];
let firstNumber = '';
let operateurChoisi = '';
for (let index = 0; index < operateurs.length; index++) {
    buttons[operateurs[index]].addEventListener('click',(e)=>{
        firstNumber = affichage.value;
        operateurChoisi = e.target.textContent;
        affichage.value += operateurChoisi;
    });
}

// evenements egal

buttons[17].addEventListener('click',(e)=>{
    const nbr1 = parseFloat(firstNumber);

    const indexOperateur = affichage.value.lastIndexOf(operateurChoisi);
    const nbr2 = parseFloat(affichage.value.slice(indexOperateur + 1));
    let result;

    switch(operateurChoisi){
        case '+':
            result = nbr1+nbr2;
            break;
        case '-':
            result = nbr1-nbr2;
            break;
        case '*':
            result = nbr1*nbr2;
            break;
        case '/':
            result = (nbr2 === 0) ? "Erreur" : nbr1/nbr2; break;
            break;
        default:
            result = nbr2; // aucun opérateur choisi, on ne fait rien de spécial
    }

    affichage1.value = "donne : "+result;
    firstNumber = (result === "Erreur") ? "" : result; // permet d'enchaîner un nouveau calcul avec le résultat
    operateurChoisi = '';
});