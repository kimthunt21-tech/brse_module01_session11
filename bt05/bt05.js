let weight = parseFloat(prompt("Nhập cân nặng của bạn (kg):"));
let height = parseFloat(prompt("Nhập chiều cao của bạn (cm):"));

let bmi = (weight * 10000) / (height * height);
let phanLoai = "";

switch (true) {
    case (bmi < 18.5):
        phanLoai = "Cân nặng thấp (gầy)";
        break;
    case (bmi < 25):
        phanLoai = "Bình thường";
        break;
    case (bmi < 30):
        phanLoai = "Thừa cân - Tiền béo phì";
        break;
    case (bmi < 35):
        phanLoai = "Thừa cân - Béo phì độ I";
        break;
    case (bmi < 40):
        phanLoai = "Thừa cân - Béo phì độ II";
        break;
    default:
        phanLoai = "Thừa cân - Béo phì độ III";
        break;
}

alert("Chỉ số BMI của bạn là: " + bmi.toFixed(1) + "\nPhân loại: " + phanLoai);