$(document).ready(function() {
    // Initialize form animations and functionality
    initializeForm();
    
    // Form validation and submission
    $('#applicationForm').on('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            showSuccessModal();
        }
    });
    
    // Real-time validation and progress tracking
    setupRealTimeValidation();
    
    // Progress bar updates
    updateProgressBar();
    
    // Reset form functionality
    $('.btn-reset').on('click', function() {
        resetForm();
    });
    
    // Phone number formatting
    $('#phone').on('input', function() {
        let value = $(this).val().replace(/\D/g, '');
        if (value.length > 10) {
            value = value.substring(0, 10);
        }
        $(this).val(value);
    });
    
    // File upload validation
    $('#resume').on('change', function() {
        validateFileUpload(this);
    });
});

// Initialize form with animations
function initializeForm() {
    // Add fade-in animation to form sections
    $('.form-section').each(function(index) {
        $(this).css({
            'opacity': '0',
            'transform': 'translateY(30px)'
        }).delay(index * 200).animate({
            'opacity': '1'
        }, 600, function() {
            $(this).css('transform', 'translateY(0)');
        });
    });
    
    // Add focus animations to inputs
    $('input, textarea, select').on('focus', function() {
        $(this).addClass('pulse');
    }).on('blur', function() {
        $(this).removeClass('pulse');
    });
}

// Real-time validation setup
function setupRealTimeValidation() {
    // Email validation
    $('#email').on('blur', function() {
        validateEmail($(this));
    });
    
    // Phone validation
    $('#phone').on('blur', function() {
        validatePhone($(this));
    });
    
    // Required field validation
    $('input[required], textarea[required], select[required]').on('blur', function() {
        validateRequiredField($(this));
    });
    
    // Radio button validation
    $('input[name="gender"]').on('change', function() {
        validateRadioGroup('gender');
    });
    
    // Checkbox validation
    $('input[name="skills[]"]').on('change', function() {
        validateCheckboxGroup('skills[]');
    });
}

// Update progress bar based on completed fields
function updateProgressBar() {
    const totalFields = 9; // Total number of required fields
    let completedFields = 0;
    
    // Check each required field
    if ($('#fullName').val().trim() !== '') completedFields++;
    if ($('#email').val().trim() !== '' && isValidEmail($('#email').val())) completedFields++;
    if ($('#phone').val().trim() !== '' && isValidPhone($('#phone').val())) completedFields++;
    if ($('input[name="gender"]:checked').length > 0) completedFields++;
    if ($('#dob').val() !== '') completedFields++;
    if ($('#address').val().trim() !== '') completedFields++;
    if ($('#course').val() !== '') completedFields++;
    if ($('input[name="skills[]"]:checked').length > 0) completedFields++;
    if ($('#resume').val() !== '') completedFields++;
    
    const percentage = Math.round((completedFields / totalFields) * 100);
    
    $('#progressBar').css('width', percentage + '%');
    $('#progressText').text(percentage + '% Complete');
    
    // Update progress bar color based on completion
    if (percentage === 100) {
        $('#progressBar').css('background', 'linear-gradient(90deg, #28a745, #20c997)');
    } else if (percentage >= 75) {
        $('#progressBar').css('background', 'linear-gradient(90deg, #ffc107, #fd7e14)');
    } else {
        $('#progressBar').css('background', 'linear-gradient(90deg, #667eea, #764ba2)');
    }
}

// Bind progress updates to form changes
$(document).on('input change', 'input, textarea, select', function() {
    updateProgressBar();
});

// Email validation
function validateEmail(field) {
    const email = field.val().trim();
    const errorElement = $('#emailError');
    
    if (email === '') {
        showError(errorElement, 'Email is required');
        return false;
    } else if (!isValidEmail(email)) {
        showError(errorElement, 'Please enter a valid email address');
        return false;
    } else {
        hideError(errorElement);
        return true;
    }
}

