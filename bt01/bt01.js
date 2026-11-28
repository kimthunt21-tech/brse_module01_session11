let year = Number(prompt('Nhập vào năm muốn kiểm tra: '));
if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
    document.write(`Năm ${year} là năm nhuận`);
} else {
    document.write(`Năm ${year} là năm không nhuận`);
}