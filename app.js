const formulaire = document.getElementById("formInscription");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").addEventListener("input",function(){this.value=this.value.toUpperCase();});
    const prenom = document.getElementById("prenom").addEventListener
    ("input",function(){
        let texte=this.value;this.value=texte.length > 0 
        ? texte[0].toUpperCase()+texte.slice(1).toUpperCase(): "";
    });
    const filiere = document.getElementById("filiere").value;
    const niveau = document.getElementById("niveau").value;

    const message = document.getElementById("message");

    message.textContent =
        "Félicitations " + prenom + " " + nom +
        " ! Votre formulaire a été rempli avec succès. " +
        "Filière : " + filiere +
        " | Niveau : " + niveau;

    formulaire.reset();

});