async function askAI() {
    const question = document.getElementById("question").value;
    const responseDiv = document.getElementById("response");

    if (!question.trim()) {
        responseDiv.textContent = "Please type a question first.";
        return;
    }

    responseDiv.textContent = "Thinking...";

    try {
        const res = await fetch("/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question })
        });

        const data = await res.json();
        responseDiv.textContent = data.answer || "No response from AI.";
    } catch (error) {
        responseDiv.textContent = "Error contacting server.";
        console.error(error);
    }
}
