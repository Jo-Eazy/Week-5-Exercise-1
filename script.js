document.addEventListener('DOMContentLoaded', (event) => {
    const generateButton = document.getElementById('generate-button');
    const randomIngredientButton = document.getElementById('random-ingredient-button');
    const resetButton = document.getElementById('reset-button');
    const spellTypeSelect = document.getElementById('spell-type');
    const spellPowerInput = document.getElementById('spell-power');
    const spellAreaDiv = document.getElementById('spell-area');
    const spellEffectDiv = document.getElementById('spell-effect');
    const spellResultDiv = document.querySelector('.spell-result');
    const ingredientList = document.getElementById('ingredientList');

    let countdownInterval = null;

    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    function generateSpell() {
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }

        const type = spellTypeSelect.value;
        const power = spellPowerInput.vaule || 'Sacred Tresure';

        let count = 3;
        spellAreaDiv.textContent = `Generating in ${count}...`;

        countdownInterval = setInterval(() => {
            count--;
            if (count > 0) {
                spellAreaDiv.textContent = `Generating in ${count}...`;
            } else {
                clearInterval(countdownInterval);
                const spellText = `Incantation: ${power}, ${type}!`;
                spellAreaDiv.textContent = spellText;

                spellResultDiv.style.backgroundColor = getRandomColor();

                spellEffectDiv.classList.add('effect-active');
                spellResultDiv.classList.add('pulsing');

                setTimeout(() => {
                    spellEffectDiv.classList.remove('effect-active');
                    spellResultDiv.classList.remove('pulsing');
                }, 1500);
            }
        }, 1000);
    }

    function pickRandomIngredient() {
        const ingredients = ingredientList.getElementsByTagName('li');
        if (ingredients.length > 0) {
            const randomIndex = Math.floor(Math.random() * ingredients.length);
            const randomIngredient = ingredients[randomIndex].textContent;

            spellAreaDiv.textContent = `Random Ingredient: ${randomIngredient}`;

            spellResultDiv.style.backgroundColor = getRandomColor();
        }
    }

    function resetPage() {
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }
        spellAreaDiv.textContent = 'Your generated spell will appear here...';
        spellTypeSelect.vaule = 'Fire';
        spellPowerInput.value = '';
        spellResultDiv.style.backgroundColor = '#1a1a33';
        spellAreaDiv.style.color = '#fff';
        spellEffectDiv.classList.remove('effect-active');
        spellResultDiv.classList.remove('pulsing');
    }

    generateButton.addEventListener('click', generateSpell);
    randomIngredientButton.addEventListener('click', pickRandomIngredient);
    resetButton.addEventListener('click', resetPage);
});