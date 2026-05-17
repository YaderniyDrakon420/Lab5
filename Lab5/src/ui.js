import { formatShortText } from './utils.js';

export function renderTransactionRow(transaction) {

    const row = document.createElement('tr');
    row.dataset.id = transaction.id;

    if (transaction.amount > 0) {
        row.classList.add('income');
    } else {
        row.classList.add('expense');
    }

    const shortDescription = formatShortText(transaction.description);

    row.innerHTML = `
        <td>${transaction.date}</td>
        <td>${transaction.category}</td>
        <td>${shortDescription}</td>
        <td>
            <button data-id="${transaction.id}">
                Удалить
            </button>
        </td>
    `;

    return row;
}