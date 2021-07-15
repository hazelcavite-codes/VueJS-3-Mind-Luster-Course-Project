const app = Vue.createApp({
    // data, functions
    // template: '<h2>I am the template</h2>'
    data() {
        return {
            url: 'https://cavitehazel.wordpress.com/',
            showBooks: true,
            books: [
                {
                    title: 'Name of the wind',
                    author: 'Patrick Rothfuss',
                    img: 'assets/stars-1.png',
                    isFav: true
                },
                {
                    title: 'The Final Empire',
                    author: 'Brandon Sanderson',
                    img: 'assets/stars-2.png',
                    isFav: false
                },
                {
                    title: 'The Way of the Kings',
                    author: 'Brandon Sanderson',
                    img: 'assets/stars-3.png',
                    isFav: true
                },
            ],
            age: 45,
            x: 0,
            y: 0
        }
    },
    methods: {
        toggleShowBooks() {
            this.showBooks = !this.showBooks
        },
        handleEvent(e, data) {
            if (data) {
                console.log(data)
            }
        },
        handleMouseMove(e) {
            this.x = e.offsetX
            this.y = e.offsetY
        }
    }
})

app.mount('#app')