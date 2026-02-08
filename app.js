const { createApp } = Vue;
createApp({
    data() {
        return {
            buscar: '',
            estadoFiltro: 'todos',
            ordenAsc: true,
            seleccionados: [], 
            cultivos: [
                { id: 1, nombre: 'Lechuga Romana', posicion: 'Nivel A1', salud: 85, imagen: 'https://us-central1-yema-cdn.cloudfunctions.net/cdn/api/v1/yema-plm/images/view/productImage/lechuga_6fa6772e-7a03-4ea9-9d0a-9e08fd00cb19=fjpg-q80-tcrop-w688' },
                { id: 2, nombre: 'Banana', posicion: 'Nivel C2', salud: 35, imagen: 'https://png.pngtree.com/png-clipart/20220716/ourmid/pngtree-banana-yellow-fruit-banana-skewers-png-image_5944324.png' },
                { id: 3, nombre: 'Albahaca', posicion: 'Nivel B1', salud: 92, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzriM5Ejd3Qng_CVORILHhSSMNuYWYkG9FZA&s' },
                { id: 4, nombre: 'Espinaca Baby', posicion: 'Nivel A3', salud: 48, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRncxB-0MQ5M-41NnxvV6EebuZ8zNTdKpPK2g&s' },
                { id: 5, nombre: 'Chile Serrano', posicion: 'Nivel B2', salud: 75, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCfZQMSSzz6BfNiYa3Mtkde8orESmqqXuxWA&s' },
                { id: 6, nombre: 'Fresa Silvestre', posicion: 'Nivel C1', salud: 20, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBd4hHTM6RL0178RWM8th67pad7rBye-olrQ&s' }
            ]
        }
    },
    computed: {
        plantasFiltradas() {
            let filtradas = this.cultivos.filter(planta => 
                planta.nombre.toLowerCase().includes(this.buscar.toLowerCase())
            );

            if (this.estadoFiltro === 'critico') {
                filtradas = filtradas.filter(p => p.salud < 50);
            } else if (this.estadoFiltro === 'saludable') {
                filtradas = filtradas.filter(p => p.salud >= 50);
            }

            filtradas.sort((a, b) => {
                return this.ordenAsc ? a.salud - b.salud : b.salud - a.salud;
            });

            return filtradas;
        }
    },
    methods: {
        cambiarOrden() {
            this.ordenAsc = !this.ordenAsc;
        },
        prepararImpresion() {
            localStorage.setItem('cultivosReporte', JSON.stringify(this.seleccionados));
            window.open('print.html');
        }
    }
}).mount('#app');