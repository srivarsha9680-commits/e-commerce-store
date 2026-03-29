import { v4 as uuidv4 } from 'uuid'

let products = [
    {
        id: uuidv4(),
        name: 'AI-Powered Noise-Cancelling Headphones',
        description: 'Experience immersive sound with adaptive noise cancellation driven by artificial intelligence. Perfect for work, travel, and music lovers.',
        price: 149.99,
        image: 'https://source.unsplash.com/featured/?headphones',
        category: 'Electronics',
        stock: 65,
        rating: 4.6,
        reviews: 124,
        features: ['Adaptive AI noise cancellation', 'Bluetooth 5.2', '30h battery life'],
        tags: ['New', 'AI-Tech']
    },
    {
        id: uuidv4(),
        name: 'Smart Health Watch Pro',
        description: 'Next-gen health tracking with ECG, oxygen monitoring, and AI-driven fitness coaching in a sleek, modern design.',
        price: 229.99,
        image: 'https://source.unsplash.com/featured/?smartwatch',
        category: 'Electronics',
        stock: 45,
        rating: 4.4,
        reviews: 98,
        features: ['ECG & SpO2', 'AI fitness coach', 'Water-resistant 50m'],
        tags: ['BestSeller']
    },
    {
        id: uuidv4(),
        name: 'Ultra Fast USB-C Cable (2m)',
        description: 'Premium braided USB-C cable supporting 100W fast charging and 10Gbps data transfer, made for modern devices.',
        price: 24.99,
        image: 'https://source.unsplash.com/featured/?usb-c,cable',
        category: 'Accessories',
        stock: 150,
        rating: 4.2,
        reviews: 210,
        features: ['100W PD', '10Gbps data', 'Braided nylon'],
        tags: ['Sale']
    },
    {
        id: uuidv4(),
        name: 'ClearGuard Tempered Glass Screen Protector',
        description: 'Ultra-thin tempered glass with 9H hardness and oleophobic coating keeps your display pristine without affecting touch sensitivity.',
        price: 12.99,
        image: 'https://source.unsplash.com/featured/?screen,protector',
        category: 'Accessories',
        stock: 300,
        rating: 4.7,
        reviews: 430,
        features: ['9H hardness', 'Oleophobic coating', 'Bubble-free install'],
        tags: []
    },
    {
        id: uuidv4(),
        name: 'Solar-Powered Portable Charger',
        description: 'Eco-friendly 30000mAh power bank with solar charging and built-in LED flashlight, ideal for outdoor adventures.',
        price: 59.99,
        image: 'https://source.unsplash.com/featured/?solar,charger',
        category: 'Electronics',
        stock: 25,
        rating: 4.0,
        reviews: 67,
        features: ['Solar panel', '30,000mAh', 'LED flashlight'],
        tags: ['Outdoor']
    },
    {
        id: uuidv4(),
        name: 'Crystal Clear Phone Case',
        description: 'Slim, transparent case with shock absorption and anti-yellow coating to keep your phone looking new.',
        price: 19.99,
        image: 'https://source.unsplash.com/featured/?phone,case',
        category: 'Accessories',
        stock: 120,
        rating: 4.3,
        reviews: 152,
        features: ['Anti-yellow', 'Shock absorption', 'Ultra slim'],
        tags: []
    },
    // add a few more AI-generated items to make inventory look advanced
    {
        id: uuidv4(),
        name: 'Wireless Charging Desk Lamp',
        description: 'Multifunctional desk lamp with adjustable brightness, wireless Qi charging pad, and voice-controlled AI assistant.',
        price: 89.99,
        image: 'https://source.unsplash.com/featured/?desk,lamp',
        category: 'Home',
        stock: 40,
        rating: 4.1,
        reviews: 88,
        features: ['Qi wireless charging', 'Voice control', 'Adjustable RGB'],
        tags: ['Home']
    },
    {
        id: uuidv4(),
        name: 'Compact Smart Projector',
        description: 'Portable 720p LED projector with built-in Android OS and AI-based keystone correction for the perfect picture every time.',
        price: 179.99,
        image: 'https://source.unsplash.com/featured/?projector',
        category: 'Electronics',
        stock: 30,
        rating: 4.5,
        reviews: 54,
        features: ['Built-in Android', 'AI keystone', 'HD 720p'],
        tags: ['New']
    },
    {
        id: uuidv4(),
        name: 'Noise-Reducing Smart Earbuds',
        description: 'True wireless earbuds with AI-driven adaptive noise reduction and personalized sound profiles.',
        price: 129.99,
        image: 'https://source.unsplash.com/featured/?earbuds',
        category: 'Electronics',
        stock: 80,
        rating: 4.2,
        reviews: 190,
        features: ['Adaptive noise reduction', 'Personalized sound', '24h battery'],
        tags: ['BestSeller']
    },
    {
        id: uuidv4(),
        name: 'Ergonomic Wireless Mouse',
        description: 'Precision wireless mouse with ergonomic design, customizable buttons, and long-lasting battery for comfortable computing.',
        price: 39.99,
        image: 'https://source.unsplash.com/featured/?wireless,mouse',
        category: 'Accessories',
        stock: 200,
        rating: 4.4,
        reviews: 320,
        features: ['Ergonomic design', 'Customizable buttons', '2-year battery'],
        tags: ['Ergonomic']
    },
    {
        id: uuidv4(),
        name: '4K Webcam with Auto-Focus',
        description: 'Professional-grade webcam with 4K resolution, auto-focus, and built-in ring light for crystal-clear video calls.',
        price: 79.99,
        image: 'https://source.unsplash.com/featured/?webcam',
        category: 'Electronics',
        stock: 60,
        rating: 4.6,
        reviews: 145,
        features: ['4K resolution', 'Auto-focus', 'Built-in ring light'],
        tags: ['Professional']
    },
    {
        id: uuidv4(),
        name: 'Portable Bluetooth Speaker',
        description: 'Waterproof portable speaker with 360-degree sound, 12-hour battery, and wireless charging capability.',
        price: 49.99,
        image: 'https://source.unsplash.com/featured/?bluetooth,speaker',
        category: 'Electronics',
        stock: 90,
        rating: 4.3,
        reviews: 275,
        features: ['360° sound', 'Waterproof IPX7', 'Wireless charging'],
        tags: ['Portable']
    },
    {
        id: uuidv4(),
        name: 'Smart Home Security Camera',
        description: 'AI-powered security camera with night vision, motion detection, and cloud storage for 24/7 home monitoring.',
        price: 99.99,
        image: 'https://source.unsplash.com/featured/?security,camera',
        category: 'Home',
        stock: 35,
        rating: 4.5,
        reviews: 180,
        features: ['AI motion detection', 'Night vision', 'Cloud storage'],
        tags: ['Security']
    },
    {
        id: uuidv4(),
        name: 'Wireless Charging Pad',
        description: 'Fast wireless charging pad compatible with all Qi-enabled devices, with LED indicator and overheat protection.',
        price: 29.99,
        image: 'https://source.unsplash.com/featured/?charging,pad',
        category: 'Accessories',
        stock: 150,
        rating: 4.1,
        reviews: 220,
        features: ['Fast charging', 'Qi compatible', 'Overheat protection'],
        tags: ['Wireless']
    },
    {
        id: uuidv4(),
        name: 'Gaming Mechanical Keyboard',
        description: 'RGB backlit mechanical keyboard with customizable keys, anti-ghosting, and programmable macros for gaming enthusiasts.',
        price: 119.99,
        image: 'https://source.unsplash.com/featured/?gaming,keyboard',
        category: 'Electronics',
        stock: 50,
        rating: 4.7,
        reviews: 310,
        features: ['Mechanical switches', 'RGB lighting', 'Programmable macros'],
        tags: ['Gaming']
    },
    {
        id: uuidv4(),
        name: 'Fitness Tracker Band',
        description: 'Advanced fitness tracker with heart rate monitoring, GPS, and sleep tracking for comprehensive health insights.',
        price: 69.99,
        image: 'https://source.unsplash.com/featured/?fitness,tracker',
        category: 'Electronics',
        stock: 75,
        rating: 4.4,
        reviews: 400,
        features: ['Heart rate monitor', 'GPS tracking', 'Sleep analysis'],
        tags: ['Fitness']
    }
]

let orders = []

export const getProducts = () => products

export const getProductById = (id) => products.find(p => p.id === id)

export const createOrder = (orderData) => {
    const order = {
        id: uuidv4(),
        ...orderData,
        createdAt: new Date(),
        status: 'completed'
    }
    orders.push(order)
    return order
}

export const getOrderById = (id) => orders.find(o => o.id === id)

export const getAllOrders = () => orders
