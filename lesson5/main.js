const app = Vue.createApp({
    data: function() {
        return {
            product: 'Socks',
            description: 'These are the best socks for you right now!',
            image: 'assets/images/socks_blue.jpg',
            url: 'https://www.facebook.com',
            inStock: true,
            inventory: 9,
            onSale: true,

            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                { id: 2234, color: 'green' },
                { id: 2235, color: 'blue'}
            ],
            sizes: ['S', 'M', 'L', 'XL', '2XL']
        }
    }
})