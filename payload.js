document.addEventListener("DOMContentLoaded", async () => {
    const invoiceTableBody = document.querySelector("#invoiceTable tbody");
    const yearSpan = document.getElementById("year");
    //const year = document.getElementById("year").textContent;
    const leftArrow = document.querySelector(".arrow-left");
    const rightArrow = document.querySelector(".arrow-right");
    const tableContainer = document.querySelector(".content"); // Thêm div chứa table

    let currentYear = parseInt(yearSpan.textContent.trim());
    const loadInvoices = async (year) => {
        try {
            
            const invoices = await window.electron.getAllInvoices(year);
            if (!invoices || invoices.length === 0) {
                invoiceTableBody.innerHTML = `<tr><td colspan="18" style="text-align: center;">Không có dữ liệu</td></tr>`;
                return;
            }

            invoiceTableBody.innerHTML = invoices.map((invoice, index) => {
                const monthCells = Array.from({ length: 12 }, (_, i) => {
                    const value = invoice[`Thang${i + 1}`];
                    return `<td>${value === 1 ? '✔' : '✘'}</td>`;
                }).join("");

                return `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${invoice.TenChuHo || ""}</td>
                        <td>${invoice.SoNha || ""}</td>
                        <td>${invoice.KhuPho || ""}</td>
                        <td>${invoice.SDTChuHo || ""}</td>
                        ${monthCells}
                        <td><button id="print_btn" class="print-btn">In</button></td>
                    </tr>
                `;
            }).join("");
            console.log("Listed !");
        } catch (err) {
            console.error("Error loading invoices:", err);
        }
    }
    await loadInvoices(currentYear);

    async function updateYear(change, direction) {
        currentYear += change;
        yearSpan.textContent = currentYear;
    
        // Xóa animation trước đó để reset trạng thái
        tableContainer.classList.remove("slide-left", "slide-right");
    
        // Thêm class hiệu ứng theo hướng
        if (direction === "left") {
            tableContainer.style.animation = "slide-left 0.5s ease-in-out";
        } else {
            tableContainer.style.animation = "slide-right 0.5s ease-in-out";
        }
    
        // Sau khi chạy animation, xóa style animation để có thể tái sử dụng
        setTimeout(() => {
            tableContainer.style.animation = "";
        }, 500);
        await loadInvoices(currentYear);
    }
    
    leftArrow.addEventListener("click", function () {
        updateYear(-1, "right"); // Slide từ trái qua phải
    });
    
    rightArrow.addEventListener("click", function () {
        updateYear(1, "left"); // Slide từ phải qua trái
    });


});

