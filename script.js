function startRecovery() {
    document.querySelector('.lvl1').classList.remove('active');
    document.querySelector('.lvl2').classList.add('active');
    
    executeRecoveryProtocol();
}

function executeRecoveryProtocol() {
    let currentLog = 1;
    const totalLogs = 6;
    let progress = 0;
    
    const progressInterval = setInterval(() => {
        progress += 1.5;
        if (progress > 100) progress = 100;
        
        document.getElementById('recoveryProgress').style.width = `${progress}%`;
        document.getElementById('recoveryText').textContent = `${Math.round(progress)}%`;
        
        updateSystemStatus(progress);
    }, 50);
    
    const logInterval = setInterval(() => {
        const currentLogElement = document.getElementById(`log${currentLog}`);
        if (currentLogElement) {
            currentLogElement.classList.remove('active');
        }
        
        currentLog++;
        
        if (currentLog <= totalLogs) {
            const nextLogElement = document.getElementById(`log${currentLog}`);
            if (nextLogElement) {
                nextLogElement.classList.add('active');
            }
        } else {
            clearInterval(logInterval);
            clearInterval(progressInterval);
            
            setTimeout(() => {
                document.querySelector('.lvl2').classList.remove('active');
                document.querySelector('.lvl3').classList.add('active');
                
                initLevel3();
            }, 1500);
        }
    }, 800);
}

const digitCodes = {
    '2': '0010',
    '3': '0011', 
    '4': '0100',
    '5': '0101',
    '6': '0110',
    '7': '0111',
    '8': '1000',
    '9': '1001'
};

const charCodes = {
    '0': '00110000', '1': '00110001',
    'A': '01000001', 'B': '01000010', 'C': '01000011', 'D': '01000100', 'E': '01000101', 
    'F': '01000110','G': '01000111', 'H': '01001000', 'I': '01001001', 'J': '01001010',
    'K': '01001011', 'L': '01001100', 'M': '01001101', 'N': '01001110', 'O': '01001111',
    'P': '01010000', 'Q': '01010001', 'R': '01010010', 'S': '01010011', 'T': '01010100',
    'U': '01010101', 'V': '01010110', 'W': '01010111', 'X': '01011000', 'Y': '01011001',
    'Z': '01011010', 'a': '01100001', 'b': '01100010', 'c': '01100011', 'd': '01100100',
    'e': '01100101', 'f': '01100110', 'g': '01100111', 'h': '01101000', 'i': '01101001',
    'j': '01101010', 'k': '01101011', 'l': '01101100', 'm': '01101101', 'n': '01101110', 
    'o': '01101111', 'p': '01110000', 'q': '01110001', 'r': '01110010', 's': '01110011',
    't': '01110100', 'u': '01110101', 'v': '01110110', 'w': '01110111', 'x': '01111000',
    'y': '01111001', 'z': '01111010', 'А': '11000000', 'Б': '11000001', 'В': '11000010', 
    'Г': '11000011', 'Д': '11000100', 'Е': '11000101', 'Ё': '11000001', 'Ж': '11000110',
    'З': '11000111', 'И': '11001000', 'Й': '11001001', 'К': '11001010', 'Л': '11001011',
    'М': '11001100', 'Н': '11001101', 'О': '11001110', 'П': '11001111', 'Р': '11010000',
    'С': '11010001', 'Т': '11010010', 'У': '11010011', 'Ф': '11010100', 'Х': '11010101', 
    'Ц': '11010110', 'Ч': '11010111', 'Ш': '11011000', 'Щ': '11011001', 'Ъ': '11011010', 
    'Ы': '11011011', 'Ь': '11011100', 'Э': '11011101', 'Ю': '11011110', 'Я': '11011111',
    'а': '11100000', 'б': '11100001', 'в': '11100010', 'г': '11100011', 'д': '11100100', 
    'е': '11100101', 'ё': '11100001', 'ж': '11100110', 'з': '11100111', 'и': '11101000', 
    'й': '11101001', 'к': '11101010', 'л': '11101011', 'м': '11101100', 'н': '11101101', 
    'о': '11101110', 'п': '11101111', 'р': '11110000','с': '11110001', 'т': '11110010', 
    'у': '11110011', 'ф': '11110100', 'х': '11110101', 'ц': '11110110', 'ч': '11110111', 
    'ш': '11111000', 'щ': '11111001', 'ъ': '11111010', 'ы': '11111011', 'ь': '11111100', 
    'э': '11111101', 'ю': '11111110', 'я': '11111111'
};

let currentCells = 0;
let enteredSequences = [];
let maxSequences = 0;

function initDigitInputs() {
    document.querySelectorAll('.binary-input').forEach(input => {
        input.addEventListener('input', function(e) {
            this.value = this.value.replace(/[^01]/g, '');
            
            if (this.value.length === 4) {
                checkDigitCode(this);
            }
        });
        
        input.addEventListener('blur', function() {
            if (this.value.length === 4) {
                checkDigitCode(this);
            }
        });
    });
}

function checkDigitCode(input) {
    const digit = input.closest('.digit-cell').dataset.digit;
    const feedback = input.nextElementSibling;
    
    if (input.value === digitCodes[digit]) {
        input.closest('.digit-cell').classList.add('correct');
        input.closest('.digit-cell').classList.remove('incorrect');
        feedback.textContent = '✓ Верно';
        feedback.className = 'feedback correct';
    } else {
        input.closest('.digit-cell').classList.add('incorrect');
        input.closest('.digit-cell').classList.remove('correct');
        feedback.textContent = '✗ Неверно';
        feedback.className = 'feedback incorrect';
    }
}

