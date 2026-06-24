let userInfo;
let allBookingData = [];
let allInHouseData = [];
let allArchiveData = [];
let allCashData = [];
let allCashArchData = [];
let user;

let navbrand = document.querySelector(".navbar-brand");
let logOutBtn = document.querySelector(".logout-btn");
let bookingForm = document.querySelector(".booking-form"); // bboking form
let inhouseForm = document.querySelector(".inhouse-form"); // inhouse form
let allInHInput = inhouseForm.querySelectorAll("input"); // all input inhouse form
let allBInputs = bookingForm.querySelectorAll("input"); // all booking form inputs
let inhouseTextarea = inhouseForm.querySelector("textarea"); // inhouse textarea
let inhouseListTBody = document.querySelector(".inhouse-list"); // inhouse list tbody
let bookingTextarea = bookingForm.querySelector("textarea"); // booking textarea
let modalCBtn = document.querySelectorAll(".btn-close"); // close button for booking modal
let bListTBody = document.querySelector(".booking-list"); // booking list tbody
let bRegBtn = document.querySelector(".b-register"); // register button in booking modal
let inHRegBtn = document.querySelector(".inhouse-register"); // register button in inhouse modal
let archiveTBody = document.querySelector(".archive-list"); // archive list tbody
let allTabs = document.querySelectorAll(".tab-btn"); // all tabs
let searchEl = document.querySelector(".search-input"); // search input
let cashierBtn = document.querySelector(".cashier-tab"); // cashier button
let cashierTab = document.querySelector("#cashier");
let bookingTab = document.querySelector("#booking");
let cashierForm = document.querySelector(".cashier-form");
let allCInputs = cashierForm.querySelectorAll("input");
let cashBtn = document.querySelector(".cash-btn");
let cashierTBody = document.querySelector(".cashier-list");
let cashTotal = document.querySelector(".total");
let closeCashierBtn = document.querySelector(".close-cashier-btn ");
let cashierArchTBody = document.querySelector(".cashier-arch-list");
let cashArchTotal = document.querySelector(".arch-total");
let allPrintBTn = document.querySelectorAll(".print-btn "); // print button
let archPrintBtn = document.querySelector(".arch-print-btn"); // archive print button
let cashierPane = document.querySelector(".cashier-tab-pane");
let allTotalBtn = document.querySelectorAll(".total-btn");

let showBRoomsEl = document.querySelector(".show-booking-rooms");
let showInHRoomsEl = document.querySelector(".show-inhouse-rooms");

//check login
if (sessionStorage.getItem("__gyan__") == null) {
  window.location = "./index.html";
}

// show hotel name
userInfo = JSON.parse(sessionStorage.getItem("__gyan__")); //   console.log(userInfo);
navbrand.innerHTML = userInfo.hotelName;
user = userInfo.email.split("@")[0];

// print coding

for (let btn of allPrintBTn) {
  btn.onclick = () => {
    window.print();
  };
}
archPrintBtn.onclick = () => {
  cashierPane.classList.add("d-none");
  window.print();
};
modalCBtn[2].onclick = () => {
  cashierPane.classList.remove("d-none");
};

// check hotels room
checkRomes = (element) => {
  if (userInfo.totalRoom < element.value) {
    Swal.fire({
      title: "warning!",
      text: `Total ${userInfo.totalRoom} room is avalbals in this hotels`,
      icon: "warning",
    });
    element.value = userInfo.totalRoom;
  }
};
allBInputs[2].oninput = (e) => {
  checkRomes(e.target);
};
allInHInput[2].oninput = (e) => {
  checkRomes(e.target);
  // console.log(e.target);
};

// geting data from local storage
const fetchData = (key) => {
  if (localStorage.getItem(key) != null) {
    const data = JSON.parse(localStorage.getItem(key));
    return data;
  } else {
    return [];
  }
};

