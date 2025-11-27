const app = Vue.createApp({
    data: function() {
        return {
            cart: 0,
            product: 'Socks',
            description: 'These are the best socks for you right now!',
            image: 'assets/images/socks_blue.jpg',
            url: 'https://www.facebook.com',
            inStock: false,
            inventory: 0,
            onSale: true,

            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                { id: 2234, color: 'green', image: 'assets/images/socks_green.jpg' },
                { id: 2235, color: 'blue', image: 'assets/images/socks_blue.jpg' },
            ],
            sizes: ['S', 'M', 'L', 'XL', '2XL']
        }
    },
    methods:{
        addToCart() {
            this.cart +=1
        },
        updateImage(variantImage) {
            this.image = variantImage
        },
        removeCart() {
            this.cart -=1
        }
    }
})