function initSignalSwitch() {
    const switchTrack = document.querySelector('.switch-track');
    const switchKnob = document.getElementById('switchKnob');
    const switchState = document.getElementById('switchState');
    const signalValue = document.getElementById('signalValue');
    
    let isOn = false;
    
    switchTrack.addEventListener('click', function() {
        isOn = !isOn;
        
        if (isOn) {
            this.classList.add('active');
            switchState.textContent = '1';
            signalValue.textContent = '1';
        } else {
            this.classList.remove('active');
            switchState.textContent = '0';
            signalValue.textContent = '0';
        }
    });
}

function recognizeChar() {
    const input = document.getElementById('charInput');
    const resultDiv = document.getElementById('recognitionResult');
    const char = input.value.toUpperCase();
    
    if (!char) {
        return;
    }
    
    if (charCodes[char]) {
        resultDiv.innerHTML = `
            <div class="result-message result-success">
                <strong>Символ "${char}" распознан.</strong><br>
                Его код: ${charCodes[char]}
            </div>
        `;
    } else if (char >= '2' && char <= '9') {
        resultDiv.innerHTML = `
            <div class="result-message result-error">
                <strong>ОШИБКА СИСТЕМЫ, СИМВОЛ НЕ РАСПОЗНАН</strong><br>
                Для цифр 2-9 используйте таблицу кодировки выше
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div class="result-message result-error">
                <strong>ОШИБКА СИСТЕМЫ, СИМВОЛ НЕ РАСПОЗНАН</strong><br>
                Система поддерживает только цифры 0-9 и буквы A-Z, a-z, А-Я, а-я
            </div>
        `;
    }
    
    input.value = '';
}

function initMemorySystem() {
    const select = document.getElementById('memorySelect');
    const cells = parseInt(select.value);
    
    if (!cells) {
        return;
    }
    
    currentCells = cells;
    maxSequences = Math.pow(2, cells);
    enteredSequences = [];
    
    const interfaceDiv = document.getElementById('memoryInterface');
    const outputDiv = document.getElementById('memoryOutput');
    
    let cellsHTML = '<div class="cells-container">';
    for (let i = 0; i < cells; i++) {
        cellsHTML += `
            <div class="memory-cell">
                <input type="text" class="cell-input" maxlength="1" data-index="${i}">
            </div>
        `;
    }
    cellsHTML += '</div>';
    cellsHTML += `<button class="sys-button" onclick="addSequence()">ДОБАВИТЬ ПОСЛЕДОВАТЕЛЬНОСТЬ</button>`;
    
    interfaceDiv.innerHTML = cellsHTML;
    outputDiv.innerHTML = '';
    
    document.querySelectorAll('.cell-input').forEach(input => {
        input.addEventListener('input', function(e) {
            this.value = this.value.replace(/[^01]/g, '');
        });
    });
}

function addSequence() {
    const inputs = document.querySelectorAll('.cell-input');
    let sequence = '';
    let isValid = true;
    
    inputs.forEach(input => {
        if (input.value === '') {
            isValid = false;
        } else {
            sequence += input.value;
        }
    });
    
    if (!isValid) {
        alert('Заполните все ячейки значениями 0 или 1');
        return;
    }
    
    if (enteredSequences.includes(sequence)) {
        alert('Эта последовательность уже была введена');
        return;
    }
    
    enteredSequences.push(sequence);
    const outputDiv = document.getElementById('memoryOutput');
    
    outputDiv.innerHTML += `
        <div class="sequence-output">Запись сделана, вы ввели: ${sequence}</div>
    `;
    
    inputs.forEach(input => {
        input.value = '';
    });
    
    if (enteredSequences.length >= maxSequences) {
        outputDiv.innerHTML += `
            <div class="limit-message">Достигнут предел. Вы не можете добавить больше записей в ${currentCells} ячейки.</div>
        `;
        document.querySelector('#memoryInterface button').disabled = true;
    }
}

function checkMemo() {
    const answers = {
        '2': '4',
        '3': '8', 
        '4': '16',
        '5': '32'
    };
    
    let allCorrect = true;
    
    for (let i = 2; i <= 5; i++) {
        const input = document.getElementById(`memo${i}`);
        const userAnswer = input.value.trim();
        
        if (userAnswer === answers[i.toString()]) {
            input.classList.add('correct');
            input.classList.remove('incorrect');
        } else {
            input.classList.add('incorrect');
            input.classList.remove('correct');
            allCorrect = false;
        }
    }
    
    if (allCorrect) {
        alert('✓ Все расчеты верны! Формула N = 2^i работает корректно.');
    } else {
        alert('✗ Некоторые расчеты неверны. Проверьте формулу N = 2^i');
    }
}

function initLevel3() {
    initDigitInputs();
    initSignalSwitch();
    
    document.getElementById('charInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            recognizeChar();
        }
    });
    
    document.getElementById('memorySelect').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            initMemorySystem();
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.lvl3.active')) {
        initLevel3();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.lvl1').classList.add('active');
    updateClock();
});