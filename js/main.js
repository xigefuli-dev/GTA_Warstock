document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('grid');
    const modal = document.getElementById('purchase-modal');
    const modalBody = document.getElementById('modal-body');
    const modalFooter = document.getElementById('modal-footer');
    const closeBtn = document.querySelector('.close-btn');
    const sortBtn = document.querySelector('.sort-btn'); 

    
    if (typeof vehicleData === 'undefined' || vehicleData.length === 0) {
        grid.innerHTML = '<p style="color:#666; padding:20px;">No data found.</p>';
        return;
    }

    const formatPrice = (num) => {
        return '$' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    
    
    const processedVehicles = vehicleData.map(vehicle => {
        
        const minPrice = 1000000;
        const maxPrice = 10000000;
        const priceRange = maxPrice - minPrice;
        let hash = 0;
        for (let i = 0; i < vehicle.name.length; i++) {
            hash = vehicle.name.charCodeAt(i) + ((hash << 5) - hash);
        }
        hash = Math.abs(hash);
        const randomOffset = hash % priceRange;
        const finalPrice = minPrice + randomOffset;

        
        return {
            ...vehicle, 
            price: finalPrice,
            formattedPrice: formatPrice(finalPrice)
        };
    });

    
    
    processedVehicles.sort((a, b) => a.name.localeCompare(b.name));

    
    
    function renderGrid(dataList) {
        
        grid.innerHTML = '';

        dataList.forEach(vehicle => {
            const card = document.createElement('div');
            card.className = 'card';
            
            
            card.innerHTML = `
                <div class="card-image-container">
                    <img src="${vehicle.path}" alt="${vehicle.name}" class="card-image" loading="lazy">
                </div>
                <div class="card-info">
                    <span class="vehicle-name" title="${vehicle.name}">${vehicle.name}</span>
                    <span class="vehicle-price">${vehicle.formattedPrice}</span>
                </div>
            `;

            
            card.addEventListener('click', () => {
                openPurchaseModal(vehicle);
            });

            grid.appendChild(card);
        });
    }

    renderGrid(processedVehicles.slice(0, 120));
    let sortState = 0; 

    sortBtn.addEventListener('click', () => {
        sortState++;
        if (sortState > 2) sortState = 0; 

        if (sortState === 0) {
            
            processedVehicles.sort((a, b) => a.name.localeCompare(b.name));
            sortBtn.textContent = 'Sort by Price'; 
        } else if (sortState === 1) {
            
            processedVehicles.sort((a, b) => b.price - a.price);
            sortBtn.textContent = 'Sort by Price ▼'; 
        } else if (sortState === 2) {
            
            processedVehicles.sort((a, b) => a.price - b.price);
            sortBtn.textContent = 'Sort by Price ▲'; 
        }

        
        renderGrid(processedVehicles.slice(0, 120)); 
    });

    
    
    function openPurchaseModal(vehicle) {
        modalFooter.style.display = 'block'; 
        
        modalBody.innerHTML = `
            <img src="${vehicle.path}" class="modal-img">
            <div class="modal-title">${vehicle.name}</div>
            <div class="modal-price">${vehicle.formattedPrice}</div>
            <p class="modal-desc">
                High-grade military hardware. Standard issue for Warstock Cache & Carry clients. 
                Confirm your transaction details below. All sales are final.
            </p>
        `;

        const currentBuyBtn = document.getElementById('confirm-buy-btn');

        currentBuyBtn.onclick = function() {
            modalFooter.style.display = 'none';

            modalBody.innerHTML = `
                <div style="height:300px; display:flex; align-items:center; justify-content:center; flex-direction:column;">
                    <div class="processing-text">TRANSACTION PENDING...</div>
                    <div style="color:#666; margin-top:10px;">Contacting Maze Bank...</div>
                </div>
            `;

            setTimeout(() => {
                modalBody.innerHTML = `
                    <div class="success-message">
                        <div class="sold-stamp">SOLD</div>
                        <img src="${vehicle.path}" style="width:200px; opacity:0.6; margin:10px auto; display:block; border:1px solid #333;">
                        <div class="modal-title" style="font-size:24px; margin-top:10px;">${vehicle.name}</div>
                        <div class="thank-you" style="margin-top:15px; color:#fff;">Thank you for your purchase.</div>
                        <div style="color:#666; font-size:12px; margin-top:10px;">The vehicle has been delivered to your Pegasus concierge.</div>
                    </div>
                `;
            }, 1000); 
        };

        modal.style.display = 'flex';
    }

    const closeModal = () => {
        modal.style.display = 'none';
    };

    closeBtn.onclick = closeModal;

    window.onclick = (event) => {
        if (event.target == modal) {
            closeModal();
        }
    };
});