// Fetch user booking data from local storage
allBookingData = fetchData(user + "_allBookingData");
allInHouseData = fetchData(user + "_allInHouseData");
allArchiveData = fetchData(user + "_allArchiveData");
allCashData = fetchData(user + "_allCashData");
allCashArchData = fetchData(user + "_allCashArchData");

// formate datw & time function
const formatDate = (data, isTime) => {
  const date = new Date(data);
  let yy = date.getFullYear();
  let mm = date.getMonth() + 1; // Months are zero-based
  let dd = date.getDate();
  let time = date.toLocaleTimeString();
  // return `${yy}-${mm < 10 ? '0' + mm : mm}-${dd < 10 ? '0' + dd : dd}`;
  return `${dd < 10 ? "0" + dd : dd}-${mm < 10 ? "0" + mm : mm}-${yy}  ${
    isTime ? time : ""
  }`;
};

// registration coding

const registrationFunc = (textarea = null, inputs, array, key) => {
  let data = {
    notice: textarea && textarea.value,
    inHouse: false,
    createAt: new Date(),
  };
  for (let el of inputs) {
    let key = el.name;
    let value = el.value;
    data[key] = value;
  }
  console.log(data);

  array.unshift(data);
  localStorage.setItem(key, JSON.stringify(array));
  Swal.fire({ title: "Good job!", text: "Booking Success!", icon: "success" });
};

// Show data in the table
const showData = (element, array, key) => {
  let tmp = key.split("_")[1]; // get key name

  element.innerHTML = ""; // Clear existing rows
  array.forEach((item, index) => {
    element.innerHTML += `
    <tr class="text-center">
              <td class=" no-print text-nowrap">${index + 1}</td>
              <td class="text-nowrap">${item.location}</td>
              <td class="text-nowrap">${item.roomNo}</td>
              <td class="text-nowrap">${item.fullname} </td>
              <td class="text-nowrap">${formatDate(item.CheckinDate)}</td>
              <td class="text-nowrap">${formatDate(item.CheckoutDate)}</td>
              <td class="text-nowrap">${item.totalPeople}</td>
              <td class="text-nowrap">${item.mobile}</td>
              <td class="text-nowrap">${item.price}&#x20B9</td>
              <td class=" text-nowrap">${item.notice}</td>
              <td class=" no-print text-nowrap">${formatDate(
                item.createAt,
                true
              )}</td>
              <td class=" no-print text-nowrap">
                  <button class=" ${
                    tmp == "allArchiveData" && "d-none"
                  } btn edit-btn p-1 px-2 btn-primary">
                      <i class="fa fa-edit"></i>
                  </button> 
                  <button class="btn checkt-btn  p-1 px-2 text-white btn-info">
                      <i class="fa fa-check"></i>
                  </button>
                  <button class="btn del-btn p-1 px-2 btn-danger">
                      <i class="fa fa-trash"></i>
                  </button>
              </td>
    </tr>
`;
  });
  deleteFunc(element, array, key); // Call delete button function
  updateFunc(element, array, key); // Call update button function
  checkInAndCheckOutFunc(element, array, key); // Call check-in and check-out function
};

// delete data function
const deleteFunc = (element, array, key) => {
  let allDelBtn = element.querySelectorAll(".del-btn");

  allDelBtn.forEach((btn, index) => {
    btn.onclick = () => {
      // Show confirmation dialog
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",

        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
          // If confirmed, delete the booking
          Swal.fire({
            title: "Deleted!",
            text: "Booking data has been deleted.",
            icon: "success",
          });
          array.splice(index, 1);
          localStorage.setItem(key, JSON.stringify(array));
          showData(element, array, key); // Show booking data in the table
        }
      });
    };
  });
};

