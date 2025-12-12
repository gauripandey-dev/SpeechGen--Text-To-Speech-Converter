// Chatbot Configuration and State
const chatbot = {
    stats: {
        totalQueries: 0,
        recognizedQueries: 0,
        responseTimes: [],
    },
    
    // Intent patterns with keywords and responses
    intents: {
        greeting: {
            patterns: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'howdy'],
            responses: [
                "Hello! How can I assist you today?",
                "Hi there! What can I help you with?",
                "Hey! I'm here to help. What do you need?"
            ]
        },
        orderTracking: {
            patterns: ['track order', 'where is my order', 'order status', 'tracking number', 'shipment', 'delivery status', 'my package', 'tracking'],
            responses: [
                "I can help you track your order! Please provide your order number (format: ORD-XXXXX).",
                "To track your order, I'll need your order number. It should look like ORD-12345."
            ],
            followUp: ['track', 'ord-', 'order number']
        },
        shipping: {
            patterns: ['shipping', 'delivery time', 'how long', 'when will i receive', 'shipping cost', 'delivery fee', 'free shipping'],
            responses: [
                "We offer several shipping options:\n• Standard (5-7 days) - $5.99\n• Express (2-3 days) - $12.99\n• Overnight - $24.99\nFree shipping on orders over $50!",
                "Shipping typically takes 5-7 business days for standard delivery. Express and overnight options are also available!"
            ]
        },
        returns: {
            patterns: ['return', 'refund', 'exchange', 'send back', 'money back', 'return policy', 'warranty'],
            responses: [
                "Our return policy allows returns within 30 days of purchase. Items must be unused and in original packaging. Would you like to initiate a return?",
                "You can return items within 30 days for a full refund. Just make sure they're in original condition. Need help starting a return?"
            ],
            actions: ['Start Return Process', 'View Return Policy', 'Exchange Item']
        },
        payment: {
            patterns: ['payment', 'credit card', 'pay', 'checkout', 'payment method', 'billing', 'invoice', 'receipt'],
            responses: [
                "We accept Visa, Mastercard, American Express, PayPal, and Apple Pay. All transactions are secure and encrypted.",
                "You can pay using major credit cards, PayPal, or digital wallets. Is there a specific payment issue you're experiencing?"
            ]
        },
        productInfo: {
            patterns: ['product', 'item', 'details', 'specifications', 'specs', 'features', 'information about', 'tell me about'],
            responses: [
                "I'd be happy to help with product information! What specific product are you interested in?",
                "Sure! Which product would you like to know more about? I can provide specifications, features, and availability."
            ]
        },
        pricing: {
            patterns: ['price', 'cost', 'how much', 'expensive', 'cheap', 'discount', 'sale', 'coupon', 'promo code'],
            responses: [
                "Prices vary by product. We also have ongoing sales and discounts! Use code SAVE10 for 10% off your first order.",
                "We offer competitive pricing and frequent promotions. Currently, new customers get 10% off with code SAVE10!"
            ]
        },
        account: {
            patterns: ['account', 'login', 'password', 'register', 'sign up', 'sign in', 'profile', 'my account'],
            responses: [
                "For account-related issues, you can:\n• Reset your password\n• Update profile information\n• View order history\nWhat would you like to do?",
                "I can help with account issues! Are you having trouble logging in, or do you need to update your information?"
            ],
            actions: ['Reset Password', 'Update Profile', 'View Orders']
        },
        availability: {
            patterns: ['in stock', 'available', 'out of stock', 'when available', 'restock', 'inventory'],
            responses: [
                "I can check product availability for you! Which item are you interested in?",
                "Let me help you check stock status. What product are you looking for?"
            ]
        },
        cancellation: {
            patterns: ['cancel order', 'cancel', 'stop order', 'cancel my order'],
            responses: [
                "I can help you cancel your order if it hasn't shipped yet. Please provide your order number.",
                "To cancel an order, I'll need your order number. Note that orders can only be cancelled before shipping."
            ]
        },
        complaint: {
            patterns: ['complaint', 'issue', 'problem', 'wrong item', 'damaged', 'defective', 'not working', 'poor quality'],
            responses: [
                "I'm sorry to hear you're having an issue. Can you describe the problem in more detail so I can help resolve it?",
                "I apologize for the inconvenience. Please tell me more about the issue, and I'll make sure we fix it for you."
            ]
        },
        contact: {
            patterns: ['contact', 'phone number', 'email', 'talk to human', 'speak to agent', 'customer service', 'support'],
            responses: [
                "You can reach our support team at:\n📞 1-800-SUPPORT\n📧 support@company.com\n🕐 Available 24/7\nWould you like me to connect you to a live agent?",
                "Our customer service team is available 24/7! Call 1-800-SUPPORT or email support@company.com. I can also transfer you to a live agent."
            ],
            actions: ['Call Support', 'Email Support', 'Live Chat']
        },
        hours: {
            patterns: ['hours', 'open', 'closed', 'business hours', 'operating hours', 'when open'],
            responses: [
                "We're available 24/7 online! Our phone support is available:\n• Mon-Fri: 8am-8pm EST\n• Sat-Sun: 9am-6pm EST",
                "Our online store is open 24/7! Customer service hours are 8am-8pm EST on weekdays and 9am-6pm EST on weekends."
            ]
        },
        location: {
            patterns: ['location', 'address', 'where are you', 'store location', 'physical store'],
            responses: [
                "We're primarily an online store, but our headquarters is at:\n123 Business St, Suite 100\nNew York, NY 10001",
                "Our main office is located in New York City. We operate online to serve customers nationwide!"
            ]
        },
        thanks: {
            patterns: ['thank', 'thanks', 'appreciate', 'helpful', 'great'],
            responses: [
                "You're welcome! Is there anything else I can help you with?",
                "Happy to help! Let me know if you need anything else.",
                "My pleasure! Feel free to ask if you have more questions."
            ]
        },
        goodbye: {
            patterns: ['bye', 'goodbye', 'see you', 'later', 'exit', 'quit'],
            responses: [
                "Goodbye! Have a great day! Feel free to return if you need more help.",
                "Thanks for chatting! Come back anytime you need assistance.",
                "Take care! We're here 24/7 whenever you need us."
            ]
        }
    }
};

