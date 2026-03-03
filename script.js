let items = [];
let grandTotal = 0;

/* ================================
   ADD ITEM FUNCTION
================================ */

function addItem(){

    let particular = document.getElementById("particular").value;
    let qty = parseInt(document.getElementById("qty").value);
    let rate = parseFloat(document.getElementById("rate").value);

    if(!particular || !qty || !rate){
        alert("Please fill all item fields");
        return;
    }

    let amount = qty * rate;

    items.push({ particular, qty, rate, amount });

    grandTotal += amount;

    renderItems();

    // Clear inputs
    document.getElementById("particular").value = "";
    document.getElementById("qty").value = "";
    document.getElementById("rate").value = "";
}

/* ================================
   RENDER ITEMS IN TABLE
================================ */

function renderItems(){

    let tbody = document.getElementById("itemsBody");
    tbody.innerHTML = "";

    items.forEach((item, index) => {

        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.particular}</td>
                <td>${item.qty}</td>
                <td>${item.rate}</td>
                <td>${item.amount}</td>
            </tr>
        `;
    });

    document.getElementById("grandTotal").innerText = grandTotal;

    document.getElementById("amountWords").innerText =
        numberToWords(grandTotal).toUpperCase() + " RUPEES ONLY";
}

/* ================================
   FORM SUBMIT (GENERATE INVOICE)
================================ */

document.getElementById("invoiceForm").addEventListener("submit", function(e){

    e.preventDefault();

    let particular = document.getElementById("particular").value;
    let qty = parseInt(document.getElementById("qty").value);
    let rate = parseFloat(document.getElementById("rate").value);

    // If user did not click Add Item but filled one item
    if(items.length === 0 && particular && qty && rate){

        let amount = qty * rate;

        items.push({ particular, qty, rate, amount });
        grandTotal += amount;

        renderItems();
    }

    if(items.length === 0){
        alert("Please add at least one item");
        return;
    }

    let today = new Date().toLocaleDateString();
    let billNo = localStorage.getItem("billNumber");

    if(billNo === null){
        billNo = 1;
    } else {
        billNo = parseInt(billNo) + 1;
    }

    localStorage.setItem("billNumber", billNo);

    document.getElementById("billNo").innerText = billNo;
    document.getElementById("date").innerText = today;

    document.getElementById("showName").innerText =
        document.getElementById("name").value;

    document.getElementById("showAddress").innerText =
        document.getElementById("partyAddress").value;

    document.getElementById("showMobile").innerText =
        document.getElementById("mobile").value;

    document.querySelector(".form-box").style.display = "none";
    document.getElementById("invoice").style.display = "block";
});

/* ================================
   NUMBER TO WORDS FUNCTION
================================ */

function numberToWords(num) {

    const ones = [
        "", "One", "Two", "Three", "Four", "Five", "Six",
        "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
        "Thirteen", "Fourteen", "Fifteen", "Sixteen",
        "Seventeen", "Eighteen", "Nineteen"
    ];

    const tens = [
        "", "", "Twenty", "Thirty", "Forty", "Fifty",
        "Sixty", "Seventy", "Eighty", "Ninety"
    ];

    if (num === 0) return "Zero";

    function convert(n) {
        if (n < 20) return ones[n];
        if (n < 100)
            return tens[Math.floor(n / 10)] +
                (n % 10 ? " " + ones[n % 10] : "");
        if (n < 1000)
            return ones[Math.floor(n / 100)] + " Hundred" +
                (n % 100 ? " " + convert(n % 100) : "");
        if (n < 100000)
            return convert(Math.floor(n / 1000)) + " Thousand" +
                (n % 1000 ? " " + convert(n % 1000) : "");
        if (n < 10000000)
            return convert(Math.floor(n / 100000)) + " Lakh" +
                (n % 100000 ? " " + convert(n % 100000) : "");
        return convert(Math.floor(n / 10000000)) + " Crore" +
                (n % 10000000 ? " " + convert(n % 10000000) : "");
    }

    return convert(num);
}


/* ================================
   PDF DOWNLOAD
================================ */

function downloadPDF(){

    const element = document.getElementById("invoice");
    const button = document.getElementById("downloadBtn");

    // Hide button before generating PDF
    button.style.display = "none";

    html2pdf().set({

        margin: 10,
        filename: 'PureFlowInvoice.pdf',

        html2canvas: { 
            scale: 3,              // higher = better quality
            useCORS: true,         // required for images
            logging: false,
            scrollY: 0
        },

        jsPDF: { 
            unit: 'mm', 
            format: 'a4', 
            orientation: 'portrait'
        }

    })
    .from(element)
    .save()
    .then(() => {
        // Show button again after download
        button.style.display = "inline-block";
    });
}