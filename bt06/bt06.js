let a = Number(prompt("Mời bạn nhập vào số a"));
let b = Number(prompt("Mời bạn nhập vào số b"));

let phepTinh = prompt("Mời bạn nhập vào các phép tính (+, -, *, /)");
let ketQua;

switch (phepTinh) {
    case "+":
        ketQua = a + b;
        break;
    case "-":
        ketQua = a - b;
        break;
    case "*":
        ketQua = a * b;
        break;
    case "/":
        if (b !== 0) {
            ketQua = a / b;
        } else {
            ketQua = "Không thể chia cho 0";
        }
        break;
    default:
        ketQua = "Không thể tính toán, xin hãy kiểm tra lại phép tính";
        break;
}

// Bước 3: Hiển thị kết quả bằng alert()
if (typeof ketQua === "number") {
    alert("Kết quả của phép tính trên: a " + phepTinh + " b = " + ketQua);
} else {
    alert(ketQua);
}