// DOM Elements
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');
const suggestions = document.getElementById('suggestions');
const minimizeBtn = document.getElementById('minimizeBtn');

// Statistics Elements
const totalQueriesEl = document.getElementById('totalQueries');
const recognizedQueriesEl = document.getElementById('recognizedQueries');
const accuracyEl = document.getElementById('accuracy');
const avgTimeEl = document.getElementById('avgTime');

// Event Listeners
sendBtn.addEventListener('click', handleSendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendMessage();
});

// Suggestion chips click handler
suggestions.addEventListener('click', (e) => {
    if (e.target.classList.contains('suggestion-chip')) {
        userInput.value = e.target.textContent;
        handleSendMessage();
    }
});

// Quick action buttons handler
chatMessages.addEventListener('click', (e) => {
    if (e.target.classList.contains('action-btn')) {
        userInput.value = e.target.textContent;
        handleSendMessage();
    }
});

// Minimize button
minimizeBtn.addEventListener('click', () => {
    document.querySelector('.chatbot-wrapper').style.display = 'none';
    setTimeout(() => {
        document.querySelector('.chatbot-wrapper').style.display = 'flex';
    }, 2000);
});

// Main message handler
function handleSendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    userInput.value = '';

    // Update stats
    chatbot.stats.totalQueries++;
    updateStats();

    // Show typing indicator
    showTypingIndicator();

    // Process message and respond
    setTimeout(() => {
        const startTime = performance.now();
        const response = processMessage(message);
        const endTime = performance.now();
        
        chatbot.stats.responseTimes.push(endTime - startTime);
        
        hideTypingIndicator();
        addMessage(response.text, 'bot', response.actions);
        
        // Update suggestions based on context
        updateSuggestions(response.intent);
        
        updateStats();
    }, 1000 + Math.random() * 1000);
}

