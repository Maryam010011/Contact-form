// Contact Form Validation and Submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = document.querySelector('.btn-text');
    const btnLoading = document.querySelector('.btn-loading');
    const successMessage = document.getElementById('successMessage');

    // Validation rules
    const validationRules = {
        fullName: {
            required: true,
            minLength: 2,
            message: 'Please enter your full name (at least 2 characters)'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        subject: {
            required: true,
            minLength: 5,
            message: 'Please enter a subject (at least 5 characters)'
        },
        message: {
            required: true,
            minLength: 10,
            message: 'Please enter a message (at least 10 characters)'
        }
    };

    // Validate individual field
    function validateField(fieldName, value) {
        const rules = validationRules[fieldName];
        const errorElement = document.getElementById(fieldName + 'Error');
        const inputElement = document.getElementById(fieldName);

        // Clear previous error
        errorElement.classList.remove('show');
        inputElement.style.borderColor = '#e1e8ed';

        // Check if field is required and empty
        if (rules.required && (!value || value.trim() === '')) {
            showError(fieldName, 'This field is required');
            return false;
        }

        // Check minimum length
        if (value && rules.minLength && value.trim().length < rules.minLength) {
            showError(fieldName, rules.message);
            return false;
        }

        // Check email pattern
        if (fieldName === 'email' && value && !rules.pattern.test(value)) {
            showError(fieldName, rules.message);
            return false;
        }

        return true;
    }

    // Show error message
    function showError(fieldName, message) {
        const errorElement = document.getElementById(fieldName + 'Error');
        const inputElement = document.getElementById(fieldName);
        
        errorElement.textContent = message;
        errorElement.classList.add('show');
        inputElement.style.borderColor = '#e74c3c';
    }

    // Real-time validation on input
    Object.keys(validationRules).forEach(fieldName => {
        const input = document.getElementById(fieldName);
        input.addEventListener('blur', function() {
            validateField(fieldName, this.value);
        });

        input.addEventListener('input', function() {
            // Clear error when user starts typing
            const errorElement = document.getElementById(fieldName + 'Error');
            if (errorElement.classList.contains('show')) {
                validateField(fieldName, this.value);
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = {};
        
        // Validate all fields
        let isValid = true;
        Object.keys(validationRules).forEach(fieldName => {
            const value = formData.get(fieldName);
            if (!validateField(fieldName, value)) {
                isValid = false;
            }
            data[fieldName] = value;
        });

        // If validation passes, submit the form
        if (isValid) {
            submitForm(data);
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.error-message.show');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });

    // Submit form (simulate API call)
    function submitForm(data) {
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';

        // Simulate API call
        setTimeout(() => {
            // Hide loading state
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';

            // Hide form and show success message
            form.style.display = 'none';
            successMessage.style.display = 'block';
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Log form data (in real app, this would be sent to server)
            console.log('Form submitted successfully:', data);
            
            // Optional: Reset form after 5 seconds
            setTimeout(() => {
                form.reset();
                form.style.display = 'block';
                successMessage.style.display = 'none';
                
                // Clear any remaining error messages
                document.querySelectorAll('.error-message').forEach(error => {
                    error.classList.remove('show');
                });
                
                // Reset input border colors
                document.querySelectorAll('input, textarea').forEach(input => {
                    input.style.borderColor = '#e1e8ed';
                });
            }, 5000);
        }, 2000);
    }

    // Add smooth scrolling for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Add focus styles for better accessibility
    document.querySelectorAll('input, textarea, button').forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = 'none';
        });
    });
});

// Additional utility functions for enhanced validation
function isEmailValid(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function sanitizeInput(input) {
    return input.trim().replace(/[<>]/g, '');
}

// Reset form function for the "Send Another Message" button
function resetForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    // Hide success message and show form
    successMessage.style.display = 'none';
    form.style.display = 'block';
    
    // Reset form
    form.reset();
    
    // Clear any remaining error messages
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('show');
    });
    
    // Reset input border colors
    document.querySelectorAll('input, textarea').forEach(input => {
        input.style.borderColor = 'rgba(78, 205, 196, 0.2)';
    });
    
    // Scroll to top of form
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Export functions for potential use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isEmailValid,
        sanitizeInput,
        resetForm
    };
}


