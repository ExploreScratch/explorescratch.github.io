import request from './functions/request.js';

const trivia = await request('./data/trivia.json');
const container = document.getElementById('interactive');

// evil ahh
const date = new Date();
const last = Date.UTC(date.getFullYear(), 0, 0);
const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDay());
const day = 1000 * 60 * 60 * 24;
const elapsed = (current - last) / day;

const daily = trivia[elapsed % trivia.length];

let options = '';

for (let index = 0; index < daily.options.length; index++) {
    options += `<button data-index="${index}" class="option text-xl flex-row flex-center font-medium">${daily.options[index]}</button>`;
}

// ig we're just doing hard-coded 4 options because i'm too tired for this
container.innerHTML = `
    <p class="label">Daily Trivia</p>
    <p class="text-3xl font-semibold m-none my-md">${daily.question}</p>
    <div class="grid">
        ${options}
    </div>
`

container.addEventListener('click', (event) => {
    const button = event.target.closest('button');

    if (button) {
        const buttons = document.getElementsByClassName('option');

        for (const button of buttons) {
            if (button.getAttribute('data-index') == daily.answer) {
                button.style.color = '#aaffc1';
                button.style.backgroundColor = '#186721';
            } else {
                button.style.color = '#ffaaaa';
                button.style.backgroundColor = '#671818';
            }
        }
    }
});



