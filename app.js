// app.js — lightweight prototype logic, includes "simulated" NFC behavior.
// Note: Web NFC is not widely supported. This demo simulates NFC by user action.

const amountInput = document.getElementById('amountInput');
const presets = document.querySelectorAll('.preset');
const payBtn = document.getElementById('payBtn');
const logList = document.getElementById('logList');
const nfcModal = document.getElementById('nfcModal');
const simulateTap = document.getElementById('simulateTap');
const cancelTap = document.getElementById('cancelTap');

let lastTx = null;

function log(text){
  const li = document.createElement('li');
  li.textContent = text;
  logList.prepend(li);
}

// preset quick fill
presets.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    amountInput.value = btn.dataset.value;
  });
});

payBtn.addEventListener('click', ()=>{
  const amount = parseInt((amountInput.value||"0").replace(/\D/g,''),10);
  if(!amount || amount < 10000){
    alert('Masukkan nominal minimal Rp10.000');
    return;
  }
  // start payment flow (simulated)
  log(`Inisiasi top-up Rp${amount.toLocaleString('id')}`);
  // simulate server debit
  log('Menghubungi server: debit rekening...');
  setTimeout(()=>{
    log('Rekening didebet: berhasil. Menunggu aksi NFC untuk update kartu.');
    lastTx = {amount, status: 'waiting_nfc', id: Date.now()};
    nfcModal.hidden = false;
  }, 800);
});

cancelTap.addEventListener('click', ()=>{
  nfcModal.hidden = true;
  log('Top-up dibatalkan oleh pengguna.');
  lastTx = null;
});

simulateTap.addEventListener('click', ()=>{
  if(!lastTx){
    alert('Tidak ada transaksi yang menunggu NFC.');
    nfcModal.hidden = true;
    return;
  }
  // simulate NFC write success or failure with probabilities
  log('Mendeteksi kartu... menulis saldo ke chip...');
  nfcModal.hidden = true;
  const success = Math.random() < 0.97; // target success >98% in spec; demo uses 97%
  setTimeout(()=>{
    if(success){
      log(`Update saldo ke kartu berhasil: Rp${lastTx.amount.toLocaleString('id')}.`);
      lastTx.status = 'completed';
      alert('Top-up berhasil! Saldo kartu ter-update.');
    } else {
      log('Gagal menulis ke kartu via NFC. Memulai rollback...');
      // simulate rollback
      setTimeout(()=>{
        log('Rollback: saldo rekening dikembalikan. Hubungi layanan bila perlu.');
        alert('Gagal update kartu. Saldo dikembalikan.');
      },800);
    }
    lastTx = null;
  }, 900);
});

// Accessibility: close modal with escape
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && !nfcModal.hidden){
    nfcModal.hidden = true;
    log('Modal NFC ditutup dengan Escape');
  }
});