// Phone validation
function validatePhone(field) {
    const phone = field.val().trim();
    const errorElement = $('#phoneError');
    
    if (phone === '') {
        showError(errorElement, 'Phone number is required');
        return false;
    } else if (!isValidPhone(phone)) {
        showError(errorElement, 'Please enter a valid 10-digit phone number');
        return false;
    } else {
        hideError(errorElement);
        return true;
    }
}

// Required field validation
function validateRequiredField(field) {
    const value = field.val().trim();
    const fieldName = field.attr('name');
    const errorElement = $('#' + fieldName + 'Error');
    
    if (value === '') {
        showError(errorElement, 'This field is required');
        return false;
    } else {
        hideError(errorElement);
        return true;
    }
}

// Radio group validation
function validateRadioGroup(groupName) {
    const checked = $('input[name="' + groupName + '"]:checked').length;
    const errorElement = $('#' + groupName + 'Error');
    
    if (checked === 0) {
        showError(errorElement, 'Please select an option');
        return false;
    } else {
        hideError(errorElement);
        return true;
    }
}

// Checkbox group validation
function validateCheckboxGroup(groupName) {
    const checked = $('input[name="' + groupName + '"]:checked').length;
    const errorElement = $('#' + groupName.replace('[]', '') + 'Error');
    
    if (checked === 0) {
        showError(errorElement, 'Please select at least one skill');
        return false;
    } else {
        hideError(errorElement);
        return true;
    }
}

// File upload validation
function validateFileUpload(input) {
    const file = input.files[0];
    const errorElement = $('#resumeError');
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (!file) {
        showError(errorElement, 'Please select a file');
        return false;
    }
    
    if (!allowedTypes.includes(file.type)) {
        showError(errorElement, 'Please upload a PDF or Word document');
        return false;
    }
    
    if (file.size > maxSize) {
        showError(errorElement, 'File size must be less than 5MB');
        return false;
    }
    
    hideError(errorElement);
    return true;
}

// Show error message
function showError(errorElement, message) {
    errorElement.text(message).addClass('show');
    errorElement.closest('.form-group').find('input, textarea, select').addClass('error');
}

// Hide error message
function hideError(errorElement) {
    errorElement.removeClass('show').text('');
    errorElement.closest('.form-group').find('input, textarea, select').removeClass('error');
}

// Email format validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone format validation
function isValidPhone(phone) {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
}

// Complete form validation
function validateForm() {
    let isValid = true;
    
    // Clear all previous errors
    $('.error-message').removeClass('show').text('');
    $('input, textarea, select').removeClass('error');
    
    // Validate each field
    if (!validateRequiredField($('#fullName'))) isValid = false;
    if (!validateEmail($('#email'))) isValid = false;
    if (!validatePhone($('#phone'))) isValid = false;
    if (!validateRadioGroup('gender')) isValid = false;
    if (!validateRequiredField($('#dob'))) isValid = false;
    if (!validateRequiredField($('#address'))) isValid = false;
    if (!validateRequiredField($('#course'))) isValid = false;
    if (!validateCheckboxGroup('skills[]')) isValid = false;
    if (!validateFileUpload(document.getElementById('resume'))) isValid = false;
    
    return isValid;
}

// Show success modal
function showSuccessModal() {
    $('#successModal').fadeIn(300);
    
    // Redirect after 2 seconds
    setTimeout(function() {
        $('#applicationForm')[0].submit();
    }, 2000);
}

// Reset form functionality
function resetForm() {
    // Clear all form fields
    $('#applicationForm')[0].reset();
    
    // Clear all error messages
    $('.error-message').removeClass('show').text('');
    $('input, textarea, select').removeClass('error');
    
    // Reset progress bar
    $('#progressBar').css('width', '0%');
    $('#progressText').text('0% Complete');
    $('#progressBar').css('background', 'linear-gradient(90deg, #667eea, #764ba2)');
    
    // Add reset animation
    $('.form-section').css({
        'opacity': '0.7',
        'transform': 'scale(0.98)'
    }).animate({
        'opacity': '1'
    }, 300, function() {
        $(this).css('transform', 'scale(1)');
    });
    
    // Show reset confirmation
    showToast('Form has been reset successfully!', 'info');
}

