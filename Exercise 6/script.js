
const costPetrol = document.getElementById("valueA");                   
const petrolAmount = document.getElementById("valueB");
const totalOutput = document.getElementById("total");

costPetrol.value = 1.72                                                 //default value of 1.72 

function calculatePetrol() {
    const cost = parseFloat(costPetrol.value);                          //parseFloat() turns strings into numbers
    const amount = parseFloat(petrolAmount.value);

    if (isNaN(cost) || isNaN(amount)) {                                 //Checks whether or not if valueA(cost) and valueB(amount) are not numbers
        totalOutput.textContent = "Please enter valid numbers.";        //If the input values are not numbers it changes the value of <p> to "Please enter valid numbers."
        return;
    }

    const totalCost = cost * amount;                                    //Calculates the cost of petrol based on its rate(cost) and amount
    totalOutput.textContent = "Total Cost: " + totalCost.toFixed(2);    //Changes the value of <p> to the string "Total Cost:" + the calculated total cost with a 
                                                                            // fixed floating point of 2 (ie. 12.00, 5.50, 4.01)
}
