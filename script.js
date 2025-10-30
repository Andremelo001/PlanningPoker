// User Stories data
const stories = [
    {
        id: 1,
        name: "[US01] Criar artes para divulgação nas redes sociais",
        description: "Como membro do setor de design, quero criar artes para o Instagram, para que o público conheça a identidade visual do WTISC.",
        correctValue: 3,
        weight: 2
    },
    {
        id: 2,
        name: "[US02] Captar patrocínios",
        description: "Como membro da equipe de patrocínio, quero elaborar propostas e negociar com empresas e microempreendedores, para que consigamos recursos e apoio para o WTISC.",
        correctValue: 21,
        weight: 2
    },
    {
        id: 3,
        name: "[US03] Definir cardápio do Coffee Break",
        description: "Como responsável pelo coffee break, quero planejar o cardápio de coffee break dos três dias, para que os alimentos possam ser comprados e preparados com antecedência.",
        correctValue: 5,
        weight: 2
    },
    {
        id: 4,
        name: "[US04] Contactar e confirmar palestrantes",
        description: "Como membro da equipe dos palestrantes, quero entrar em contato com os palestrantes e confirmar a disponibilidade, para que o cronograma possa ser fechado.",
        correctValue: 5,
        weight: 0.5
    },
    {
        id: 5,
        name: "[US05] Elaborar o cronograma detalhado dos três dias",
        description: "Como organizador geral, quero criar um cronograma com horários de palestras, oficinas e coffee breaks, para que todos saibam o andamento das atividades.",
        correctValue: 8,
        weight: 2
    },
    {
        id: 6,
        name: "[US06] Preparar o orçamento geral do evento",
        description: "Como membro do setor financeiro, quero levantar custos com infraestrutura, materiais e coffee break, para que possamos definir o orçamento e buscar patrocínios adequados.",
        correctValue: 13,
        weight: 2
    },
    {
        id: 7,
        name: "[US07] Gerenciar toda a execução durante os três dias de evento",
        description: "Como coordenador geral do WTISC, quero acompanhar e resolver imprevistos durante a realização, para que o evento ocorra dentro do planejado.",
        correctValue: 21,
        weight: 0.5
    },
    {
        id: 8,
        name: "[US08] Organizar o processo de inscrição, controle presença e emissão de certificados",
        description: "Como membro da equipe do credenciamento, quero gerenciar as inscrições, controle de presença e geração de certificados, para que o processo seja automatizado e confiável.",
        correctValue: 13,
        weight: 2
    },
    {
        id: 9,
        name: "[US09] Organizar itens da lojinha",
        description: "Como membro da equipe de vendas, quero organizar os bottons e adesivos no stand por tipo e quantidade, para que a venda na lojinha seja mais prática.",
        correctValue: 1,
        weight: 0.5
    },
    {
        id: 10,
        name: "[US10] Montar e decorar o cenário do evento",
        description: "Como membro da equipe de cenário, quero projetar e montar o cenário principal com o tema do evento, para que o espaço fique atrativo e adequado às atividades.",
        correctValue: 8,
        weight: 2
    },
    {
        id: 11,
        name: "[US11] Criar formulário de inscrição para participantes nas oficinas",
        description: "Como organizador, quero disponibilizar um formulário online para inscrições nas oficinas, para que os interessados possam se inscrever facilmente.",
        correctValue: 1,
        weight: 0.5
    }
];

const teams = [
    { id: 1, name: "Equipe 1" },
    { id: 2, name: "Equipe 2" },
    { id: 3, name: "Equipe 3" },
    { id: 4, name: "Equipe 4" },
    { id: 5, name: "Equipe 5" },
    { id: 6, name: "Equipe 6" },
    { id: 7, name: "Equipe 7" }
];

const values = [1, 3, 5, 8, 13, 21];

let currentStoryIndex = 0;
let teamChoices = {};

// Initialize team choices
function initializeTeamChoices() {
    teamChoices = {};
    stories.forEach(story => {
        teamChoices[story.id] = {};
        teams.forEach(team => {
            teamChoices[story.id][team.id] = null;
        });
    });
    localStorage.setItem('planningPokerData', JSON.stringify(teamChoices));
}

