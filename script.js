let currentStep = 1;
let total = 0;

const bikeImages = {
  explorer1: {
    green: {
      black: 'pics/explorer1 greenBlack.jpg',
      brown: 'pics/explorer1 greenBrown.jpg'
    },
    grey: {
      black: 'pics/explorer1 greyBlack.jpg'
    }
  },
  explorer2: {
    green: {
      black: 'pics/explorer2 greenBlack.jpg'
    },
    grey: {
      black: 'pics/explorer2 greyBlack.jpg',
      brown: 'pics/explorer2 greyBrown.jpg'
    }
  }
};

const selectedBikeConfig = {
  bike: 'explorer1',
  frame: 'grey',
  interior: 'black'
};


window.addEventListener('DOMContentLoaded', function() {
  const selectedMotorcycle =
    document.querySelector('#step1 .option-card.selected') ||
    document.querySelector('#step1 .option-card');

  if(selectedMotorcycle) {
    selectOption(
      selectedMotorcycle,
      parseFloat(selectedMotorcycle.dataset.price) || 0,
      null,
      'motorcycle'
    );
  } else {
    updateConfiguredBikeImage();
  }
});

function updateConfiguredBikeImage() {
  const bikeImage = document.getElementById('bikeImage');
  if (!bikeImage) {
    return;
  }

  const bikeOptions = bikeImages[selectedBikeConfig.bike];
  const frameOptions = bikeOptions?.[selectedBikeConfig.frame];
  const selectedImage =
    frameOptions?.[selectedBikeConfig.interior] ||
    frameOptions?.black ||
    bikeOptions?.grey?.black ||
    bikeOptions?.grey?.brown ||
    bikeOptions?.green?.black;

  if (selectedImage) {
    bikeImage.src = selectedImage;
  }
}

function scrollToStepTop() {
  const stepContent = document.querySelector('.step-content');
  if(stepContent) {
    stepContent.scrollTop = 0;
  }
}

function nextStep() {
  if(currentStep < 4){
    document.getElementById("step"+currentStep).classList.remove("active-step");
    document.getElementById("s"+currentStep).classList.remove("active");

    currentStep++;

    document.getElementById("step"+currentStep).classList.add("active-step");
    document.getElementById("s"+currentStep).classList.add("active");
  }

  if(currentStep == 4){
    document.querySelector(".next-btn").style.display = "none";
    document.querySelector(".cart-btn").style.display = "block";
    populateSummary();
  }

  if(currentStep > 1){
    document.querySelector(".prev-btn").style.display = "block";
  }

  scrollToStepTop();
}

function prevStep() {
  if(currentStep > 1){
    document.getElementById("step"+currentStep).classList.remove("active-step");
    document.getElementById("s"+currentStep).classList.remove("active");

    currentStep--;

    document.getElementById("step"+currentStep).classList.add("active-step");
    document.getElementById("s"+currentStep).classList.add("active");
  }

  if(currentStep < 4){
    document.querySelector(".next-btn").style.display = "block";
    document.querySelector(".cart-btn").style.display = "none";
  }

  if(currentStep == 1){
    document.querySelector(".prev-btn").style.display = "none";
  }

  scrollToStepTop();
}

function goToStep(stepNum) {
  if(stepNum >= 1 && stepNum <= 4) {
    document.getElementById("step"+currentStep).classList.remove("active-step");
    document.getElementById("s"+currentStep).classList.remove("active");

    currentStep = stepNum;

    document.getElementById("step"+currentStep).classList.add("active-step");
    document.getElementById("s"+currentStep).classList.add("active");

    if(currentStep == 4){
      document.querySelector(".next-btn").style.display = "none";
      document.querySelector(".cart-btn").style.display = "block";
      populateSummary();
    } else {
      document.querySelector(".next-btn").style.display = "block";
      document.querySelector(".cart-btn").style.display = "none";
    }

    if(currentStep == 1){
      document.querySelector(".prev-btn").style.display = "none";
    } else {
      document.querySelector(".prev-btn").style.display = "block";
    }

    scrollToStepTop();
  }
}

function toggleAccessory(el, price = 0) {
  el.classList.toggle('selected');
  const symbol = el.querySelector('.accessory-symbol');
  if (el.classList.contains('selected')) {
    symbol.textContent = '−';
  } else {
    symbol.textContent = '+';
  }
  calculateTotal();
}

function selectOption(el, price = 0, image = null, group = '', multi = false) {
  const groupName = group || el.dataset.group || '';
  if (groupName) {
    el.dataset.group = groupName;
  }

  if (groupName === 'motorcycle' && el.dataset.bike) {
    selectedBikeConfig.bike = el.dataset.bike;
  }

  if (price !== null) {
    el.dataset.price = price;
  }

  if (multi) {
    el.classList.toggle('selected');
  } else if (groupName) {
    document.querySelectorAll(`.option-card[data-group="${groupName}"]`).forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
  } else {
    let parent = el.parentElement;
    let cards = parent.querySelectorAll('.option-card');
    cards.forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
  }

  if (!image) {
    let imgEl = el.querySelector('img');
    if (imgEl) {
      image = imgEl.src;
    }
  }

  if (image) {
    document.getElementById('bikeImage').src = image;
  }

  if (groupName !== 'motorcycle') {
    updateConfiguredBikeImage();
  }

  calculateTotal();
}

function calculateTotal() {
  let total = 0;

  document.querySelectorAll('.option-card.selected[data-price]').forEach(card => {
    total += parseFloat(card.dataset.price) || 0;
  });

  document.getElementById('finalPrice').innerText = total.toLocaleString('en-IN');
  const footerPrice = document.getElementById('footerPrice');
  if (footerPrice) {
    footerPrice.innerText = total.toLocaleString('en-IN');
  }
  return total;
}

function populateSummary() {
  const summaryItems = document.getElementById('summaryItems');
  summaryItems.innerHTML = '';
  
  const items = document.querySelectorAll('.option-card.selected');
  
  items.forEach(item => {
    const name = item.querySelector('.model-name')?.innerText || 
                 item.querySelector('.accessory-name')?.innerText || 
                 item.querySelector('.battery-card')?.innerText || 
                 'Item';
    const price = parseFloat(item.dataset.price) || 0;
    
    const itemDiv = document.createElement('div');
    itemDiv.className = 'summary-item';
    itemDiv.innerHTML = `<span>${name}</span><span>₹${price.toLocaleString('en-IN')}</span>`;
    summaryItems.appendChild(itemDiv);
  });
}

function updatePrice(amount) {
  calculateTotal();
}



function selectColor(el, group) {
  const parent = el.parentElement;
  const cards = parent.querySelectorAll('.color-card');

  cards.forEach(card => card.classList.remove('active'));
  el.classList.add('active');

  if (selectedBikeConfig[group] !== undefined && el.dataset.color) {
    selectedBikeConfig[group] = el.dataset.color;
    updateConfiguredBikeImage();
  }
}
