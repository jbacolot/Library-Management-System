let attempts = 5;

function login(){

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let attemptsText = document.getElementById("attemptsText");
    let loginBtn = document.getElementById("loginBtn");

   
    let correctUser = "jael"; //jael
    let correctPass = "IT9_bacolot"; //IT9_bacolot

    if(user === correctUser && pass === correctPass){
        alert("Login successful!");
        window.location.href = "index.html";
    }
    else{
        attempts--;

        attemptsText.innerHTML = "Attempts left: " + attempts;

        alert("Incorrect login!");

        if(attempts === 0){
            loginBtn.disabled = true;
            alert("Login disabled. Too many attempts.");
        }
    }
}


let records = [];

function addRecord(){

    let bookId = document.getElementById("bookId").value;
    let bookTitle = document.getElementById("bookTitle").value;
    let author = document.getElementById("author").value;
    let category = document.getElementById("category").value;

    let borrowerId = document.getElementById("borrowerId").value;
    let borrowerName = document.getElementById("borrowerName").value;
    let yearLevel = document.getElementById("yearLevel").value;
    let contact = document.getElementById("contact").value;
    let dateBorrowed = document.getElementById("dateBorrowed").value;
    let returnDate = document.getElementById("returnDate").value;
    let genderRadio = document.querySelector('input[name="gender"]:checked');
    let gender = genderRadio ? genderRadio.value : "";

    if(
        bookId === "" || bookTitle === "" || author === "" || category === "" ||
        borrowerId === "" || borrowerName === "" || yearLevel === "" ||
        gender === "" || contact === "" || dateBorrowed === "" || returnDate === ""
    ){
        alert("Please complete all fields.");
        return;
    }

    let record = {
        bookId,
        bookTitle,
        author,
        category,
        borrowerId,
        borrowerName,
        yearLevel,
        gender,
        contact,
        dateBorrowed,
        returnDate
    };

    records.push(record);

    displayRecords();
    
}

function displayRecords(){

    let output = "";

    for(let i = 0; i < records.length; i++){

        output += 
             "<div class=\"book-card\">" +
                 "<strong>Book:</strong> " + records[i].bookTitle + " (" + records[i].bookId + ")<br>" +
                 "<strong>Author:</strong> " + records[i].author + "<br>" +
                 "<strong>Category:</strong> " + records[i].category + "<br>" +
                 "<strong>Borrower:</strong> " + records[i].borrowerName + " (" + records[i].borrowerId + ")<br>" +
                 "<strong>Year:</strong> " + records[i].yearLevel + "<br>" +
                 "<strong>Gender:</strong> " + records[i].gender + "<br>" +
                 "<strong>Contact:</strong> " + records[i].contact + "<br>" +
                 "<strong>Date Borrowed:</strong> " + records[i].dateBorrowed + "<br>" +
                 "<strong>Return Date:</strong> " + records[i].returnDate +
            "</div>";
    }

    document.getElementById("output").innerHTML = output;
}

function clearForm(){

    document.getElementById("bookId").value = "";
    document.getElementById("bookTitle").value = "";
    document.getElementById("author").value = "";
    document.getElementById("category").value = "";

    document.getElementById("borrowerId").value = "";
    document.getElementById("borrowerName").value = "";
    document.getElementById("yearLevel").value = "";
    document.getElementById("gender").value = "";
    document.getElementById("contact").value = "";
    document.getElementById("dateBorrowed").value = "";
    document.getElementById("returnDate").value = "";
    let radios = document.getElementsByName("gender");
    for(let i=0;i<radios.length;i++){
    radios[i].checked = false;
}
}

function clearLogin(){
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}