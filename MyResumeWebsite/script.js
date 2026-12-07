
function showMessage(model) {
    alert("You selected " + model + ". Please contact us for more information.");
}

document.getElementById("inquiryForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let model = document.getElementById("model").value;

    document.getElementById("formMessage").innerHTML =
        "Thank you " + name + "! Your inquiry for " + model +
        " has been received in this demo.";

    this.reset();
});
