//Fundamentils
// variables - condetions - loops - Functions - arrays - arrays methods - objects - string methods
// DOM
// innerHTMl - textContent - querySelector - onclick - addEventListener

// const fruits = ["Banana", "Orange", "Apple"];
// let userName = "Ahmed";
// console.log(Array.isArray(fruits));
// console.log(Array.isArray(userName));
// console.log(fruits.splice(0, 1));
// console.log(fruits);

// const partOfFruits = fruits.slice(1, 3);

// console.log(partOfFruits);

const usersInfo = [
  {
    name: "Ahmed Fawzy",
    email: "ahmed@eraasoft.com",
    phone: "0201014557923",
    adress: "5 Mossadk Dokki",
    id: 123,
  },
  {
    name: "Mona Khaled",
    email: "mona.khaled@eraasoft.com",
    phone: "0201123456789",
    adress: "12 Gameat El Dowal",
    id: 124,
  },
  {
    name: "Youssef Adel",
    email: "youssef.adel@eraasoft.com",
    phone: "0201234567890",
    adress: "3 El Nozha St, Heliopolis",
    id: 125,
  },
  {
    name: "Sara Hassan",
    email: "sara.hassan@eraasoft.com",
    phone: "0201098765432",
    adress: "8 Tahrir St, Dokki",
    id: 126,
  },
  {
    name: "Omar Mostafa",
    email: "omar.mostafa@eraasoft.com",
    phone: "0201155667788",
    adress: "20 Haram St, Giza",
    id: 127,
  },
  {
    name: "Nour Ibrahim",
    email: "nour.ibrahim@eraasoft.com",
    phone: "0201212345678",
    adress: "15 El Thawra St, Nasr City",
    id: 128,
  },
  {
    name: "Karim Samir",
    email: "karim.samir@eraasoft.com",
    phone: "0201087654321",
    adress: "6 El Batal Ahmed Abdel Aziz",
    id: 129,
  },
  {
    name: "Dina Tarek",
    email: "dina.tarek@eraasoft.com",
    phone: "0201199887766",
    adress: "9 Abbas El Akkad, Nasr City",
    id: 130,
  },
  {
    name: "Hassan Ali",
    email: "hassan.ali@eraasoft.com",
    phone: "0201066778899",
    adress: "4 El Merghany St, Heliopolis",
    id: 131,
  },
  {
    name: "Laila Mahmoud",
    email: "laila.mahmoud@eraasoft.com",
    phone: "0201044556677",
    adress: "11 Sudan St, Dokki",
    id: 132,
  },
  {
    name: "Mervet Mahmoud",
    email: "laila.mahmoud@eraasoft.com",
    phone: "0201044556677",
    adress: "11 Sudan St, Dokki",
    id: 132,
  },
];

// Create

function CreateUser(e) {
  e.preventDefault();
  const nameInput = document.querySelector(".name-inp");
  const emailInput = document.querySelector(".email-inp");
  const phoneInput = document.querySelector(".phone-inp");
  const addressInput = document.querySelector(".address-inp");
  const newUser = {
    name: nameInput.value,
    email: emailInput.value,
    phone: phoneInput.value,
    adress: addressInput.value,
  };
  usersInfo.push(newUser);
  Swal.fire({
    icon: "success",
    title: "Suucessfully.",
    text: "User Added ",
  });
  nameInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  addressInput.value = "";
  renderUsers();
}

document.querySelector("form").addEventListener("submit", CreateUser);

const tableBody = document.querySelector("tbody");
// Read
function renderUsers() {
  tableBody.innerHTML = "";
  for (let i = 0; i < usersInfo.length; i++) {
    tableBody.innerHTML += `
            <tr>
                <th scope="row" class="text-center">${i + 1}</th>
                <td class="text-center">${usersInfo[i].name}</td>
                <td class="text-center">${usersInfo[i].email}</td>
                <td class="text-center">${usersInfo[i].phone}</td>
                <td class="text-center">${usersInfo[i].adress}</td>
                <td class="text-center">
                <div class="d-flex gap-2">
                    <buuton class="btn btn-info"><i class="fa-regular fa-pen-to-square"></i></buuton>
                    <buuton class="btn btn-danger" onclick="deleteUser(${i})"><i class="fa-solid fa-trash-can"></i></buuton>
                </div>
                </td>
            </tr>
    `;
  }
}

renderUsers();
// Delete
function deleteUser(idx) {
  usersInfo.splice(idx, 1);
  renderUsers();
}

// document.oncontextmenu = (e) => {
//     console.log("Right Click");
//     e.preventDefault()
// };
