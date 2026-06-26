const sceneSection = document.getElementById('sceneSection');
const changeSceneButton = document.getElementById('changeSceneButton');

const scenes = [
  {
    title: 'Casa da Esquilo com Sol',
    description: 'Sandy recebe Bob Esponja e Patrick para um dia divertido no domo.',
    bg: '#a4e8ff',
    dome: '#d8f7e5',
  },
  {
    title: 'Festa Subaquática',
    description: 'A turma faz uma festa com bolhas coloridas e muita alegria.',
    bg: '#f9eefc',
    dome: '#ffe8a8',
  },
  {
    title: 'Noite no Treedome',
    description: 'O domo fica iluminado e todos contam histórias sob as estrelas.',
    bg: '#1b3f7c',
    dome: '#5fa6ff',
  },
];

let currentSceneIndex = 0;

function updateScene() {
  const scene = scenes[currentSceneIndex];
  sceneSection.querySelector('h2').textContent = `Cena: ${scene.title}`;
  sceneSection.querySelector('p')?.remove();
  const newParagraph = document.createElement('p');
  newParagraph.textContent = scene.description;
  newParagraph.style.marginTop = '10px';
  newParagraph.style.color = '#3b4a6f';
  sceneSection.appendChild(newParagraph);
  sceneSection.querySelector('.scene-box').style.background = `radial-gradient(circle at top, ${scene.bg}, ${scene.dome} 45%, ${scene.dome} 100%)`;
}

changeSceneButton.addEventListener('click', () => {
  currentSceneIndex = (currentSceneIndex + 1) % scenes.length;
  updateScene();
});

updateScene();
