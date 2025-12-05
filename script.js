<script>
    function handleClick(e) {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;

        console.log(email);
        console.log(phone);

        document.getElementById("email").value = "";
        document.getElementById("phone").value = "";

        if (email === "" || phone === "") {
            alert("Fill all the fields");
            return;
        }

        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
        if (!emailPattern.test(email)) {
            alert("Enter a valid email");
            return;
        }

        const phonePattern = /^\d{10}$/;
        if (!phonePattern.test(phone)) {
            alert("Enter a valid 10-digit phone number");
            return;
        }

        alert("Form submitted successfully");
    }
</script>