// update booking data
const updateFunc = (element, array, key) => {
  let allEditBtn = element.querySelectorAll(".edit-btn");
  allEditBtn.forEach((btn, index) => {
    btn.onclick = () => {
      let temp = key.split("_")[1]; // get key name
      temp == "allBookingData" ? bRegBtn.click() : inHRegBtn.click(); // click register button

      // return false;
      // bRegBtn.click();
      let allBtn =
        temp == "allBookingData"
          ? bookingForm.querySelectorAll("button")
          : inhouseForm.querySelectorAll("button"); // get all buttons in booking form

      let allInput =
        temp == "allBookingData"
          ? bookingForm.querySelectorAll("input")
          : inhouseForm.querySelectorAll("input");

      let textarea =
        temp == "allBookingData"
          ? bookingForm.querySelector("textarea")
          : inhouseForm.querySelector("textarea");

      allBtn[0].classList.add("d-none"); // hide register button
      allBtn[1].classList.remove("d-none"); // show update button
      let obj = array[index]; // get booking data at index
      allInput[0].value = obj.fullname; // fill fullname
      allInput[1].value = obj.location; // fill location
      allInput[2].value = obj.roomNo; // fill room no
      allInput[3].value = obj.totalPeople; // fill total people
      allInput[4].value = obj.CheckinDate; // fill mobile
      allInput[5].value = obj.CheckoutDate; // fill checkin date
      allInput[6].value = obj.price; // fill checkout date
      allInput[7].value = obj.mobile; // fill price
      textarea.value = obj.notice; // fill notice
      allBtn[1].onclick = () => {
        // update button onclick event

        let data = {
          notice: textarea.value,
          createAt: new Date(),
        };
        for (let el of allInput) {
          let key = el.name;
          let value = el.value;
          data[key] = value;
        }
        // console.log(data);
        array[index] = data;
        allBtn[0].classList.remove("d-none");
        allBtn[1].classList.add("d-none");
        temp == "allBookingData"
          ? bookingForm.reset("")
          : inhouseForm.reset("");

        temp == "allBookingData" ? modalCBtn[0].click() : modalCBtn[1].click(); // close modal
        localStorage.setItem(key, JSON.stringify(array));
        showData(element, array, key); // Show booking data in the table
      };
    };
  });
};

// check in and check out function
const checkInAndCheckOutFunc = (element, array, key) => {
  let allCheckInBtn = element.querySelectorAll(".checkt-btn");
  allCheckInBtn.forEach((btn, index) => {
    btn.onclick = () => {
      let temp = key.split("_")[1]; // get key name

      let data = array[index];
      array.splice(index, 1); // remove data from array
      localStorage.setItem(key, JSON.stringify(array)); // update local storage

      if (temp == "allBookingData") {
        allInHouseData.unshift(data); // add data to inhouse data array
        localStorage.setItem(
          user + "_allInHouseData",
          JSON.stringify(allInHouseData)
        ); // update inhouse data in local storage
        showData(element, array, key); // Show inhouse data in the table
        showBookingRoom();
      } else if (temp == "allArchiveData") {
        allBookingData.unshift(data); // add data to archive data array
        localStorage.setItem(
          user + "_allBookingData",
          JSON.stringify(allBookingData)
        ); // update inhouse data in local storage
        showData(element, array, key);
      } else {
        allArchiveData.unshift(data);
        localStorage.setItem(
          user + "_allArchiveData",
          JSON.stringify(allArchiveData)
        );
        showData(element, array, key);
      }
    };
  });
};

// show booking rooms

const showBookingRoom = () => {
  showBRoomsEl.innerHTML = "";
  allBookingData.forEach((item, index) => {
    showBRoomsEl.innerHTML += `
    <div class=" card text-center px-0 col-md-2">
                <div class="card-header bg-danger text-white fw-bold">
                  ${item.roomNo}
                </div>
                <div class="card-body bg-success text-white fw-bold">
                  <p>${formatDate(item.CheckinDate)}</p>
                  <p>To</p>
                  <p>${formatDate(item.CheckoutDate)}</p>
                </div>
            </div>
    `;
  });
};

showBookingRoom();

