document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const purchaseForm = document.getElementById('purchaseForm');

    if (registerForm) {
        registerForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            const formData = new FormData(registerForm);
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();
            alert(result.message);
            if (result.success) {
                window.location.href = '/';
            }
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            const formData = new FormData(loginForm);
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();
            alert(result.message);
            if (result.success) {
                window.location.href = '/';
            }
        });
    }

    if (purchaseForm) {
        purchaseForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            const formData = new FormData(purchaseForm);
            const response = await fetch('/api/tickets/purchase', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();
            alert(result.message);
            if (result.success) {
                window.location.href = '/';
            }
        });
    }
});