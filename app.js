// PWA Install Prompt Logic
let deferredPrompt;

if ('serviceWorker' in navigator) {
    // navigator.serviceWorker.register('service-worker.js')
    //     .then(reg => console.log('SW registered:', reg.scope))
    //     .catch(err => console.error('SW registration failed:', err));

    // In your main JavaScript, after registering the service worker:
    navigator.serviceWorker.register('service-worker.js')
    .then(registration => {
        registration.addEventListener('updatefound', () => {
        const installingWorker = registration.installing;
        installingWorker.onstatechange = () => {
            if (installingWorker.state === 'installed') {
            if (navigator.serviceWorker.controller) {
                // A new update is available
                console.log('New content is available; please refresh.');
                // You could display a UI notification here to prompt the user to refresh
            } else {
                // Content is cached and will be available offline
                console.log('Content is now cached and will be available offline.');
                }
            }
        };
        });
        console.log('added');
    })

    .catch(error => {
        console.error('Error during service worker registration:', error);
    });

    let refreshing;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        window.location.reload(); // Force a page reload to use the new service worker
        refreshing = true;
    });
}

window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later
    deferredPrompt = e;
    // Show the install button
    showInstallButton();
});

function showInstallButton() {
    const installButton = document.getElementById('installButton');
    if (installButton) {
        installButton.style.display = 'block';
    }
}

function hideInstallButton() {
    const installButton = document.getElementById('installButton');
    if (installButton) {
        installButton.style.display = 'none';
    }
}

async function installPWA() {
    if (!deferredPrompt) return;

    // Show the install prompt
    deferredPrompt.prompt();
    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    // Reset the deferred prompt variable
    deferredPrompt = null;
    // Hide the install button
    hideInstallButton();

    if (outcome === 'accepted') {
        console.log('User accepted the install prompt');
    } else {
        console.log('User dismissed the install prompt');
    }
}

// Check if already installed
window.addEventListener('appinstalled', (e) => {
    console.log('PWA was installed');
    hideInstallButton();
});