// Load data from localStorage
function loadData() {
    const savedData = localStorage.getItem('planningPokerData');
    if (savedData) {
        teamChoices = JSON.parse(savedData);
    } else {
        initializeTeamChoices();
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('planningPokerData', JSON.stringify(teamChoices));
}

// Create team icon SVG
function createTeamIcon() {
    return `
        <svg class="team-icon" viewBox="0 0 24 24" fill="#FFFFFF">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
        </svg>
    `;
}

// Render current story
function renderStory() {
    const story = stories[currentStoryIndex];
    document.getElementById('storyName').textContent = story.name;
    document.getElementById('storyDescription').textContent = story.description;
    document.getElementById('storyNumber').textContent = story.id;
    
    // Update page selector
    const pageSelector = document.getElementById('pageSelector');
    if (pageSelector) {
        pageSelector.value = currentStoryIndex.toString();
    }
    
    // Update button visibility
    const resetBtn = document.getElementById('resetBtn');
    const backBtn = document.getElementById('backBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    resetBtn.style.display = currentStoryIndex === 0 ? 'block' : 'none';
    backBtn.style.display = currentStoryIndex > 0 ? 'block' : 'none';
    
    if (currentStoryIndex === stories.length - 1) {
        nextBtn.textContent = 'Resultado';
    } else {
        nextBtn.textContent = 'Próximo';
    }
}

// Render teams
function renderTeams() {
    const container = document.getElementById('teamsContainer');
    container.innerHTML = '';
    
    const story = stories[currentStoryIndex];
    
    teams.forEach(team => {
        const teamCard = document.createElement('div');
        teamCard.className = 'team-card';
        
        const avatar = document.createElement('div');
        avatar.className = 'team-avatar';
        avatar.innerHTML = createTeamIcon();
        
        const teamName = document.createElement('div');
        teamName.className = 'team-name';
        teamName.textContent = team.name;
        
        const valuesContainer = document.createElement('div');
        valuesContainer.className = 'values-container';
        
        values.forEach(value => {
            const valueBtn = document.createElement('button');
            valueBtn.className = 'value-btn';
            valueBtn.textContent = value;
            
            // Check if this value is selected
            if (teamChoices[story.id] && teamChoices[story.id][team.id] === value) {
                valueBtn.classList.add('selected');
            }
            
            valueBtn.addEventListener('click', () => {
                // Remove selected class from all buttons in this team
                valuesContainer.querySelectorAll('.value-btn').forEach(btn => {
                    btn.classList.remove('selected');
                });
                
                // Add selected class to clicked button
                valueBtn.classList.add('selected');
                
                // Save choice
                teamChoices[story.id][team.id] = value;
                saveData();
            });
            
            valuesContainer.appendChild(valueBtn);
        });
        
        teamCard.appendChild(avatar);
        teamCard.appendChild(teamName);
        teamCard.appendChild(valuesContainer);
        container.appendChild(teamCard);
    });
}

// Calculate results
function calculateResults() {
    const results = teams.map(team => {
        let points = 0;
        let weightedPoints = 0;
        
        stories.forEach(story => {
            const choice = teamChoices[story.id][team.id];
            if (choice === story.correctValue) {
                points += 1;
                weightedPoints += story.weight;
            }
        });
        
        return {
            team: team,
            points: points,
            weightedPoints: weightedPoints
        };
    });
    
    // Sort by points, then by weighted points for tiebreaker
    results.sort((a, b) => {
        if (b.points !== a.points) {
            return b.points - a.points;
        }
        return b.weightedPoints - a.weightedPoints;
    });
    
    return results;
}

// Render results page
function renderResults() {
    const container = document.getElementById('teamsContainer');
    const storyCard = document.querySelector('.story-card');
    const resetBtn = document.getElementById('resetBtn');
    const homeBtn = document.getElementById('homeBtn');
    const pageSelector = document.getElementById('pageSelector');
    const backBtn = document.getElementById('backBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Hide story card, reset button and page selector, show home button
    storyCard.style.display = 'none';
    resetBtn.style.display = 'none';
    if (homeBtn) homeBtn.style.display = 'block';
    if (pageSelector) pageSelector.style.display = 'none';
    
    // Create results container
    container.innerHTML = '';
    const resultsDiv = document.createElement('div');
    resultsDiv.className = 'results-container';
    
    const title = document.createElement('h2');
    title.className = 'results-title';
    title.textContent = 'Resultado';
    resultsDiv.appendChild(title);
    
    const rankingList = document.createElement('ul');
    rankingList.className = 'ranking-list';
    
    const results = calculateResults();
    
    results.forEach((result, index) => {
        const item = document.createElement('li');
        item.className = 'ranking-item';
        
        const position = document.createElement('div');
        position.className = 'ranking-position';
        position.textContent = `${index + 1}º`;
        
        const avatar = document.createElement('div');
        avatar.className = 'ranking-avatar';
        avatar.innerHTML = createTeamIcon();
        
        const teamName = document.createElement('div');
        teamName.className = 'ranking-team';
        teamName.textContent = result.team.name;
        
        const points = document.createElement('div');
        points.className = 'ranking-points';
        points.textContent = `${result.points} Pontos`;
        
        item.appendChild(position);
        item.appendChild(avatar);
        item.appendChild(teamName);
        item.appendChild(points);
        rankingList.appendChild(item);
    });
    
    resultsDiv.appendChild(rankingList);
    container.appendChild(resultsDiv);
    
    // Update buttons
    backBtn.style.display = 'block';
    nextBtn.textContent = 'Gerar PDF';
}

// Generate PDF
function generatePDF() {
    window.print();
}

// Event listeners
document.getElementById('resetBtn').addEventListener('click', () => {
    showResetModal();
});

document.getElementById('modalOk').addEventListener('click', () => {
    hideResetModal();
    initializeTeamChoices();
    renderTeams();
});

document.getElementById('modalCancel').addEventListener('click', () => {
    hideResetModal();
});

// Close modal when clicking on backdrop
document.querySelector('.modal-backdrop').addEventListener('click', () => {
    hideResetModal();
});

function showResetModal() {
    document.getElementById('resetModal').classList.add('show');
}

function hideResetModal() {
    document.getElementById('resetModal').classList.remove('show');
}

function showScoreModal() {
    const story = stories[currentStoryIndex];
    const scoreList = document.getElementById('scoreList');
    scoreList.innerHTML = '';
    
    teams.forEach(team => {
        const choice = teamChoices[story.id][team.id];
        const isCorrect = choice === story.correctValue;
        const points = isCorrect ? 1 : 0;
        
        const scoreItem = document.createElement('div');
        scoreItem.className = 'score-item';
        
        const teamInfo = document.createElement('div');
        teamInfo.className = 'score-team-info';
        
        const avatar = document.createElement('div');
        avatar.className = 'ranking-avatar';
        avatar.innerHTML = createTeamIcon();
        
        const teamName = document.createElement('div');
        teamName.className = 'score-team-name';
        teamName.textContent = team.name;
        
        teamInfo.appendChild(avatar);
        teamInfo.appendChild(teamName);
        
        const pointsDiv = document.createElement('div');
        pointsDiv.className = `score-points ${isCorrect ? 'correct' : 'incorrect'}`;
        pointsDiv.textContent = `${points} Ponto${points !== 1 ? 's' : ''}`;
        
        scoreItem.appendChild(teamInfo);
        scoreItem.appendChild(pointsDiv);
        scoreList.appendChild(scoreItem);
    });
    
    document.getElementById('scoreModal').classList.add('show');
}

function hideScoreModal() {
    document.getElementById('scoreModal').classList.remove('show');
}

document.getElementById('scoreModalOk').addEventListener('click', () => {
    hideScoreModal();
    // Go to next story after closing modal
    currentStoryIndex++;
    renderStory();
    renderTeams();
});

// Home button event listener
const homeBtn = document.getElementById('homeBtn');
if (homeBtn) {
    homeBtn.addEventListener('click', () => {
        // Go back to first page
        document.querySelector('.story-card').style.display = 'block';
        document.getElementById('resetBtn').style.display = 'block';
        homeBtn.style.display = 'none';
        const pageSelector = document.getElementById('pageSelector');
        if (pageSelector) pageSelector.style.display = 'block';
        currentStoryIndex = 0;
        renderStory();
        renderTeams();
    });
}

// Page selector event listener
const pageSelector = document.getElementById('pageSelector');
if (pageSelector) {
    pageSelector.addEventListener('change', (e) => {
        const value = e.target.value;
        
        if (value === 'result') {
            // Go to results page
            renderResults();
        } else {
            // Go to specific story page
            const pageIndex = parseInt(value);
            if (pageIndex >= 0 && pageIndex < stories.length) {
                currentStoryIndex = pageIndex;
                renderStory();
                renderTeams();
            }
        }
    });
}

document.getElementById('backBtn').addEventListener('click', () => {
    // Check if we're on results page
    if (document.querySelector('.story-card').style.display === 'none') {
        // Go back to last story
        document.querySelector('.story-card').style.display = 'block';
        const homeBtn = document.getElementById('homeBtn');
        if (homeBtn) homeBtn.style.display = 'none';
        document.getElementById('resetBtn').style.display = 'none';
        const pageSelector = document.getElementById('pageSelector');
        if (pageSelector) pageSelector.style.display = 'block';
        currentStoryIndex = stories.length - 1;
        renderStory();
        renderTeams();
    } else {
        // Go to previous story
        currentStoryIndex--;
        renderStory();
        renderTeams();
    }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    // Check if we're on results page
    if (document.querySelector('.story-card').style.display === 'none') {
        // Generate PDF
        generatePDF();
    } else if (currentStoryIndex === stories.length - 1) {
        // Show results
        renderResults();
    } else {
        // Show score modal before going to next story
        showScoreModal();
    }
});

// Initialize app
loadData();
renderStory();
renderTeams();