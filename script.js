
    let balance = 5000;

    function updateBalance() {
      document.getElementById('balance').textContent = '$' + balance.toFixed(2);
    }

    function showMessage(text, type) {
      const msg = document.getElementById('message');
      msg.textContent = text;
      msg.className = 'message ' + type;
    }

    function transfer() {
      const amount = parseFloat(document.getElementById('amount').value);
      const recipient = document.getElementById('recipient').value;

      if (!recipient) {
        showMessage('Please enter recipient name', 'error');
        return;
      }
      if (amount <= 0 || isNaN(amount)) {
        showMessage('Please enter valid amount', 'error');
        return;
      }
      if (amount > balance) {
        showMessage('Insufficient funds', 'error');
        return;
      }

      balance -= amount;
      updateBalance();
      showMessage(`Transferred $${amount.toFixed(2)} to ${recipient}`, 'success');
      document.getElementById('amount').value = '';
      document.getElementById('recipient').value = '';
    }

    function withdraw() {
      const amount = parseFloat(document.getElementById('amount').value);
      if (amount <= 0 || isNaN(amount)) {
        showMessage('Please enter valid amount', 'error');
        return;
      }
      if (amount > balance) {
        showMessage('Insufficient funds', 'error');
        return;
      }
      balance -= amount;
      updateBalance();
      showMessage(`Withdrew $${amount.toFixed(2)}`, 'success');
      document.getElementById('amount').value = '';
    }

    function deposit() {
      const amount = parseFloat(document.getElementById('amount').value);
      if (amount <= 0 || isNaN(amount)) {
        showMessage('Please enter valid amount', 'error');
        return;
      }
      balance += amount;
      updateBalance();
      showMessage(`Deposited $${amount.toFixed(2)}`, 'success');
      document.getElementById('amount').value = '';
    }
