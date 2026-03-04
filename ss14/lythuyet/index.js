// // lấy ra một phần tử id duy nhất
// console.log(document.getElementById("heding-1"));

// // lấy ra dánh sách có thẻ h1
// // trả vê dangj htmlcolection
// console.log(document.getElementsByTagName("h1"));

// // lấy ra phân tử id có tên là heding-2
// console.log(document.querySelector("#heding-2"));

// // lấy ra các thẻ p
// console.log(document.querySelectorAll(".paragraph"));

// lấy ra nội dung của 1 thẻ đó
// bước 1 :lấy ra phần tử đó
const headingElement = document.querySelector("#heading-1");
// bước 2:thông qua phần tử sẽ truy cập vào nội dung
console.log("texContent:", headingElement.textContent);
console.log("innerText", headingElement.innerText);
console.log("innerHTML", headingElement.innerHTML);
son;
// tay đổi nội dung
headingElement.textContent = "nội dung đã bị thy dổi";
headingElement.innerText = "nội dung 2 đã bị thay đổi";
headingElement.innerHTML = "<li>nội dung 1 </li>";
