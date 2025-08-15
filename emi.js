document.querySelectorAll("#loanAmount, #interestRate, #tenure").forEach(input => {
    input.addEventListener("input", calculateEMI);
});

function calculateEMI() {
    let P = parseFloat(document.getElementById("loanAmount").value);
    let annualRate = parseFloat(document.getElementById("interestRate").value);
    let years = parseFloat(document.getElementById("tenure").value);

    if (isNaN(P) || isNaN(annualRate) || isNaN(years) || P <= 0 || annualRate <= 0 || years <= 0) {
        document.getElementById("result").innerHTML = "";
        return;
    }

    let R = annualRate / 12 / 100; // Monthly interest rate
    let N = years * 12; // Tenure in months

    let emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    let totalPayment = emi * N;
    let totalInterest = totalPayment - P;

    document.getElementById("result").innerHTML = `
        Loan Amount: ₹${P.toLocaleString()}<br>
        Total Interest: ₹${totalInterest.toFixed(0).toLocaleString()}<br>
        EMI: <b style="color:blue;">₹${emi.toFixed(0).toLocaleString()}</b><br>
        Total Repayment: ₹${totalPayment.toFixed(0).toLocaleString()}
    `;
}