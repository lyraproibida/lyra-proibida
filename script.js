// Configurações do site
const CONFIG = {
    telegramLink: "https://t.me/LYRA_priv?text=Oi%20Lyra,%20quero%20acesso%20ao%20grupo%20exclusivo%20🔥",
    pixKey: "c0ed3039-6c64-4475-9943-0f2c2e4dc917" // SUA chave PIX real
};

// Elementos DOM
const viewCountElement = document.getElementById('view-count');
const saleCountElement = document.getElementById('sale-count');
const offerCounterElement = document.getElementById('offer-counter');
const modal = document.getElementById('payment-modal');
const closeModalBtn = document.querySelector('.close-modal');
const buyButtons = document.querySelectorAll('.buy-btn');
const copyPixBtn = document.getElementById('copy-pix-btn');
const pixKeyInput = document.getElementById('pix-key');
const telegramLink = document.getElementById('telegram-link');
const selectedPackageName = document.getElementById('selected-package-name');
const selectedPrice = document.getElementById('selected-price');
const pixConfirmation = document.getElementById('pix-confirmation');

// Sistema de estatísticas em tempo real
function updateRealTimeStats() {
    let viewers = 3156;
    let sales = 187;
    
    // Atualizar visualizações
    setInterval(() => {
        viewers += Math.floor(Math.random() * 3) + 1;
        viewCountElement.textContent = viewers.toLocaleString();
    }, 15000);
    
    // Simular compras automáticas
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% de chance
            sales += 1;
            // Notificação de nova compra
            if (Math.random() > 0.5) {
                showNewPurchaseNotification();
            }
        }
    }, 30000);
}

// Notificação de nova compra
function showNewPurchaseNotification() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(90deg, #8a2be2, #ff1493);
        color: white;
        padding: 10px 20px;
        border-radius: 10px;
        z-index: 10000;
        animation: slideIn 0.5s, fadeOut 0.5s 2.5s;
        font-weight: bold;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        font-size: 0.9rem;
    `;
    
    const names = ['João', 'Maria', 'Pedro', 'Victor', 'Carlos'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    
    notification.textContent = `🎉 ${randomName} acabou de comprar o pacote PREMIUM!`;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Contador de oferta
function startOfferCounter() {
    let timeLeft = 2 * 60 * 60 + 14 * 60 + 37; // 2h 14m 37s
    
    function updateCounter() {
        if (timeLeft <= 0) {
            offerCounterElement.textContent = "00:00:00";
            return;
        }
        
        timeLeft--;
        const hours = Math.floor(timeLeft / 3600);
        const minutes = Math.floor((timeLeft % 3600) / 60);
        const seconds = timeLeft % 60;
        
        offerCounterElement.textContent = 
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    updateCounter();
    setInterval(updateCounter, 1000);
}

// Efeitos visuais
function createVisualEffects() {
    // LEDs pulsantes
    const leds = document.querySelectorAll('.led-discreet');
    leds.forEach(led => {
        setInterval(() => {
            led.style.opacity = Math.random() * 0.4 + 0.2;
        }, Math.random() * 2000 + 1000);
    });
    
    // Morcegos flutuantes suaves
    const bats = document.querySelectorAll('.bat-decor');
    bats.forEach(bat => {
        setInterval(() => {
            bat.style.opacity = Math.random() * 0.05 + 0.05;
        }, Math.random() * 3000 + 2000);
    });
}

// Sistema de compra
buyButtons.forEach(button => {
    button.addEventListener('click', function() {
        const packageType = this.dataset.package;
        const price = this.dataset.price;
        
        // Atualizar informações no modal
        const packageCard = this.closest('.package-card');
        const packageTitle = packageCard.querySelector('h3').textContent;
        selectedPackageName.textContent = packageTitle;
        selectedPrice.textContent = price.replace('.', ',');
        
        // Mostrar opção correta baseada no preço
        const pixOption = document.getElementById('pix-option');
        const telegramOption = document.getElementById('telegram-option');
        
        if (parseFloat(price) <= 29.90) {
            pixOption.style.display = 'none';
            telegramOption.style.display = 'block';
            telegramLink.href = CONFIG.telegramLink;
        } else {
            pixOption.style.display = 'block';
            telegramOption.style.display = 'none';
            pixKeyInput.value = CONFIG.pixKey;
        }
        
        // Mostrar modal
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Efeito visual
        this.style.animation = 'pulse 0.5s';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });
});

// Fechar modal
closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Copiar chave PIX
if (copyPixBtn) {
    copyPixBtn.addEventListener('click', () => {
        pixKeyInput.select();
        pixKeyInput.setSelectionRange(0, 99999);
        
        navigator.clipboard.writeText(pixKeyInput.value).then(() => {
            const originalText = copyPixBtn.innerHTML;
            copyPixBtn.innerHTML = '<i class="fas fa-check"></i> CHAVE COPIADA!';
            copyPixBtn.style.background = 'linear-gradient(90deg, #00cc00, #00ff00)';
            
            // Mostrar confirmação
            if (pixConfirmation) {
                pixConfirmation.style.display = 'block';
            }
            
            setTimeout(() => {
                copyPixBtn.innerHTML = originalText;
                copyPixBtn.style.background = 'linear-gradient(90deg, #ff1493, #ff00ff)';
                if (pixConfirmation) {
                    pixConfirmation.style.display = 'none';
                }
            }, 2000);
        });
    });
}

// Efeito de digitação
function typeWriterEffect() {
    const texts = [
        "O que você esconde à noite agora pode ser revelado...",
        "Sua curiosidade já te prendeu... agora é só ceder..."
    ];
    
    const element = document.querySelector('.provocative-text');
    if (!element) return;
    
    const randomText = texts[Math.floor(Math.random() * texts.length)];
    let i = 0;
    const originalText = element.textContent;
    element.textContent = '';
    
    function type() {
        if (i < randomText.length) {
            element.textContent += randomText.charAt(i);
            i++;
            setTimeout(type, 50);
        } else {
            setTimeout(() => {
                element.textContent = originalText;
            }, 5000);
        }
    }
    
    type();
}

// Inicialização
function init() {
    // Inicializar estatísticas
    updateRealTimeStats();
    
    // Iniciar contador
    startOfferCounter();
    
    // Configurar efeitos visuais
    createVisualEffects();
    
    // Efeito de digitação
    setTimeout(typeWriterEffect, 1000);
    
    // Adicionar estilos CSS dinâmicos
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        /* Ajustes para mobile */
        @media (max-width: 768px) {
            .main-image-container {
                object-position: center 25%;
            }
            
            .gallery-item {
                height: 250px;
            }
            
            .package-card {
                min-width: 280px;
            }
        }
        
        @media (max-width: 480px) {
            .hero-content {
                gap: 2rem;
            }
            
            .model-presentation h2 {
                font-size: 1.8rem;
            }
            
            .provocative-text {
                font-size: 1.2rem;
            }
            
            .main-image-container {
                height: 350px;
            }
            
            .counter {
                font-size: 2rem;
                padding: 0.8rem 1.5rem;
            }
        }
    `;
    document.head.appendChild(styleSheet);
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', init);

// Suporte para navegadores antigos
if (!String.prototype.includes) {
    String.prototype.includes = function(search, start) {
        'use strict';
        if (typeof start !== 'number') {
            start = 0;
        }
        if (start + search.length > this.length) {
            return false;
        } else {
            return this.indexOf(search, start) !== -1;
        }
    };
}