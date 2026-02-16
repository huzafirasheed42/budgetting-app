var totalBudget = 0;
var expenses = [];
var editIndex = -1;

function setBudget() {
    var value = parseFloat(document.getElementById("budgetInput").value);

    if (value > 0) {
        totalBudget = value;
        document.getElementById("totalBudget").innerHTML = totalBudget;
        document.getElementById("budgetInput").value = "";
        updateBalance();
    } else {
        alert("Please enter valid budget amount");
    }
}

function addExpense() {
    var title = document.getElementById("expenseTitle").value;
    var amount = parseFloat(document.getElementById("expenseAmount").value);

    if (title === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter valid expense details");
        return;
    }

    if (editIndex === -1) {
        expenses.push({
            title: title,
            amount: amount
        });
    } else {
        expenses[editIndex].title = title;
        expenses[editIndex].amount = amount;
        editIndex = -1;
    }

    document.getElementById("expenseTitle").value = "";
    document.getElementById("expenseAmount").value = "";

    renderExpenses();
    updateBalance();
}

function renderExpenses() {
    var container = document.getElementById("expenseContainer");
    container.innerHTML = "";

    if (expenses.length === 0) {
        container.innerHTML = '<div class="no-expense">No expense found</div>';
        updateTotalExpenses();
        return;
    }

    var i;
    for (i = 0; i < expenses.length; i++) {

        var div = document.createElement("div");
        div.className = "expense-item";

        div.innerHTML =
            '<div class="expense-left">' +
                '<div class="expense-bar"></div>' +
                '<span>' + expenses[i].title + '</span>' +
            '</div>' +
            '<div>' +
                '<span>' + expenses[i].amount + '</span>' +
                '<span class="actions">' +
                    '<i class="fas fa-edit" onclick="editExpense(' + i + ')"></i>' +
                    '<i class="fa fa-trash" aria-hidden="true" onclick="deleteExpense(' + i + ')"></i>' +
                '</span>' +
            '</div>';

        container.appendChild(div);
    }

    updateTotalExpenses();
}

function updateTotalExpenses() {
    var total = 0;
    var i;

    for (i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    document.getElementById("totalExpenses").innerHTML = total;
}

function updateBalance() {
    var totalExpenses = 0;
    var i;

    for (i = 0; i < expenses.length; i++) {
        totalExpenses += expenses[i].amount;
    }

    var balance = totalBudget - totalExpenses;
    document.getElementById("balance").innerHTML = balance;
}

function editExpense(index) {
    document.getElementById("expenseTitle").value = expenses[index].title;
    document.getElementById("expenseAmount").value = expenses[index].amount;
    editIndex = index;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    renderExpenses();
    updateBalance();
}

/* Show "No expense found" on initial load */
window.onload = function() {
    renderExpenses();
};
