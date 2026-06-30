let currentChart = null;

function initCalculation() {
    const income = parseFloat(document.getElementById('income').value) || 0;
    const months = parseInt(document.getElementById('months').value) || 1;

    if (income <= 0) {
        alert('Пожалуйста, введите сумму дохода больше нуля.');
        return;
    }

    const minSalary = 85000; 
    
    const opvPerMonth = minSalary * 0.10;      
    const soPerMonth = minSalary * 0.035;      
    const vosmsPerMonth = minSalary * 0.05 * 1.4; 

    const totalOpv = opvPerMonth * months;
    const totalSo = soPerMonth * months;
    const totalVosms = vosmsPerMonth * months;

    const tax3Percent = income * 0.03;

    const totalDeductions = tax3Percent + totalOpv + totalSo + totalVosms;
    const netProfit = income - totalDeductions;

    document.getElementById('res-tax').innerText = Math.round(tax3Percent).toLocaleString() + ' ₸';
    document.getElementById('res-opv').innerText = Math.round(totalOpv).toLocaleString() + ' ₸';
    document.getElementById('res-so').innerText = Math.round(totalSo).toLocaleString() + ' ₸';
    document.getElementById('res-vosms').innerText = Math.round(totalVosms).toLocaleString() + ' ₸';
    document.getElementById('res-profit').innerText = Math.round(netProfit).toLocaleString() + ' ₸';

    document.getElementById('results-placeholder').classList.add('hidden');
    document.getElementById('results-content').classList.remove('hidden');

    updateChartData(netProfit, tax3Percent, totalOpv, totalSo, totalVosms);
}