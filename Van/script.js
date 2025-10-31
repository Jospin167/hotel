
document.addEventListener('DOMContentLoaded', function () {

    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });


    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });


    const modal = document.getElementById('modal-chambre');
    const closeModal = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');


    const chambresData = {
        standard: {
            title: "Chambre Standard",
            description: "Notre chambre standard offre tout le confort nécessaire pour un séjour agréable. Idéale pour les voyageurs en solo ou les couples.",
            amenities: ["Lit double ou deux lits simples", "Salle de bain privée", "Télévision à écran plat", "Wi-Fi gratuit", "Vue sur le jardin"],
            price: "À partir de 120€/nuit"
        },
        deluxe: {
            title: "Chambre Deluxe",
            description: "Profitez d'un espace plus généreux avec un balcon privé offrant une vue imprenable sur la mer. Parfaite pour des vacances inoubliables.",
            amenities: ["Lit king size", "Salle de bain avec baignoire", "Balcon privé", "Minibar", "Télévision à écran plat", "Wi-Fi gratuit", "Vue mer"],
            price: "À partir de 190€/nuit"
        },
        suite: {
            title: "Suite Présidentielle",
            description: "Notre suite la plus prestigieuse, avec un espace living séparé, un jacuzzi et un service personnalisé pour une expérience de luxe absolue.",
            amenities: ["Chambre séparée avec lit king size", "Salon spacieux", "Salle de bain avec jacuzzi", "Terrasse privée avec vue mer", "Service en chambre 24h/24", "Minibar approvisionné", "Télévision écran plat dans chaque pièce"],
            price: "À partir de 350€/nuit"
        }
    };


    document.querySelectorAll('.btn-details').forEach(button => {
        button.addEventListener('click', function () {
            const chambreType = this.getAttribute('data-chambre');
            const chambre = chambresData[chambreType];

            modalTitle.textContent = chambre.title;
            modalBody.innerHTML = `
                <p>${chambre.description}</p>
                <h3>Équipements:</h3>
                <ul>
                    ${chambre.amenities.map(amenity => `<li>${amenity}</li>`).join('')}
                </ul>
                <p class="price">${chambre.price}</p>
                <button class="btn-reserver-modal">Réserver cette chambre</button>
            `;

            modal.style.display = 'block';


            document.querySelector('.btn-reserver-modal').addEventListener('click', function () {
                document.getElementById('chambre-type').value = chambreType;
                document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
                modal.style.display = 'none';
            });
        });
    });


    closeModal.addEventListener('click', function () {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function (event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });


    const reservationForm = document.getElementById('form-reservation');

    reservationForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const arrivee = document.getElementById('arrivee').value;
        const depart = document.getElementById('depart').value;
        const adultes = document.getElementById('adultes').value;
        const enfants = document.getElementById('enfants').value;
        const chambreType = document.getElementById('chambre-type').value;


        if (new Date(arrivee) >= new Date(depart)) {
            alert('La date de départ doit être postérieure à la date d\'arrivée.');
            return;
        }


        const disponibilite = Math.random() > 0.3;

        if (disponibilite) {
            alert(`Félicitations! La chambre ${chambresData[chambreType].title} est disponible pour vos dates. Nous allons vous rediriger vers la page de paiement.`);

        } else {
            alert('Désolé, cette chambre n\'est pas disponible pour les dates sélectionnées. Veuillez choisir d\'autres dates ou un autre type de chambre.');
        }
    });


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });


    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);


    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(section);
    });


    document.querySelector('.btn-reserver').addEventListener('click', function () {
        document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
    });


    document.querySelector('.btn-menu').addEventListener('click', function () {
        alert('Le menu complet du restaurant sera bientôt disponible en ligne! En attendant, n\'hésitez pas à nous contacter pour plus d\'informations.');
    });


    document.querySelector('.btn-reserver-soin').addEventListener('click', function () {
        alert('Pour réserver un soin, veuillez appeler notre spa au +33 4 94 12 34 57 ou vous présenter à la réception.');
    });


    document.querySelector('.btn-info-salle').addEventListener('click', function () {
        alert('Pour plus d\'informations sur nos salles de réunion et nos tarifs, veuillez contacter notre service événementiel au +33 4 94 12 34 58.');
    });


    const today = new Date().toISOString().split('T')[0];
    document.getElementById('arrivee').min = today;

    document.getElementById('arrivee').addEventListener('change', function () {
        document.getElementById('depart').min = this.value;
    });
});