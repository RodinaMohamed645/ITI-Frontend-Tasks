
var Ass_arr = { "operand1": '', "operation": '', "operand2": '', "equal": '' }
var is_secOperand = false;
function addval(inputVal) {
    var text = document.getElementById('text').value += inputVal.value;
    var value = inputVal.value;
    if (value === "+" || value === "-" || value === "*" || value === "/") {
        Ass_arr["operation"] = value;
        is_secOperand = true;
    }
    else if (value === "=") {
        var res = calculateResult();
        showResult(res)



    }
    else if (value === "C") {
        document.getElementById('text').value = " "
        Ass_arr = { operand1: '', operation: '', operand2: '', equal: '' };
        is_secOperand = false;
    }
    else {
        if (is_secOperand) {
            Ass_arr["operand2"] += value;
        }
        else {
            Ass_arr["operand1"] += value;
        }
    }

}
function calculateResult() {
    var num1 = parseFloat(Ass_arr["operand1"]);
    var num2 = parseFloat(Ass_arr["operand2"]);
    if (Ass_arr["operation"] === "+") {
        return num1 + num2;
    }
    else if (Ass_arr["operation"] === "-") {
        return num1 - num2
    }
    else if (Ass_arr["operation"] === "*") {
        return num1 * num2
    }
    else if (Ass_arr["operation"] === "/") {
        return num1 / num2
    }

}
function showResult(res) {
    document.getElementById('text').value = res
}