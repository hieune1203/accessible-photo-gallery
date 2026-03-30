/* Hàm cập nhật ảnh khi di chuột hoặc Focus bàn phím */
function upDate(previewPic) {
    console.log("Sự kiện kích hoạt: " + previewPic.alt);
    
    var displayDiv = document.getElementById("image");
    displayDiv.innerHTML = previewPic.alt;
    displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

/* Hàm khôi phục trạng thái ban đầu */
function unDo() {
    var displayDiv = document.getElementById("image");
    displayDiv.style.backgroundImage = "url('')";
    displayDiv.innerHTML = "Di chuột hoặc dùng phím Tab để xem ảnh.";
}

/* Hàm tự động thêm thuộc tính tabindex cho tất cả ảnh */
function addTabFocus() {
    console.log("Hàm addTabFocus đã chạy!");
    
    // Lấy tất cả các ảnh có class là 'preview'
    var images = document.querySelectorAll(".preview");

    // Vòng lặp for để thêm tabindex cho từng ảnh
    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("Đã thêm tabindex cho ảnh thứ: " + (i + 1));
    }
}