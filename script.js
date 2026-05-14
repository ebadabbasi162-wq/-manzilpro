const properties = [
    {
        id: 1,
        title: "Luxury Villa in DHA Phase 6",
        type: "villa",
        listing: "sale",
        price: 125000000,
        location: "DHA Phase 6, Lahore",
        beds: 6,
        baths: 7,
        sqft: 4500,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        featured: true
    },
    {
        id: 2,
        title: "Modern Apartment in Bahria Town",
        type: "apartment",
        listing: "sale",
        price: 45000000,
        location: "Bahria Town, Lahore",
        beds: 3,
        baths: 3,
        sqft: 1800,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        featured: true
    },
    {
        id: 3,
        title: "Executive House in Gulberg",
        type: "house",
        listing: "sale",
        price: 85000000,
        location: "Gulberg III, Lahore",
        beds: 5,
        baths: 6,
        sqft: 4000,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        featured: false
    },
    {
        id: 4,
        title: "Penthouse in Clifton Karachi",
        type: "penthouse",
        listing: "rent",
        price: 550000,
        location: "Clifton, Karachi",
        beds: 4,
        baths: 4,
        sqft: 3200,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
        featured: false
    },
    {
        id: 5,
        title: "Branded Villa in F-7 Sector",
        type: "villa",
        listing: "sale",
        price: 95000000,
        location: "F-7/1, Islamabad",
        beds: 5,
        baths: 6,
        sqft: 3800,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
        featured: true
    },
    {
        id: 6,
        title: "Commercial Plaza in G-11",
        type: "apartment",
        listing: "rent",
        price: 350000,
        location: "G-11 Markaz, Islamabad",
        beds: 2,
        baths: 2,
        sqft: 1200,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
        featured: false
    },
    {
        id: 7,
        title: "Family House in Rawalpindi",
        type: "house",
        listing: "sale",
        price: 35000000,
        location: "Bahria Town, Rawalpindi",
        beds: 4,
        baths: 4,
        sqft: 2500,
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
        featured: false
    },
    {
        id: 8,
        title: "Luxury Penthouse in Hayatabad",
        type: "penthouse",
        listing: "rent",
        price: 250000,
        location: "Hayatabad, Peshawar",
        beds: 3,
        baths: 3,
        sqft: 2400,
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
        featured: true
    },
    {
        id: 9,
        title: "Beachfront Villa in Quetta",
        type: "villa",
        listing: "sale",
        price: 42000000,
        location: "Quetta Cantt, Quetta",
        beds: 5,
        baths: 5,
        sqft: 3500,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
        featured: false
    },
    {
        id: 10,
        title: "Modern Apartment in Faisalabad",
        type: "apartment",
        listing: "sale",
        price: 18500000,
        location: "Jinnah Colony, Faisalabad",
        beds: 3,
        baths: 2,
        sqft: 1500,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        featured: false
    },
    {
        id: 11,
        title: "Premium House in DHA Karachi",
        type: "house",
        listing: "sale",
        price: 150000000,
        location: "DHA Phase 8, Karachi",
        beds: 6,
        baths: 6,
        sqft: 5000,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        featured: true
    },
    {
        id: 12,
        title: "Penthouse Suite in Blue Area",
        type: "penthouse",
        listing: "rent",
        price: 800000,
        location: "Blue Area, Islamabad",
        beds: 4,
        baths: 4,
        sqft: 3500,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
        featured: true
    }
];

let filteredProperties = [...properties];

function formatPrice(price, listing) {
    if (listing === 'rent') {
        return 'Rs. ' + price.toLocaleString() + '/mo';
    }
    return 'Rs. ' + price.toLocaleString();
}

