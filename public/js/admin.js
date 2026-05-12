function table(rows, columns) {
  if (!rows || rows.length === 0) return '<p style="padding:16px">No records found.</p>';
  const head = columns.map((c) => `<th>${c.label}</th>`).join('');
  const body = rows.map((row) => `<tr>${columns.map((c) => `<td>${row[c.key] ?? ''}</td>`).join('')}</tr>`).join('');
  return `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

document.getElementById('loadData').addEventListener('click', async () => {
  const key = document.getElementById('adminKey').value.trim();
  const msg = document.getElementById('dashMessage');
  msg.textContent = 'Loading...';
  msg.className = 'message';
  try {
    const response = await fetch(`/api/dashboard?key=${encodeURIComponent(key)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Unable to load dashboard');
    document.getElementById('employers').innerHTML = table(data.employers, [
      { key: 'id', label: 'ID' }, { key: 'company_name', label: 'Company' }, { key: 'contact_name', label: 'Contact' }, { key: 'phone', label: 'Phone' }, { key: 'industry', label: 'Industry' }, { key: 'workers_required', label: 'Workers' }, { key: 'location', label: 'Location' }, { key: 'created_at', label: 'Created' }
    ]);
    document.getElementById('workers').innerHTML = table(data.workers, [
      { key: 'id', label: 'ID' }, { key: 'full_name', label: 'Name' }, { key: 'phone', label: 'Phone' }, { key: 'city', label: 'City' }, { key: 'category', label: 'Category' }, { key: 'experience', label: 'Experience' }, { key: 'created_at', label: 'Created' }
    ]);
    document.getElementById('contacts').innerHTML = table(data.contacts, [
      { key: 'id', label: 'ID' }, { key: 'company_name', label: 'Company' }, { key: 'contact_name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'phone', label: 'Phone' }, { key: 'message', label: 'Message' }, { key: 'created_at', label: 'Created' }
    ]);
    msg.textContent = 'Dashboard loaded.';
    msg.classList.add('success');
  } catch (error) {
    msg.textContent = error.message;
    msg.classList.add('error');
  }
});
