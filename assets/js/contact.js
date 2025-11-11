// Contact Form Validation and Submission

document.addEventListener('DOMContentLoaded', function() {
    initializeContactForm();
});

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    const formInputs = contactForm.querySelectorAll('.form-input');
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const messageField = contactForm.querySelector('#message');
    
    // Add real-time validation on blur
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateContactField(this);
        });
        
        // Clear error on input
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                clearFieldError(this);
            }
        });
    });
    
    // Add character counter for message field
    if (messageField) {
        addCharacterCounter(messageField);
    }
    
    // Handle form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleContactFormSubmit(this, submitButton);
    });
}

function addCharacterCounter(textarea) {
    const maxLength = 1000;
    const counterElement = document.createElement('div');
    counterElement.className = 'character-counter';
    counterElement.textContent = `0 / ${maxLength} characters`;
    
    textarea.parentNode.appendChild(counterElement);
    
    textarea.addEventListener('input', function() {
        const currentLength = this.value.length;
        counterElement.textContent = `${currentLength} / ${maxLength} characters`;
        
        if (currentLength > maxLength) {
            counterElement.classList.add('error');
        } else if (currentLength > maxLength * 0.9) {
            counterElement.classList.add('warning');
            counterElement.classList.remove('error');
        } else {
            counterElement.classList.remove('warning', 'error');
        }
    });
}

function validateContactField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // Clear existing error
    clearFieldError(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = getFieldLabel(field) + ' is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Name validation (minimum 2 characters, letters and spaces only)
    if (fieldName === 'name' && value) {
        if (value.length < 2) {
            isValid = false;
            errorMessage = 'Name must be at least 2 characters long';
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
            isValid = false;
            errorMessage = 'Name should contain only letters and spaces';
        }
    }
    
    // Subject validation (optional but if provided, minimum 3 characters)
    if (fieldName === 'subject' && value && value.length < 3) {
        isValid = false;
        errorMessage = 'Subject must be at least 3 characters long';
    }
    
    // Message validation (minimum 10 characters, maximum 1000)
    if (fieldName === 'message' && value) {
        if (value.length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters long';
        } else if (value.length > 1000) {
            isValid = false;
            errorMessage = 'Message must not exceed 1000 characters';
        }
    }
    
    // Display error or success
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else if (value) {
        field.classList.add('success');
    }
    
    return isValid;
}

function validateContactForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateContactField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function handleContactFormSubmit(form, submitButton) {
    // Validate all fields
    if (!validateContactForm(form)) {
        showFormMessage('Please fix the errors above before submitting.', 'error');
        return;
    }
    
    // Get form data
    const formData = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value.trim(),
        message: form.message.value.trim()
    };
    
    // Show loading state
    const originalButtonText = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Simulate successful submission
        handleFormSuccess(form, submitButton, originalButtonText);
        
        // Log form data (for demonstration)
        console.log('Form submitted:', formData);
        
        // In a real application, you would send this data to a server:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(formData)
        // })
        // .then(response => response.json())
        // .then(data => handleFormSuccess(form, submitButton, originalButtonText))
        // .catch(error => handleFormError(submitButton, originalButtonText, error));
    }, 1500);
}

function handleFormSuccess(form, submitButton, originalButtonText) {
    // Reset button
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonText;
    
    // Show success message
    showFormMessage(
        'Thank you for your message! We\'ll get back to you within 24-48 hours.',
        'success'
    );
    
    // Reset form
    form.reset();
    
    // Clear all field states
    const formInputs = form.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.classList.remove('success', 'error');
    });
    
    // Scroll to success message
    const formMessages = document.getElementById('formMessages');
    if (formMessages) {
        formMessages.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function handleFormError(submitButton, originalButtonText, error) {
    // Reset button
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonText;
    
    // Show error message
    showFormMessage(
        'Sorry, there was an error sending your message. Please try again later.',
        'error'
    );
    
    console.error('Form submission error:', error);
}

function showFieldError(field, message) {
    field.classList.add('error');
    field.classList.remove('success');
    field.setAttribute('aria-invalid', 'true');
    
    // Get the error message element by aria-describedby
    const errorId = field.getAttribute('aria-describedby');
    const errorElement = errorId ? document.getElementById(errorId) : null;
    
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearFieldError(field) {
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
    
    // Get the error message element by aria-describedby
    const errorId = field.getAttribute('aria-describedby');
    const errorElement = errorId ? document.getElementById(errorId) : null;
    
    if (errorElement) {
        errorElement.textContent = '';
    }
}

function showFormMessage(message, type) {
    const formMessages = document.getElementById('formMessages');
    if (!formMessages) return;
    
    // Clear existing messages
    formMessages.innerHTML = '';
    
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `alert alert-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    messageElement.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    formMessages.appendChild(messageElement);
    
    // Auto-remove success messages after 10 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageElement.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                messageElement.remove();
            }, 300);
        }, 10000);
    }
}

function getFieldLabel(field) {
    const label = field.parentNode.querySelector('.form-label');
    if (label) {
        return label.textContent.replace('*', '').trim();
    }
    return field.name.charAt(0).toUpperCase() + field.name.slice(1);
}

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(style);
