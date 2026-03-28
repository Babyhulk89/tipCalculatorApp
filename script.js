// Wait until button is clicked
document.getElementById("calculate").addEventListener("click", function() {

    let mealCost = parseFloat(document.getElementById("mealCost").value);
    let tipPercent = parseFloat(document.getElementById("tipPercent").value);

    if (isNaN(mealCost) || isNaN(tipPercent)) {
        alert("Please enter valid numbers!");
        return;
    }

    // Calculate tip and total cost
    let tipAmount = mealCost * (tipPercent / 100);
    let totalCost = mealCost + tipAmount;

    // Display results
    document.getElementById("displayMeal").textContent = `$${mealCost.toFixed(2)}`;
    document.getElementById("displayTipPercent").textContent = `${tipPercent}%`;
    document.getElementById("displayTipAmount").textContent = `$${tipAmount.toFixed(2)}`;
    document.getElementById("displayTotal").textContent = `$${totalCost.toFixed(2)}`;
});

  