const API_URL = "http://127.0.0.1:5001";

document.getElementById("predictionForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    // Collect input values
    const data = {
        G1: parseInt(document.getElementById("G1").value),
        G2: parseInt(document.getElementById("G2").value),
        studytime: parseInt(document.getElementById("studytime").value),
        failures: parseInt(document.getElementById("failures").value),
        absences: parseInt(document.getElementById("absences").value)
    };

    // Basic Validation
    if (data.G1 < 0 || data.G1 > 20 || data.G2 < 0 || data.G2 > 20) {
        showResult("❌ Marks must be between 0 and 20", "red");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/predict`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            showResult("❌ " + result.error, "red");
            return;
        }

        const predictedGrade = result.prediction;

        // Grade Classification
        let performance = "";
        let color = "";

        if (predictedGrade >= 15) {
            performance = "Excellent 🎉";
            color = "green";
        } else if (predictedGrade >= 10) {
            performance = "Average 👍";
            color = "orange";
        } else {
            performance = "At Risk ⚠";
            color = "red";
        }

        showResult(
            `📊 Predicted Final Grade (G3): ${predictedGrade} \nPerformance: ${performance}`,
            color
        );

    } catch (error) {
        showResult("❌ Backend not reachable. Is Flask running?", "red");
    }
});

function showResult(message, color) {
    const resultElement = document.getElementById("result");
    resultElement.innerText = message;
    resultElement.style.color = color;
}