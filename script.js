const btn = document.querySelector('.talk');
const content = document.querySelector('.content');

/* ================= SPEAK FUNCTION ================= */

function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);

    utterance.rate = 1;
    utterance.volume = 1;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

/* ================= GREETING ================= */

function wishMe() {
    const hour = new Date().getHours();

    if (hour < 12) {
        speak("Good Morning!");
    } else if (hour < 17) {
        speak("Good Afternoon!");
    } else {
        speak("Good Evening!");
    }
}

window.addEventListener('load', () => {
    speak("Initializing Cypher...");
    wishMe();
});

/* ================= SPEECH RECOGNITION ================= */

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US";

recognition.onresult = (event) => {
    const transcript = event.results[event.resultIndex][0].transcript.toLowerCase();
    content.textContent = transcript;
    takeCommand(transcript);
};

btn.addEventListener('click', () => {
    content.textContent = "Listening...";
    recognition.start();
});

/* ================= COMMAND HANDLER ================= */

function takeCommand(message) {

    // Greetings
    if (message.includes("hello") || message.includes("hi")) {
        speak("Hello! How can I assist you?");
    }

    // Open Websites
    else if (message.includes("open google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    }

    else if (message.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    }

    else if (message.includes("open facebook")) {
        speak("Opening Facebook");
        window.open("https://www.facebook.com", "_blank");
    }

    else if (message.includes("open instagram")) {
        speak("Opening Instagram");
        window.open("https://www.instagram.com", "_blank");
    }

    // About Owner
    else if (message.includes("who made you") || message.includes("who is your owner")) {
        speak("I was created by Haroon Nadir.");
    }

    else if (message.includes("who is haroon")) {
        speak("Haroon Nadir is a Web Developer.");
        window.open("https://www.google.com/search?q=Haroon+Nadir", "_blank");
    }

    else if (message.includes("haroon portfolio")) {
        speak("Opening Haroon Nadir's portfolio.");
        window.open("https://portfolio-haroon-nadir.vercel.app/", "_blank");
    }

    else if (message.includes("haroon github")) {
        speak("Opening Haroon's GitHub profile.");
        window.open("https://github.com/haroonnadir", "_blank");
    }

    else if (message.includes("haroon linkedin")) {
        speak("Opening Haroon's LinkedIn profile.");
        window.open("https://www.linkedin.com/in/haroonnadir034/", "_blank");
    }

    // Identity
    else if (
        message.includes("who are you") ||
        message.includes("tell me about yourself")
    ) {
        speak("I am Cypher, your virtual assistant made By Haroon Nadir.");
    }

    // Time
    else if (message.includes("time")) {
        const time = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
        speak("The current time is " + time);
    }

    // Date
    else if (message.includes("date")) {
        const date = new Date().toLocaleDateString();
        speak("Today's date is " + date);
    }

    // Wikipedia Search
    else if (message.includes("wikipedia")) {
        const topic = message.replace("wikipedia", "").trim();
        speak("Searching Wikipedia for " + topic);
        window.open(`https://en.wikipedia.org/wiki/${topic}`, "_blank");
    }

    // General Search
    else if (
        message.includes("what is") ||
        message.includes("who is") ||
        message.includes("what are")
    ) {
        speak("Searching Google for " + message);
        window.open(
            `https://www.google.com/search?q=${message.replace(/ /g, "+")}`,
            "_blank"
        );
    }

    // Default
    else {
        speak("Searching Google for " + message);
        window.open(
            `https://www.google.com/search?q=${message.replace(/ /g, "+")}`,
            "_blank"
        );
    }
}