// Toast notification system
function showToast(message, type = 'success') {
    const toast = $('<div class="toast toast-' + type + '">' + message + '</div>');
    
    // Add toast styles if not already added
    if (!$('#toast-styles').length) {
        $('head').append(`
            <style id="toast-styles">
                .toast {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 15px 20px;
                    border-radius: 10px;
                    color: white;
                    font-weight: 500;
                    z-index: 10000;
                    transform: translateX(100%);
                    transition: transform 0.3s ease;
                }
                .toast-success { background: #28a745; }
                .toast-error { background: #dc3545; }
                .toast-info { background: #17a2b8; }
                .toast.show { transform: translateX(0); }
            </style>
        `);
    }
    
    $('body').append(toast);
    
    // Show toast
    setTimeout(function() {
        toast.addClass('show');
    }, 100);
    
    // Hide toast after 3 seconds
    setTimeout(function() {
        toast.removeClass('show');
        setTimeout(function() {
            toast.remove();
        }, 300);
    }, 3000);
}

// Add smooth scrolling for better UX
$('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    const target = $(this.getAttribute('href'));
    if (target.length) {
        $('html, body').animate({
            scrollTop: target.offset().top - 100
        }, 800);
    }
});

// Add loading state to submit button
$('#applicationForm').on('submit', function() {
    $('.btn-submit').html('<span class="spinner"></span> Processing...').prop('disabled', true);
});

// Add spinner styles
$('head').append(`
    <style>
        .spinner {
            display: inline-block;
            width: 16px;
            height: 16px;
            border: 2px solid #ffffff;
            border-radius: 50%;
            border-top-color: transparent;
            animation: spin 1s ease-in-out infinite;
            margin-right: 8px;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        .btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
        }
    </style>
`);

// Add input focus effects
$('input, textarea, select').on('focus', function() {
    $(this).closest('.form-group').addClass('focused');
}).on('blur', function() {
    $(this).closest('.form-group').removeClass('focused');
});

// Add focused state styles
$('head').append(`
    <style>
        .form-group.focused label {
            color: #667eea;
            transform: translateY(-2px);
            transition: all 0.3s ease;
        }
        .form-group.focused .required {
            color: #667eea;
        }
    </style>
`);

// Add form field completion indicators
$('input, textarea, select').on('input change', function() {
    const $this = $(this);
    const $group = $this.closest('.form-group');
    
    if ($this.val().trim() !== '') {
        $group.addClass('completed');
    } else {
        $group.removeClass('completed');
    }
});

// Add completion indicator styles
$('head').append(`
    <style>
        .form-group.completed label::after {
            content: '✓';
            color: #28a745;
            margin-left: 8px;
            font-weight: bold;
        }
    </style>
`);

// Keyboard navigation enhancement
$(document).on('keydown', 'input, textarea, select', function(e) {
    if (e.key === 'Enter' && !$(this).is('textarea')) {
        e.preventDefault();
        const $form = $(this).closest('form');
        const inputs = $form.find('input, textarea, select');
        const currentIndex = inputs.index(this);
        const nextInput = inputs.eq(currentIndex + 1);
        
        if (nextInput.length) {
            nextInput.focus();
        } else {
            $form.find('.btn-submit').focus();
        }
    }
});

// Add accessibility improvements
$('input[required], textarea[required], select[required]').attr('aria-required', 'true');
$('.error-message').attr('role', 'alert');

// Add form field descriptions for better UX
$('head').append(`
    <style>
        .form-group label::before {
            content: '';
            display: inline-block;
            width: 4px;
            height: 4px;
            background: #667eea;
            border-radius: 50%;
            margin-right: 8px;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .form-group.focused label::before {
            opacity: 1;
        }
    </style>
`);



