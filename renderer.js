document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('close-btn').addEventListener('click', () => {
        window.electron.sendWindowControl('close')
    })

    document.getElementById('minimize-btn').addEventListener('click', () => {
        window.electron.sendWindowControl('minimize')
    })

    document.getElementById('maximize-btn').addEventListener('click', () => {
        window.electron.sendWindowControl('maximize')
    })

})