function createPropertyCard(property) {
    const price = formatPrice(property.price, property.listing);
    const listingBadge = property.listing === 'sale' ? 'Sale' : 'Rent';
    const listingClass = property.listing === 'sale' ? 'sale' : 'rent';

    return `
        <div class="property-card" data-type="${property.type}" data-listing="${property.listing}" data-price="${property.price}" data-beds="${property.beds}">
            <div class="property-image">
                <img src="${property.image}" alt="${property.title}" loading="lazy">
                <div class="property-badges">
                    <span class="property-badge ${listingClass}">${listingBadge}</span>
                    ${property.featured ? '<span class="property-badge featured">Featured</span>' : ''}
                </div>
                <button class="tour-btn" onclick="openVirtualTour('${property.title}')" title="360° Virtual Tour">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                        <path d="M2 12h20"/>
                    </svg>
                    <span>360° Tour</span>
                </button>
            </div>
            <div class="property-info">
                <div class="property-price">${price}</div>
                <h3 class="property-title">${property.title}</h3>
                <div class="property-location">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                    </svg>
                    ${property.location}
                </div>
                <div class="property-features">
                    <div class="property-feature">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                            <polyline points="9 22 9 12 15 12 15 22"/>
                        </svg>
                        ${property.beds} Beds
                    </div>
                    <div class="property-feature">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 6l3 3-3 3"/>
                            <path d="M14 6h3v12"/>
                        </svg>
                        ${property.baths} Baths
                    </div>
                    <div class="property-feature">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        </svg>
                        ${property.sqft.toLocaleString()} sqft
                    </div>
                </div>
            </div>
            <button class="btn btn-outline">View Details</button>
        </div>
    `;
}

function renderProperties(props) {
    const grid = document.getElementById('propertiesGrid');
    const noResults = document.getElementById('noResults');

    if (props.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    grid.innerHTML = props.map(createPropertyCard).join('');
}

function applyFilters() {
    const typeFilter = document.getElementById('filterType').value;
    const listingFilter = document.getElementById('filterListing').value;
    const priceFilter = document.getElementById('filterPrice').value;
    const bedsFilter = document.getElementById('filterBedrooms').value;

    filteredProperties = properties.filter(property => {
        if (typeFilter !== 'all' && property.type !== typeFilter) return false;

        if (listingFilter !== 'all' && property.listing !== listingFilter) return false;

        if (bedsFilter !== 'all') {
            const minBeds = parseInt(bedsFilter);
            if (property.beds < minBeds) return false;
        }

        if (priceFilter !== 'all') {
            const [min, max] = priceFilter.split('-').map(Number);
            if (property.price < min || property.price > max) return false;
        }

        return true;
    });

    renderProperties(filteredProperties);
    showToast(`${filteredProperties.length} properties found`);
}

function applyHeroSearch() {
    const location = document.getElementById('heroLocation').value.toLowerCase();
    const type = document.getElementById('heroType').value;
    const price = document.getElementById('heroPrice').value;

    filteredProperties = properties.filter(property => {
        if (location && !property.location.toLowerCase().includes(location) && !property.title.toLowerCase().includes(location)) {
            return false;
        }

        if (type && property.type !== type) return false;

        if (price) {
            const [min, max] = price.split('-').map(Number);
            if (property.price < min || property.price > max) return false;
        }

        return true;
    });

    renderProperties(filteredProperties);

    document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });

    if (filteredProperties.length > 0) {
        showToast(`${filteredProperties.length} properties found`);
    } else {
        showToast('No properties match your search', true);
    }
}

function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.className = 'toast' + (isError ? ' error' : '');
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !phone || !message) {
        showToast('Please fill in all fields', true);
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email', true);
        return;
    }

    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    if (!phoneRegex.test(phone)) {
        showToast('Please enter a valid phone number', true);
        return;
    }

    showToast('Message sent successfully! We\'ll contact you soon.');

    this.reset();
});

document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value.trim();

    if (!email) {
        showToast('Please enter your email', true);
        return;
    }

    showToast('Successfully subscribed to newsletter!');
    this.reset();
});

const header = document.getElementById('header');
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', function() {
    nav.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        nav.classList.remove('active');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

renderProperties(properties);

