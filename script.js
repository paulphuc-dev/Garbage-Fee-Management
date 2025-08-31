document.addEventListener("DOMContentLoaded", function () {
    function setCurrentYear(){
        document.getElementById("year").textContent = new Date().getFullYear(); 
        let currentMonth = new Date().getMonth() + 1; // Lấy tháng hiện tại (1-12)
        let monthId = currentMonth < 10 ? "0" + currentMonth : currentMonth; // Định dạng id

        let currentMonthCell = document.getElementById(monthId);
        if (currentMonthCell) {
            currentMonthCell.style.backgroundColor = "rgb(11, 168, 230)"; // Màu nền xanh
            currentMonthCell.style.color = "white"; // Màu chữ trắng
            currentMonthCell.style.fontWeight = "bold"; // Chữ đậm
        }

        const today = new Date();

        // Lấy ngày, tháng và năm
        const day = String(today.getDate()).padStart(2, '0');  // Đảm bảo ngày có 2 chữ số
        const month = String(today.getMonth() + 1).padStart(2, '0');  // getMonth() bắt đầu từ 0 (tháng 0 là tháng 1)
        const year = today.getFullYear();

        // Định dạng theo kiểu dd-mm-yyyy
        const formattedDate = `${day}-${month}-${year}`;

        document.getElementById("subtitle").textContent = "Ngày xuất: "+formattedDate; // Hiển thị ngày hiện tại
    }

    setCurrentYear()

    function switchTabById(tabId) {
        // Xóa class active khỏi tất cả các tab
        document.querySelectorAll(".tab").forEach(tab => {
            tab.classList.remove("active");
        });

        // Thêm class active vào tab được chọn
        document.getElementById(tabId).classList.add("active");

        // Ẩn tất cả nội dung
        document.querySelectorAll(".content").forEach(content => {
            content.classList.remove("active");
        });

        // Hiển thị nội dung theo tab
        if (tabId === "tab1") {
            document.getElementById("garbage-fee").classList.add("active");
        } else if (tabId === "tab2") {
            document.getElementById("household-management").classList.add("active");
        }
    }

    // Gán sự kiện click cho các tab
    document.getElementById("tab1").addEventListener("click", function () {
        switchTabById("tab1");
    });

    document.getElementById("tab2").addEventListener("click", function () {
        switchTabById("tab2");
    });

    /*const yearSpan = document.getElementById("year");
    const leftArrow = document.querySelector(".arrow-left");
    const rightArrow = document.querySelector(".arrow-right");
    const tableContainer = document.querySelector(".content"); // Thêm div chứa table
    let currentYear = parseInt(yearSpan.textContent);*/

});

