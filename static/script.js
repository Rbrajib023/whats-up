
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");
const welcomeScreen = document.getElementById("welcomeScreen");
const chatArea = document.getElementById("chatArea");


// Display messages
function addMessage(text, sender) {

    const message = document.createElement("div");

    message.classList.add("message", sender);

    message.textContent = text;

    messages.appendChild(message);

    chatArea.scrollTop = chatArea.scrollHeight;

}


// Send message to Flask
async function sendMessage() {

    const userMessage = userInput.value.trim();

    if (!userMessage || sendButton.disabled) {
        return;
    }

    // Hide welcome screen
    welcomeScreen.style.display = "none";

    // Display user message
    addMessage(userMessage, "user");

    userInput.value = "";

    sendButton.disabled = true;

    try {

        // Send request to Flask
        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: userMessage
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        // Display AI response
        addMessage(data.response, "assistant");

    }

    catch (error) {

        console.error(error);

        addMessage(
            "Sorry, something went wrong. Please try again.",
            "assistant"
        );

    }

    finally {

        sendButton.disabled = false;
        userInput.focus();

    }

}


// Send button
sendButton.addEventListener("click", sendMessage);


// Enter to send, Shift + Enter for new line
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        sendMessage();

    }

});

