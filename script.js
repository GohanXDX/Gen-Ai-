document.getElementById('apiForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const userInput = document.getElementById('userInput').value;
    const submitBtn = document.getElementById('submitBtn');
    const responseText = document.getElementById('responseText');

    submitBtn.disabled = true;
    submitBtn.innerText = "Sending...";
    responseText.innerText = "Waiting for response...";

    try {
        // Point fetch directly to your own server's endpoint
        const response = await fetch(
            "http://127.0.0.1:5500/index.html",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    prompt: userInput,
                }),
            }
        );

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        responseText.innerText = data.response;

    } catch (error) {
        console.error('Error:', error);
        responseText.innerText = `Error: ${error.message}. Please try again.`;
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = "Send to API";
    }
});