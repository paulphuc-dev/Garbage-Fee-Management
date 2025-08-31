document.addEventListener("DOMContentLoaded", function () {
    const table = document.querySelector("table tbody");
    let selectedRow = null; // Dòng được chọn

    // Lắng nghe sự kiện click vào các ô tháng để tích ✔ hoặc ✘
    table.addEventListener("click", function (e) {
        let cell = e.target;
        let row = cell.closest("tr");

        // Chỉ xử lý nếu click vào ô tháng (từ cột tháng 1 đến tháng 12)
        if (row && cell.cellIndex >= 4 && cell.cellIndex <= 15) {
            // Chuyển đổi giữa ✔ và ✘
            cell.textContent = cell.textContent === "✔" ? "✘" : "✔";
        }

        // Lưu trữ dòng được chọn
        if (row !== selectedRow) {
            if (selectedRow) selectedRow.classList.remove("highlight");
            selectedRow = row;
            selectedRow.classList.add("highlight"); // Thêm highlight cho dòng được chọn
        }
    });

    // Lắng nghe sự kiện click vào nút In
    table.addEventListener("click", function (e) {
        if (e.target && e.target.classList.contains("print-btn")) {
            const row = e.target.closest("tr"); // Lấy dòng của nút In
            printInvoice(row); // Gọi hàm in hóa đơn cho dòng này
        }
    });

    // Hàm in hóa đơn cho dòng được chọn
    function printInvoice(row) {
        const name = row.cells[1].textContent;
        const address = row.cells[2].textContent;
        const khuPho = row.cells[3].textContent;
        const months = [];

        // Lấy các tháng đã chọn (dấu "✔")
        for (let i = 4; i <= 15; i++) {
            if (row.cells[i].textContent === "✔") {
                months.push(i - 3); // Thêm tháng vào danh sách
            }
        }

        if (months.length === 0) {
            alert("Vui lòng chọn ít nhất một tháng!");
            return;
        }

        const total = months.length * 70000;

        // Hiển thị thông tin trong phần overlay (hoặc form in)
        const invoiceOverlay = document.getElementById("invoiceOverlay");
        document.querySelector("#invoiceOverlay .info:nth-child(3) span:nth-child(2)").textContent = name;
        document.querySelector("#invoiceOverlay .info:nth-child(4) span:nth-child(2)").textContent = address;
        document.querySelector("#invoiceOverlay .info:nth-child(5) span:nth-child(2)").textContent = khuPho;
        document.querySelector("#invoiceOverlay .info:nth-child(6) span:nth-child(2)").textContent = "Đóng tiền rác tháng " + months.join(", ");
        document.querySelector("#invoiceOverlay .info:nth-child(7) span:nth-child(2)").textContent = total.toLocaleString() + " VNĐ";

        invoiceOverlay.style.display = "flex";

        // In hóa đơn
        setTimeout(() => {
            let invoiceContent = document.querySelector('.invoice').innerHTML;
            let originalBody = document.body.innerHTML;
            document.body.innerHTML = invoiceContent;
            window.print();
            document.body.innerHTML = originalBody;
            location.reload();
        }, 500);
    }
})