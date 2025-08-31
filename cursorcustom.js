document.addEventListener("DOMContentLoaded", function () {
    const cursor = document.querySelector(".custom-cursor");

        // Cập nhật vị trí con trỏ khi di chuyển chuột
        document.addEventListener("mousemove", (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });

        // Hiệu ứng click
        document.addEventListener("mousedown", (e) => {
            const effect = document.createElement("div");
            effect.classList.add("click-effect");
            effect.style.left = `${e.clientX}px`;
            effect.style.top = `${e.clientY}px`;
            document.body.appendChild(effect);

            // Xóa hiệu ứng sau khi kết thúc animation
            setTimeout(() => {
                effect.remove();
            }, 400);
        });
})