// Add message to chat
function addMessage(text, sender, actions = null) {
    // Remove welcome message if exists
    const welcomeMsg = document.querySelector('.welcome-message');
    if (welcomeMsg) welcomeMsg.remove();

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text.replace(/\n/g, '<br>');

    const timeSpan = document.createElement('span');
    timeSpan.className = 'message-time';
    timeSpan.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    contentDiv.appendChild(timeSpan);
    messageDiv.appendChild(contentDiv);

    // Add action buttons if provided
    if (actions && sender === 'bot') {
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'quick-actions';
        actions.forEach(action => {
            const btn = document.createElement('button');
            btn.className = 'action-btn';
            btn.textContent = action;
            actionsDiv.appendChild(btn);
        });
        messageDiv.appendChild(actionsDiv);
    }

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Process user message and match intent
function processMessage(message) {
    const lowerMessage = message.toLowerCase();
    let bestMatch = null;
    let highestScore = 0;

    // Check each intent
    for (const [intentName, intent] of Object.entries(chatbot.intents)) {
        let score = 0;
        
        // Check pattern matches
        for (const pattern of intent.patterns) {
            if (lowerMessage.includes(pattern)) {
                score += pattern.split(' ').length; // Weight multi-word patterns higher
            }
        }

        if (score > highestScore) {
            highestScore = score;
            bestMatch = { name: intentName, data: intent };
        }
    }

    // Determine if intent was recognized (threshold)
    const recognized = highestScore > 0;
    if (recognized) {
        chatbot.stats.recognizedQueries++;
    }

    // Return response
    if (bestMatch && recognized) {
        const response = bestMatch.data.responses[
            Math.floor(Math.random() * bestMatch.data.responses.length)
        ];
        
        return {
            text: response,
            intent: bestMatch.name,
            actions: bestMatch.data.actions || null
        };
    } else {
        // Fallback response
        return {
            text: "I'm not sure I understand. Could you rephrase that? You can ask me about orders, shipping, returns, products, or contact information.",
            intent: 'unknown',
            actions: ['Track Order', 'Return Policy', 'Contact Support']
        };
    }
}

// Typing indicator functions
function showTypingIndicator() {
    typingIndicator.classList.add('active');
}

function hideTypingIndicator() {
    typingIndicator.classList.remove('active');
}

// Update suggestion chips based on context
function updateSuggestions(lastIntent) {
    const suggestionMap = {
        greeting: ['Track my order', 'Shipping info', 'Return policy'],
        orderTracking: ['Cancel order', 'Change address', 'Contact support'],
        returns: ['Track order', 'Shipping cost', 'Payment options'],
        payment: ['Order status', 'Contact support', 'Refund status'],
        unknown: ['Track order', 'Return policy', 'Contact support'],
        default: ['View products', 'Shipping info', 'Help center']
    };

    const newSuggestions = suggestionMap[lastIntent] || suggestionMap.default;
    
    suggestions.innerHTML = '';
    newSuggestions.forEach(suggestion => {
        const chip = document.createElement('div');
        chip.className = 'suggestion-chip';
        chip.textContent = suggestion;
        suggestions.appendChild(chip);
    });
}

// Update statistics display
function updateStats() {
    totalQueriesEl.textContent = chatbot.stats.totalQueries;
    recognizedQueriesEl.textContent = chatbot.stats.recognizedQueries;
    
    const accuracy = chatbot.stats.totalQueries > 0
        ? Math.round((chatbot.stats.recognizedQueries / chatbot.stats.totalQueries) * 100)
        : 0;
    accuracyEl.textContent = accuracy + '%';
    
    const avgTime = chatbot.stats.responseTimes.length > 0
        ? Math.round(chatbot.stats.responseTimes.reduce((a, b) => a + b, 0) / chatbot.stats.responseTimes.length)
        : 0;
    avgTimeEl.textContent = avgTime + 'ms';
}

// Initialize chatbot with welcome actions
document.addEventListener('DOMContentLoaded', () => {
    // Focus input
    userInput.focus();
    
    // Simulate some initial stats for demo
    setTimeout(() => {
        const demoMessages = [
            "Hello",
            "Track my order",
            "What's your return policy?",
            "Shipping options",
            "Thanks!"
        ];
        
        // You can uncomment this to auto-demo the chatbot
        // demoMessages.forEach((msg, i) => {
        //     setTimeout(() => {
        //         userInput.value = msg;
        //         handleSendMessage();
        //     }, i * 3000);
        // });
    }, 1000);
});