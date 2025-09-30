function enlargeImage() {
  const img = document.getElementById("homeImage");
  img.classList.add("enlarged");
}

function removeOldText() {
  const title = document.getElementById("title");
  const click = document.getElementById("click");
  if (title) title.remove();
  if (click) click.remove();
}

function showVeracruz() {
  const Veracruz = document.getElementById("Veracruz");
  Veracruz.innerHTML = `
    <h1 id="sectionTitle"> Welcome to Veracruz</h1>
    <h2 id="destination"> Next Destination: Jalisco! </h2>
    <p id="wordButton" onclick="switchContent()"> Board Plane </p>
    <iframe id="danceVideo" width="560" height="315" 
            src="https://www.youtube.com/embed/h2lfF9y1Yn8?si=k0r7ZCATUZNj1XXX" 
            title="La Bamba" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
    </iframe>
  `;
}


function handleImageClick() {
  enlargeImage();
  removeOldText();
  showVeracruz();
}

let switchCount = 0; 

function switchContent() {
  const title = document.getElementById("sectionTitle");
  const text = document.getElementById("destination");
  const video = document.getElementById("danceVideo");
  const button = document.getElementById("wordButton");

  if (switchCount === 0) {
    title.innerText = "Welcome to Jalisco";
    text.innerText = "Final Destination: Baja California";
    video.src = "https://www.youtube.com/embed/WOWSMG2-zKs?si=423RYqr9dFBerMHN"; 
    switchCount += 1;
  } 
  else if (switchCount === 1) {
    title.innerText = "Welcome to Baja California";
    text.innerText = "";
    video.src = "https://www.youtube.com/embed/8wfQCCXt3o4?si=8-yOysabPWOcKhqv"; 
    switchCount += 1;
  } 
  else if (switchCount === 2) {
    title.innerText = "Thank You for Watching!";
    text.innerText = ""; 
    video.remove(); 
    button.remove(); 
    }
}