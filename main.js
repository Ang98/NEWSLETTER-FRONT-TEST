const card = document.getElementById('card')
const newsletterForm = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email');
const errorMessage = document.getElementById('error-message');


const mainContent = document.getElementById('main-content');
const successScreen = document.getElementById('success-screen');
const userEmailSpan = document.getElementById('user-email');
const dismissBtn = document.getElementById('dismiss-btn');


function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

newsletterForm.addEventListener('submit', (e)=> {
    e.preventDefault();
    console.log("holaa")
    const emailValue = emailInput.value.trim();
    if (!isValidEmail(emailValue)){
        emailInput.classList.add('error');
        errorMessage.style.display='block';
    }
    else {
        emailInput.classList.remove('error');
        errorMessage.style.display='none';

        userEmailSpan.textContent = emailValue;

        mainContent.style.display='none';
        successScreen.style.display='flex';

        card.classList.add('card--success');

    }
})



dismissBtn.addEventListener('click', ()=>{
    successScreen.style.display='none';
    mainContent.style.display='flex';
    card.classList.remove('card--success');


    if (window.innerWidth < 800) {
        mainContent.style.display='block'
    }

    newsletterForm.reset();

})