//show house rooms in or out
const showInHouesegRoom = () => {
  showInHRoomsEl.innerHTML = "";
  allInHouseData.forEach((item, index) => {
    showInHRoomsEl.innerHTML += `
    <div class=" card text-center px-0 col-md-2">
              <div class="card-header bg-danger text-white fw-bold">
                ${item.roomNo}
              </div>
              <div class="card-body ">
                <img src="${
                  item.inHouse ? "dummy.jpg" : "lock.jpg"
                }" class="w-100">
              </div>
              <div class="card-footer">
                <button class=" in-btn action-btn text-white btn">In</button>
                <button class=" out-btn action-btn text-white btn">Out</button>
              </div>
            </div>
    `;
  });
  // in room
  let allInBtn = showInHRoomsEl.querySelectorAll(".in-btn");
  allInBtn.forEach((btn, index) => {
    btn.onclick = () => {
      let data = allInHouseData[index];
      data.inHouse = true;
      allInHouseData[index] = data;
      localStorage.setItem(
        user + "_allInHouseData",
        JSON.stringify(allInHouseData)
      );
      showInHouesegRoom();
    };
  });
  // out rooms
  let allOutnBtn = showInHRoomsEl.querySelectorAll(".out-btn");
  allOutnBtn.forEach((btn, index) => {
    btn.onclick = () => {
      let data = allInHouseData[index];
      data.inHouse = false;
      allInHouseData[index] = data;
      localStorage.setItem(
        user + "_allInHouseData",
        JSON.stringify(allInHouseData)
      );
      showInHouesegRoom();
    };
  });
};
showInHouesegRoom();

// show total
const showTotal = () => {
  allTotalBtn[0].innerText = "Total Booking = " + allBookingData.length;
  allTotalBtn[1].innerText = " Total InHouse= " + allInHouseData.length;
  allTotalBtn[2].innerText = "Total Archive = " + allArchiveData.length;
};
showTotal();

// logout
logOutBtn.onclick = () => {
  logOutBtn.innerHTML = "Please wait...";
  setTimeout(() => {
    logOutBtn.innerHTML = "Logout";
    sessionStorage.removeItem("__gyan__");
    window.location = "./index.html";
  }, 3000);
};

// booking form submit event
bookingForm.onsubmit = (e) => {
  e.preventDefault();
  registrationFunc(
    bookingTextarea,
    allBInputs,
    allBookingData,
    user + "_allBookingData"
  );
  bookingForm.reset();
  modalCBtn[0].click();
  showData(bListTBody, allBookingData, user + "_allBookingData"); // Show booking data in the table
  showTotal();
  showBookingRoom();
};

// inhouse form submit event
inhouseForm.onsubmit = (e) => {
  e.preventDefault();
  registrationFunc(
    inhouseTextarea,
    allInHInput,
    allInHouseData,
    user + "_allInHouseData"
  );
  inhouseForm.reset();
  modalCBtn[1].click();
  showData(inhouseListTBody, allInHouseData, user + "_allInHouseData"); // Show inhouse data in the table
  showTotal();
  showInHouesegRoom();
};

// cashier form submit event
cashierForm.onsubmit = (e) => {
  e.preventDefault();
  registrationFunc(null, allCInputs, allCashData, user + "_allCashData");
  cashierForm.reset();
  modalCBtn[2].click();
  showCashierFun();
};

const searchFun = () => {
  let value = searchEl.value.toLowerCase();
  let tableEl = document.querySelector(".tab-content .search-pane.active");
  let tr = tableEl.querySelectorAll("tbody tr");
  for (let el of tr) {
    let srNo = el.querySelectorAll("td")[0].innerText;
    let location = el.querySelectorAll("td")[1].innerText;
    let roomNo = el.querySelectorAll("td")[2].innerText;
    let fullname = el.querySelectorAll("td")[3].innerText;
    let mobile = el.querySelectorAll("td")[7].innerText;
    let price = el.querySelectorAll("td")[8].innerText;
    if (srNo.indexOf(value) != -1) {
      el.classList.remove("d-none");
    } else if (location.toLowerCase().indexOf(value) != -1) {
      el.classList.remove("d-none");
    } else if (roomNo.toLowerCase().indexOf(value) != -1) {
      el.classList.remove("d-none");
    } else if (fullname.toLowerCase().indexOf(value) != -1) {
      el.classList.remove("d-none");
    } else if (mobile.toLowerCase().indexOf(value) != -1) {
      el.classList.remove("d-none");
    } else if (price.toLowerCase().indexOf(value) != -1) {
      el.classList.remove("d-none");
    } else {
      el.classList.add("d-none");
    }
  }
};

