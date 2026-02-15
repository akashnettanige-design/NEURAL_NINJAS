// Voice Assistant Variables
let recognition;
let isListening = false;

// Initialize Speech Recognition
function initSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : (currentLanguage === 'kn' ? 'kn-IN' : 'en-US');

        recognition.onstart = function () {
            isListening = true;
            document.querySelector('.mic-button').classList.add('listening');
            showFeedback("Listening...", true);
        };

        recognition.onend = function () {
            isListening = false;
            document.querySelector('.mic-button').classList.remove('listening');
            showFeedback("", false);
        };

        recognition.onresult = function (event) {
            const transcript = event.results[0][0].transcript.toLowerCase();
            showFeedback(`Heard: "${transcript}"`, true);
            handleVoiceCommand(transcript);
        };

        recognition.onerror = function (event) {
            console.error("Speech recognition error", event.error);
            showFeedback("Error: " + event.error, true);
        };
    } else {
        alert("Voice assistant is not supported in this browser. Try Chrome.");
    }
}

// Toggle Voice Assistant
function toggleVoiceAssistant() {
    if (!recognition) {
        initSpeechRecognition();
    }

    if (isListening) {
        recognition.stop();
    } else {
        // Update language based on current selection
        recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : (currentLanguage === 'kn' ? 'kn-IN' : 'en-US');
        recognition.start();
    }
}

// Show Voice Feedback Toast
function showFeedback(text, show) {
    const feedback = document.getElementById('voiceFeedback');
    feedback.textContent = text;
    if (show) {
        feedback.classList.add('show');
        if (!isListening) {
            setTimeout(() => feedback.classList.remove('show'), 3000);
        }
    } else {
        feedback.classList.remove('show');
    }
}

// Handle Voice Commands
function handleVoiceCommand(command) {
    console.log("Command received:", command);

    // Navigation Commands
    if (command.includes('home') || command.includes('main')) {
        document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
    } else if (command.includes('planner') || command.includes('plan')) {
        document.getElementById('planner').scrollIntoView({ behavior: 'smooth' });
    } else if (command.includes('about')) {
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    }

    // Form Filling Commands
    // Soil Type
    if (command.includes('clay') || command.includes('black') || command.includes('red') || command.includes('sandy')) {
        const soilSelect = document.getElementById('soilType');
        if (command.includes('clay')) soilSelect.value = 'clay';
        if (command.includes('black')) soilSelect.value = 'black';
        if (command.includes('red')) soilSelect.value = 'red';
        if (command.includes('sandy')) soilSelect.value = 'sandy';
        showFeedback(`Selected Soil: ${soilSelect.options[soilSelect.selectedIndex].text}`, true);
    }

    // Season
    if (command.includes('summer') || command.includes('winter') || command.includes('monsoon') || command.includes('kharif') || command.includes('rabi')) {
        const seasonSelect = document.getElementById('season');
        if (command.includes('monsoon') || command.includes('kharif')) seasonSelect.value = 'kharif';
        if (command.includes('winter') || command.includes('rabi')) seasonSelect.value = 'rabi';
        if (command.includes('summer') || command.includes('zaid')) seasonSelect.value = 'zaid';
        showFeedback(`Selected Season: ${seasonSelect.options[seasonSelect.selectedIndex].text}`, true);
    }

    // Action Commands
    if (command.includes('recommend') || command.includes('get') || command.includes('submit') || command.includes('go')) {
        generateRecommendation();
    }
}