function calculateMortgage() {
    const propertyPrice = parseFloat(document.getElementById('propertyPrice').value);
    const downPayment = parseFloat(document.getElementById('downPayment').value);
    const annualRate = parseFloat(document.getElementById('interestRate').value);
    const years = parseInt(document.getElementById('loanTerm').value);

    if (isNaN(propertyPrice) || isNaN(downPayment) || isNaN(annualRate) || isNaN(years)) {
        showToast('Please fill in all fields correctly', true);
        return;
    }

    if (downPayment >= propertyPrice) {
        showToast('Down payment cannot exceed property price', true);
        return;
    }

    const principal = propertyPrice - downPayment;
    const monthlyRate = annualRate / 100 / 12;
    const totalPayments = years * 12;

    let monthlyPayment;
    if (monthlyRate === 0) {
        monthlyPayment = principal / totalPayments;
    } else {
        monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    }

    const totalPayment = monthlyPayment * totalPayments;
    const totalInterest = totalPayment - principal;

    document.getElementById('monthlyPayment').textContent = 'Rs. ' + Math.round(monthlyPayment).toLocaleString();
    document.getElementById('loanAmount').textContent = 'Rs. ' + principal.toLocaleString();
    document.getElementById('totalInterest').textContent = 'Rs. ' + Math.round(totalInterest).toLocaleString();
    document.getElementById('totalPayment').textContent = 'Rs. ' + Math.round(totalPayment).toLocaleString();
}

function openVirtualTour(propertyTitle) {
    const modal = document.getElementById('virtualTourModal');
    document.getElementById('tourPropertyTitle').textContent = propertyTitle;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVirtualTour() {
    const modal = document.getElementById('virtualTourModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function scheduleVisit() {
    closeVirtualTour();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    showToast('Please fill out the contact form to schedule a visit');
}

document.getElementById('virtualTourModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeVirtualTour();
    }
});

const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotMessages = document.getElementById('chatbotMessages');

chatbotToggle.addEventListener('click', () => {
    chatbotContainer.classList.add('active');
    chatbotInput.focus();
});

chatbotClose.addEventListener('click', () => {
    chatbotContainer.classList.remove('active');
});

function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${isUser ? 'user' : 'bot'}`;
    messageDiv.innerHTML = `
        <div class="chatbot-message-content">
            <p>${content}</p>
        </div>
    `;
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chatbot-message bot';
    typingDiv.id = 'chatbotTyping';
    typingDiv.innerHTML = `
        <div class="chatbot-typing">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatbotMessages.appendChild(typingDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function hideTyping() {
    const typing = document.getElementById('chatbotTyping');
    if (typing) typing.remove();
}

async function sendToMinimax(message) {
    try {
        const response = await fetch('https://api.minimaxi.chat/v1', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer sk-gdD0EPEJNKp3IUm973vytWngirrMJDgZMp0zOQkeTJKJiH74tzJMAoLRmvjSnvcZ'
            },
            body: JSON.stringify({
                model: 'MiniMax-M1',
                messages: [
                    {
                        role: 'system',
                        content: `You are a helpful real estate assistant for Anas Raja - Pakistan's premier real estate expert. You help users with property queries in Pakistan, including Lahore, Karachi, Islamabad, Rawalpindi, Peshawar, Quetta, and Faisalabad. You can respond in both English and Roman Urdu (Romanized Urdu/Hindi). Be friendly, professional, and concise. If the user asks about specific properties, guide them to use the search filters on the website. If they want to contact, direct them to the contact form. Contact: 03449011254, Email: anasraja824@gmail.com. All prices are in Pakistani Rupees (PKR).`
                    },
                    {
                        role: 'user',
                        content: message
                    }
                ],
                temperature: 0.7,
                max_tokens: 500
            })
        });

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('Minimax API error:', error);
        return getFallbackResponse(message);
    }
}

