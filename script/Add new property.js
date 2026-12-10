// additional costs
const agencyFee = document.getElementById('agency-fee');
const legalFee = document.getElementById('legal-fee');
const cautionFee = document.getElementById('caution-fee');
const annualRent = document.getElementById('annual-rent');

//cost summary
const agencyDisplay = document.getElementById('agency-display');
const legalDisplay = document.getElementById('legal-display');
const cautionDisplay = document.getElementById('caution-display');
const rentDisplay = document.getElementById('rent-display');
const totalDisplay = document.getElementById('total-display');

//naira currency
function formatCurrency(amount) {
    return amount.toLocaleString('en-NG', {
        style: 'currency',
        currency: 'NGN'
    });
}

//convert the input values to numbers
function getAmount(input){
    let amount = input.value.replaceAll(',', '');
    return Number(amount) || 0;
}

//cost summary update
function updateCostSummary() {
    const agency = getAmount(agencyFee);
    const legal = getAmount(legalFee);
    const caution = getAmount(cautionFee);
    const rent = getAmount(annualRent);

    agencyDisplay.textContent = formatCurrency(agency);
    legalDisplay.textContent = formatCurrency(legal);
    cautionDisplay.textContent = formatCurrency(caution);
    if (rent > 0) {
        rentDisplay.textContent = formatCurrency(rent);
    } else {
        rentDisplay
    }

    const total = agency + legal + caution + rent;
    totalDisplay.textContent = formatCurrency(total);
}

agencyFee.addEventListener('input', updateCostSummary);
legalFee.addEventListener('input', updateCostSummary);
cautionFee.addEventListener('input', updateCostSummary);
annualRent.addEventListener('input', updateCostSummary);