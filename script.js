document.getElementById('btnFinalizarPedido').addEventListener('click', function() {
  
    const checkboxes = document.querySelectorAll('#formPedido input[type="checkbox"]');
    let pedidoSelecionado = false;
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            pedidoSelecionado = true;
        }
    });

    if (!pedidoSelecionado) {
        alert('Por favor, selecione pelo menos um lanche para fazer o pedido.');
        return;
    }

    const payload = '00020126330014BR.GOV.BCB.PIX0111053086270025204000053039865802BR5924EDUARDA NASCIMENTO SILVA6008ALVORADA622605222OPN6JZLkS9v8bqVyOJ4tW6304D1E4';

    document.getElementById('qrcode').innerHTML = '';
    
    new QRCode(document.getElementById('qrcode'), {
        text: payload,
        width: 128,
        height: 128,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });

});