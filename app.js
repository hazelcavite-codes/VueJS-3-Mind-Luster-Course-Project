const app = Vue.createApp({
    // data, functions
    // template: '<h2>I am the template</h2>'
    data() {
        return {
            url: 'https://cavitehazel.wordpress.com/',
            showBooks: true,
            books: [
                {
                    id: 1,
                    title: 'Name of the wind',
                    author: 'Patrick Rothfuss',
                    img: 'assets/stars-1.png',
                    isFav: true
                },
                {
                    id: 2,
                    title: 'The Final Empire',
                    author: 'Brandon Sanderson',
                    img: 'assets/stars-2.png',
                    isFav: false
                },
                {
                    id: 3,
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
        toggleFavBook(ndx, isfav) {
            this.books[ndx].isFav = !isfav
        },
        handleEvent(e, data) {
            if (data) {
                console.log(data)
            }
        },
        handleMouseMove(e) {
            this.x = e.offsetX
            this.y = e.offsetY
        },
    },
    computed: {
        filteredBooks() {
            return this.books.filter((book) => book.isFav)
        }
    }
})

app.mount('#app')