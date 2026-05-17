import { transactions } from './transactions.js';
import { renderTransactionRow } from './ui.js';
import { generateId } from './utils.js';

const form = document.getElementById('transaction-form');

const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const descriptionInput = document.getElementById('description');

const tableBody = document.getElementById('transactions-body');
const totalElement = document.getElementById('total');
const detailsElement = document.getElementById('transaction-details');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const amount = Number(amountInput.value);
    const category = categoryInput.value.trim();
    const description = descriptionInput.value.trim();

    const errors = [];

    if (!amount || amount === 0) errors.push("Сумма обязательна");
    if (!category) errors.push("Выберите категорию");
    if (!description) errors.push("Введите описание");

    if (errors.length > 0) {
        alert(errors.join("\n"));
        return;
    }

    addTransaction();
});

tableBody.addEventListener('click', function(event) {

    const button = event.target.closest('button');

    if (button) {
        deleteTransaction(Number(button.dataset.id));
        return;
    }

    const row = event.target.closest('tr');

    if (row && row.dataset.id) {
        showTransactionDetails(Number(row.dataset.id));
    }
});

function addTransaction() {

    const transaction = {
        id: generateId(),
        date: new Date().toLocaleString(),
        amount: Number(amountInput.value),
        category: categoryInput.value,
        description: descriptionInput.value
    };

    transactions.push(transaction);

    const row = renderTransactionRow(transaction);
    tableBody.appendChild(row);

    form.reset();

    calculateTotal();
}

function deleteTransaction(id) {

    const index = transactions.findIndex(t => t.id === id);

    if (index !== -1) {
        transactions.splice(index, 1);
    }

    const row = document.querySelector(`tr[data-id="${id}"]`);
    if (row) row.remove();

    calculateTotal();
}

function calculateTotal() {

    const total = transactions.reduce((sum, t) => sum + t.amount, 0);

    totalElement.textContent = `Общая сумма: ${total}`;
}

function showTransactionDetails(id) {

    const transaction = transactions.find(t => t.id === id);
    if (!transaction) return;

    detailsElement.innerHTML = `
        <h3>Детали транзакции</h3>
        <p><b>Дата:</b> ${transaction.date}</p>
        <p><b>Категория:</b> ${transaction.category}</p>
        <p><b>Сумма:</b> ${transaction.amount}</p>
        <p><b>Описание:</b> ${transaction.description}</p>
    `;
}

transactions.forEach(function(transaction) {
    const row = renderTransactionRow(transaction);
    tableBody.appendChild(row);
});

calculateTotal();