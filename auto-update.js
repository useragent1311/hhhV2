(function() {
    let currentVersion = null;
    const checkInterval = 10000;

    function checkVersion() {
        fetch('/version.json?t=' + new Date().getTime())
            .then(response => {
                if (!response.ok) throw new Error('Erreur réseau');
                return response.json();
            })
            .then(data => {
                if (currentVersion === null) {
                    currentVersion = data.version;
                } else if (currentVersion !== data.version) {
                    console.log('Nouvelle mise à jour détectée ! Actualisation de la page...');
                    window.location.reload(true);
                }
            })
            .catch(err => {
                console.error('Erreur lors de la vérification de la version :', err);
            });
    }

    setInterval(checkVersion, checkInterval);
    checkVersion();
})();