// search code start

searchEl.oninput = () => {
  searchFun();
};

// refreshing data in the table
for (let tab of allTabs) {
  tab.onclick = () => {
    let tmp = tab.getAttribute("href").split("#")[1]; // get tab name
    if (tmp == "booking") {
      showData(bListTBody, allBookingData, user + "_allBookingData"); // Show booking data in the table
    } else if (tmp == "inhouse") {
      showData(inhouseListTBody, allInHouseData, user + "_allInHouseData"); // Show inhouse data in the table
    } else if (tmp == "archive") {
      showData(archiveTBody, allArchiveData, user + "_allArchiveData"); // Show archive data in the table
    }
  };
}

showData(bListTBody, allBookingData, user + "_allBookingData"); // Show booking data in the table
showData(inhouseListTBody, allInHouseData, user + "_allInHouseData"); // Show inhouse data in the table
showData(archiveTBody, allArchiveData, user + "_allArchiveData"); // Show archive data in the table

// cashier button click event

const showCashierFun = () => {
  cashierTBody.innerHTML = "";
  let totalAmount = 0;
  allCashData.forEach((item, index) => {
    totalAmount += Number(item.amount);
    cashierTBody.innerHTML += `
    <tr>
        <td>${index + 1}</td>
        <td>${item.roomNo}</td>
        <td>${item.cashierName}</td>
        <td>${formatDate(item.createAt, true)}</td>
        <td>${item.amount}</td>
    </tr>`;
  });
  cashTotal.innerHTML = "<i class='fa fa-rupee'></i> " + totalAmount;
};

showCashierFun();

//all cashier archive data
const showCashierArchFun = () => {
  let totalAmount = 0;
  allCashArchData.innerHTML = "";
  allCashArchData.forEach((item, index) => {
    totalAmount += Number(item.total);
    cashierArchTBody.innerHTML += `
    <tr>
        <td>${index + 1}</td>
        <td>${item.cashierName}</td>
        <td>${formatDate(item.createdAt, true)}</td>
        <td>${item.total}</td>
    </tr>`;
  });
  cashArchTotal.innerHTML = "<i class='fa fa-rupee'></i> " + totalAmount;
};

cashBtn.onclick = () => {
  allCInputs[2].value = sessionStorage.getItem("c_name");
};
cashierBtn.onclick = () => {
  if (sessionStorage.getItem("c_name") == null) {
    let name = window.prompt("Enter your name !");
    if (name) {
      sessionStorage.setItem("c_name", name);
    } else {
      allTabs[0].classList.add("active");
      bookingTab.classList.add("active");
      cashierBtn.classList.remove("active");
      cashierTab.classList.remove("active");
    }
  } else {
    allCInputs[2].value = sessionStorage.getItem("c_name");
  }
};

closeCashierBtn.onclick = () => {
  if (allCashData.length > 0) {
    let data = {
      cashierName: sessionStorage.getItem("c_name"),
      total: cashTotal.innerText,
      createdAt: new Date(),
    };
    allCashArchData.push(data); // add data to archive data array
    allCashData = [];
    localStorage.removeItem(user + "_allCashData");
    localStorage.setItem(
      user + "_allCashArchData",
      JSON.stringify(allCashArchData)
    );
    showCashierFun();
    Swal.fire({
      title: "Closed!",
      text: "Cashier has been closed.",
      icon: "success",
    });
  } else {
    Swal.fire({
      title: "Oops!",
      text: "Cashier is empty!",
      icon: "warning",
    });
  }
};
