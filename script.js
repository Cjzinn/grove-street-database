const cheatList = [
    { code: "HESOYAM", description: "Vida, Colete e $250.000", tags: "dinheiro vida saude" },
    { code: "AEZAKMI", description: "Nunca ser procurado pela polícia", tags: "policia estrelas nivel" },
    { code: "BAGUVIX", description: "Vida Infinita (Imortal)", tags: "saude deus invencivel" },
    { code: "ROCKETMAN", description: "Mochila a Jato (Jetpack)", tags: "voar aviao transporte" },
    { code: "FULLCLIP", description: "Munição Infinita", tags: "armas tiro bala" },
    { code: "LXGIWYL", description: "Kit de Armas 1 (Amador)", tags: "armas pack" },
    { code: "PROFESSIONALSKIT", description: "Kit de Armas 2 (Profissional)", tags: "armas pack" },
    { code: "UZUMYMW", description: "Kit de Armas 3 (Louco)", tags: "armas pack" },
    { code: "KVGYZQK", description: "CJ fica magrelo", tags: "corpo peso" },
    { code: "BUFFMEUP", description: "CJ fica musculoso no máximo", tags: "corpo musculo forca" },
    { code: "JUMPJET", description: "Caça Hydra (Avião de Guerra)", tags: "veiculo aviao voar" },
    { code: "OHDUDE", description: "Helicóptero Hunter", tags: "veiculo voar" },
    { code: "KANGAROO", description: "Super Pulo", tags: "pular alto" },
    { code: "CPKTNWT", description: "Explodir todos os carros", tags: "veiculo destruir boom" }
];

const searchInput = document.getElementById('search-input');
const container = document.getElementById('cheats-container');
const toast = document.getElementById('toast');

function displayCheats(list) {
    container.innerHTML = ''; 

    if (list.length === 0) {
        container.innerHTML = '<p class="no-results">Nenhum código encontrado, homie.</p>';
        return;
    }

    list.forEach(cheat => {
        const card = `
            <div class="cheat-card">
                <div class="cheat-info">
                    <h3>${cheat.description}</h3>
                    <p>Tags: ${cheat.tags}</p>
                </div>
                <div class="cheat-code" title="Clique para copiar">${cheat.code}</div>
            </div>
        `;
        container.innerHTML += card;
    });
}

container.addEventListener('click', (e) => {
    if (e.target.classList.contains('cheat-code')) {
        const codeToCopy = e.target.innerText;
        
        navigator.clipboard.writeText(codeToCopy).then(() => {
            showToast(); 
        }).catch(err => {
            console.error('Erro ao copiar: ', err);
        });
    }
});

function showToast() {
    toast.className = "show";
    toast.innerText = "CÓDIGO COPIADO! ✅";
    
    setTimeout(function(){ 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredList = cheatList.filter(cheat => {
        return cheat.description.toLowerCase().includes(searchTerm) || 
               cheat.code.toLowerCase().includes(searchTerm) ||
               cheat.tags.includes(searchTerm);
    });
    displayCheats(filteredList);
});

displayCheats(cheatList);