const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    let valid = true;
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const prodi = document.getElementById("prodi").value;
    const dokumen = document.getElementById("dokumen").files.length;
    const agreement = document.getElementById("agreement").checked;
    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );
    document.querySelectorAll(".error-message").forEach(function(error) {
        error.style.display = "none";
    });
    document.getElementById("successMessage").style.display = "none";
    if (nama === "") {
        document.getElementById("namaError").style.display = "block";
        valid = false;
    }
    if (email === "") {
        document.getElementById("emailError").style.display = "block";
        valid = false;
    }
    if (telepon === "") {
        document.getElementById("teleponError").style.display = "block";
        valid = false;
    }
    if (!gender) {
        document.getElementById("genderError").style.display = "block";
        valid = false;
    }
    if (prodi === "") {
        document.getElementById("prodiError").style.display = "block";
        valid = false;
    }
    if (dokumen === 0) {
        document.getElementById("fileError").style.display = "block";
        valid = false;
    }
    if (!agreement) {
        document.getElementById("agreementError").style.display = "block";
        valid = false;
    }
    if (valid) {
        document.getElementById("successMessage").style.display = "block";
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
        form.reset();
    }
});