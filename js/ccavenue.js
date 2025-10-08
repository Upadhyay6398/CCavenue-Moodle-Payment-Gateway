/**
 * CCAvenue Payment Gateway JavaScript
 * Moodle 5.0.2 Compatible
 */

// CCAvenue payment form handling
document.addEventListener('DOMContentLoaded', function() {
    // Auto-submit payment form
    var paymentForm = document.getElementById('ccavenuepay_standard_checkout');
    if (paymentForm) {
        // Add loading state
        var submitBtn = paymentForm.querySelector('input[type="submit"]');
        if (submitBtn) {
            submitBtn.addEventListener('click', function() {
                this.value = 'Processing...';
                this.disabled = true;
            });
        }
        
        // Auto-submit form after 2 seconds
        setTimeout(function() {
            if (paymentForm) {
                paymentForm.submit();
            }
        }, 2000);
    }
    
    // Handle payment status messages
    var statusMessage = document.querySelector('.payment-status-message');
    if (statusMessage) {
        setTimeout(function() {
            statusMessage.style.display = 'none';
        }, 5000);
    }
});

// CCAvenue payment validation
function validateCCAvenuePayment() {
    var form = document.getElementById('ccavenuepay_standard_checkout');
    if (!form) return false;
    
    var requiredFields = form.querySelectorAll('input[required]');
    for (var i = 0; i < requiredFields.length; i++) {
        if (!requiredFields[i].value.trim()) {
            alert('Please fill in all required fields');
            return false;
        }
    }
    
    return true;
}

// CCAvenue error handling
function handleCCAvenueError(errorMessage) {
    console.error('CCAvenue Error:', errorMessage);
    var errorDiv = document.createElement('div');
    errorDiv.className = 'alert alert-danger';
    errorDiv.innerHTML = '<strong>Payment Error:</strong> ' + errorMessage;
    
    var container = document.querySelector('.payment-container') || document.body;
    container.insertBefore(errorDiv, container.firstChild);
    
    setTimeout(function() {
        errorDiv.remove();
    }, 5000);
}
