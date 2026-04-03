const infoPanel = document.getElementById('info-panel');
const infoName = document.getElementById('info-name');
const infoType = document.getElementById('info-type');
const infoDetails = document.getElementById('info-details');
const infoDescription = document.getElementById('info-description');
const closeBtn = document.getElementById('close-panel');

export function showInfoPanel(data) {
  infoName.textContent = data.name;
  infoType.textContent = data.type;
  infoDescription.textContent = data.description;

  infoDetails.innerHTML = '';
  if (data.facts) {
    Object.entries(data.facts).forEach(([key, value]) => {
      const item = document.createElement('div');
      item.className = 'detail-item';
      item.innerHTML = `<div class="detail-label">${key}</div><div class="detail-value">${value}</div>`;
      infoDetails.appendChild(item);
    });
  }

  infoPanel.classList.remove('hidden');
}

export function hideInfoPanel() {
  infoPanel.classList.add('hidden');
}

closeBtn.addEventListener('click', hideInfoPanel);
