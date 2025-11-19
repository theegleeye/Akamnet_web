// script.js
function sendMail() {
    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const company = document.getElementById("company").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;
    
    // Prepare parameters for EmailJS - Include ALL fields
    const templateParams = {
        from_name: name,
        from_email: email,
        company: company || 'Not provided',
        service: service || 'Not specified',
        message: message,
        subject: `New Contact Form Submission from ${name}`,
        // Additional fields for better formatting
        full_name: name,
        email_address: email,
        company_name: company,
        service_interested: service,
        user_message: message
    };
    
    // Send email using EmailJS
    emailjs.send("service_36oa1ic", "template_hpwxrxr", templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            alert("Email Sent Successfully!");
        }, function(error) {
            console.log('FAILED...', error);
            alert("Failed to send email. Please try again later.");
        });
}