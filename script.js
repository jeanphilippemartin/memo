// ----- PAGE 1 -----
const validerCategorie=document.getElementById("validerCategorie");
validerCategorie?.addEventListener("click",()=>{
    const cat=document.getElementById("categorie").value;
    if(!cat){alert("Choisis une catégorie"); return;}
    localStorage.setItem("categorie",cat);
    location.href="fiches.html";
});

// ----- PAGE 2 -----
const titrePage=document.getElementById("titrePage");
const liste=document.getElementById("listeFiches");
const recherche=document.getElementById("recherche");
const nbFiches=document.getElementById("nbFiches");
const lectureContainer=document.getElementById("lectureContainer");
const lectureMemo=document.getElementById("lectureMemo");
const lectureImage=document.getElementById("lectureImage");

let fiches=[], indexEdit=null;

function key(){return "fiches-"+localStorage.getItem("categorie");}

function charger(){
    if(!titrePage) return;
    titrePage.textContent="Catégorie : "+localStorage.getItem("categorie");
    fiches=JSON.parse(localStorage.getItem(key()))||[];
    afficher();
}

function afficher(){
    liste.innerHTML="";
    const filtre=recherche?.value.toLowerCase()||"";
    fiches.sort((a,b)=>a.titre.localeCompare(b.titre)).forEach((f,i)=>{
        if(f.titre.toLowerCase().includes(filtre)||f.contenu.toLowerCase().includes(filtre)){
            const div=document.createElement("div");
            div.className="card";
            div.innerHTML=`
                <strong style="color:${f.couleur};">${f.titre}</strong>
                <p style="color:${f.couleur};">${f.contenu.substring(0,100)}${f.contenu.length>100?"...":""}</p>
                ${f.image?`<img src="${f.image}" style="max-width:100%;border-radius:10px;margin-top:5px;">`:''}
                <button class="lire" onclick="lire(${i})">Lire</button>
                <button class="modifier" onclick="edit(${i})">Modifier</button>
                <button class="supprimer" onclick="supprimer(${i})">Supprimer</button>
            `;
            liste.appendChild(div);
        }
    });
    nbFiches.textContent="Nombre de fiches : "+fiches.length;
}

function sauvegarder(){localStorage.setItem(key(),JSON.stringify(fiches));}

// Ajouter ou modifier une fiche
document.getElementById("ajouterFiche")?.addEventListener("click",()=>{
    const titre=document.getElementById("titreFiche").value.trim();
    const contenu=document.getElementById("contenuFiche").value.trim();
    const couleur=document.getElementById("couleurTexte").value;
    const imageInput=document.getElementById("imageFiche");
    if(!titre || !contenu){alert("Champs manquants"); return;}
    
    const reader = new FileReader();
    reader.onload=function(e){
        const imgData=e.target.result;
        if(indexEdit!==null){fiches[indexEdit]={titre,contenu,couleur,image:imgData}; indexEdit=null;}
        else{fiches.push({titre,contenu,couleur,image:imgData});}
        document.getElementById("titreFiche").value="";
        document.getElementById("contenuFiche").value="";
        document.getElementById("imageFiche").value="";
        sauvegarder(); afficher();
    }
    
    if(imageInput.files[0]) reader.readAsDataURL(imageInput.files[0]);
    else{
        if(indexEdit!==null){fiches[indexEdit]={titre,contenu,couleur,image:null}; indexEdit=null;}
        else{fiches.push({titre,contenu,couleur,image:null});}
        document.getElementById("titreFiche").value="";
        document.getElementById("contenuFiche").value="";
        sauvegarder(); afficher();
    }
});

// Modifier une fiche
function edit(i){
    document.getElementById("titreFiche").value=fiches[i].titre;
    document.getElementById("contenuFiche").value=fiches[i].contenu;
    document.getElementById("couleurTexte").value=fiches[i].couleur || "#000000";
    indexEdit=i;
}

// Supprimer une fiche avec confirmation
function supprimer(i){
    const confDiv=document.createElement("div");
    confDiv.style.background="rgba(0,0,0,0.5)";
    confDiv.style.position="fixed"; confDiv.style.top="0"; confDiv.style.left="0";
    confDiv.style.width="100%"; confDiv.style.height="100%";
    confDiv.style.display="flex"; confDiv.style.justifyContent="center"; confDiv.style.alignItems="center";
    confDiv.style.zIndex="1000";

    const box=document.createElement("div");
    box.style.background="#fff"; box.style.padding="20px"; box.style.borderRadius="10px"; box.style.textAlign="center"; box.style.width="300px";
    box.innerHTML=`<p>Voulez-vous vraiment supprimer ce mémo ?</p>
        <button id="validerSup">Valider</button>
        <button id="annulerSup">Annuler</button>`;
    confDiv.appendChild(box);
    document.body.appendChild(confDiv);

    document.getElementById("validerSup").onclick=()=>{
        fiches.splice(i,1); sauvegarder(); afficher(); document.body.removeChild(confDiv);
    }
    document.getElementById("annulerSup").onclick=()=>{
        document.body.removeChild(confDiv);
    }
}

// Lire un mémo
function lire(i){
    lectureContainer.style.display="block";
    liste.style.display="none";
    document.getElementById("titreFiche").style.display="none";
    document.getElementById("contenuFiche").style.display="none";
    document.getElementById("imageFiche").style.display="none";
    document.getElementById("couleurTexte").style.display="none";
    document.getElementById("ajouterFiche").style.display="none";
    document.getElementById("recherche").style.display="none";

    lectureMemo.value=fiches[i].titre+"\n\n"+fiches[i].contenu;
    lectureMemo.style.color=fiches[i].couleur || "#000000";
    lectureImage.src=fiches[i].image || "";
}

// Retour à la liste
document.getElementById("retourLecture")?.addEventListener("click",()=>{
    lectureContainer.style.display="none";
    liste.style.display="block";
    document.getElementById("titreFiche").style.display="block";
    document.getElementById("contenuFiche").style.display="block";
    document.getElementById("imageFiche").style.display="block";
    document.getElementById("couleurTexte").style.display="block";
    document.getElementById("ajouterFiche").style.display="block";
    document.getElementById("recherche").style.display="block";
})

recherche?.addEventListener("input",afficher);

function retourCategorie(){location.href="index.html";}
charger();
