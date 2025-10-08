let display = document.getElementById('display');

function appendValue(val) {
    display.value += val;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        // Evaluate the expression safely
        display.value = eval(display.value.replace(/[^-()\d/*+.]/g, ''));
    } catch (e) {
        display.value = 'Error';
    }
}