function getFallbackResponse(message) {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('property') || lowerMessage.includes('ghar') || lowerMessage.includes('plot') || lowerMessage.includes('house')) {
        return "Mere paas website par different properties hain - houses, apartments, villas, aur penthouses. Lahore, Karachi, Islamabad mein locations available hain. Aap search filters use karke apni requirement ke mutabiq properties find kar sakte hain. Kis type ki property chahiye? Sale ya rent?";
    }
    if (lowerMessage.includes('price') || lowerMessage.includes('rate') || lowerMessage.includes('qimat') || lowerMessage.includes('cost')) {
        return "Properties ki prices location, type, aur size par depend karti hain. Humare paas Rs. 18.5 Million se le kar Rs. 125 Million tak properties hain. Aap filter use karke price range select kar sakte hain.";
    }
    if (lowerMessage.includes('contact') || lowerMessage.includes('call') || lowerMessage.includes('touch') || lowerMessage.includes('sambhavna')) {
        return "Aap humse contact kar sakte hain:\n\n📞 Phone: 03449011254\n📧 Email: anasraja824@gmail.com\n📍 Address: DHA, Lahore, Pakistan\n\nYa phir aap contact form bhi use kar sakte hain!";
    }
    if (lowerMessage.includes('location') || lowerMessage.includes('area') || lowerMessage.includes('jagah') || lowerMessage.includes('seh')) {
        return "Humari properties different locations mein hain - Lahore (DHA, Bahria Town, Gulberg), Karachi (Clifton), Islamabad (F-7, G-11), Rawalpindi, Peshawar, Quetta, Faisalabad. Aap search box mein location enter karke properties find kar sakte hain.";
    }
    if (lowerMessage.includes('rent') || lowerMessage.includes('lease') || lowerMessage.includes('kiraya')) {
        return "Rent ke liye humare paas apartments aur penthouses available hain. Monthly rent Rs. 250,000 se Rs. 800,000 tak hai. Filters mein 'For Rent' select karke sab rental properties dekh sakte hain.";
    }
    if (lowerMessage.includes('buy') || lowerMessage.includes('purchase') || lowerMessage.includes('kharidna')) {
        return "Humari properties for sale hain - houses, villas, apartments, aur penthouses. Prices Rs. 18.5 Million se Rs. 125 Million tak hain. Aap 'For Sale' filter use karke properties browse kar sakte hain.";
    }
    if (lowerMessage.includes('bedroom') || lowerMessage.includes('room') || lowerMessage.includes('kamra')) {
        return "Humare paas 2 se 6 bedrooms tak properties available hain. Aap filter mein bedrooms select karke apni requirement ke mutabiq dekh sakte hain.";
    }
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('assalam') || lowerMessage.includes('salam')) {
        return "Assalamu Alaikum! 👋 Welcome to ManzilPro! Main aapki property queries mein madad kar sakta hoon. Kaise main aapki help kar sakta hoon?";
    }
    if (lowerMessage.includes('thank') || lowerMessage.includes('shukriya') || lowerMessage.includes('thanks')) {
        return "You're welcome! 🙏 Koi aur sawaal hai to zaroor poochhain!";
    }
    if (lowerMessage.includes('help') || lowerMessage.includes('madad') || lowerMessage.includes('sahayata')) {
        return "Main aapko inn cheezon mein help kar sakta hoon:\n\n🏠 Properties ke baare mein jaanna\n💰 Prices aur availability\n📍 Locations ke baare mein (Lahore, Karachi, Islamabad)\n📞 Contact information\n🔍 Property search mein madad\n\nKya aapko koi specific cheez chahiye?";
    }

    return "Shukriya aapke message ke liye! 🎉 Main aapki property-related queries mein madad kar sakta hoon. Aap properties ke baare mein poochh sakte hain, prices jaanna chahte hain, ya koi bhi sawaal hai to zaroor batayein!";
}

async function handleUserMessage() {
    const message = chatbotInput.value.trim();
    if (!message) return;

    addMessage(message, true);
    chatbotInput.value = '';

    showTyping();

    try {
        const response = await sendToMinimax(message);
        hideTyping();
        addMessage(response, false);
    } catch (error) {
        hideTyping();
        addMessage(getFallbackResponse(message), false);
    }
}

chatbotSend.addEventListener('click', handleUserMessage);

chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleUserMessage();
    }
});