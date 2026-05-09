
// 1. PARTIE JQUERY 

$(document).ready(function() {
    
    // Animation "À propos"
    $(".about p").hide().fadeIn(2000);

    // Zoom Photo au hover
    $(".profile-img").hover(function(){
        $(this).css({"transform": "scale(1.1)", "transition": "0.3s"});
    }, function(){
        $(this).css("transform", "scale(1.0)");
    });

    // ACCORDÉON FORMATION 
    $('.accordion-header').on('click', function() {
        const content = $(this).next('.accordion-content');
        $('.accordion-content').not(content).slideUp(400); // Khbi l-ekhrin
        content.stop().slideToggle(400); // Toggle hada
    });

    // Animation Compétences au Scroll
    $(window).on('scroll', function() {
        var skillsSection = $('#skills');
        if (skillsSection.length) {
            var hT = skillsSection.offset().top,
                hH = skillsSection.outerHeight(),
                wH = $(window).height(),
                wS = $(this).scrollTop();
            
            if (wS > (hT + hH - wH - 100)){
                $('.progress').each(function(){
                    if ($(this).width() == 0) { 
                        $(this).animate({
                            width: $(this).attr('data-width')
                        }, 2000);
                    }
                });
            }
        }
    });
});

// Validation du Formulaire Contact
$('#contactForm').on('submit', function(e) {
    e.preventDefault(); 

    let name = $('#name').val().trim();
    let email = $('#email').val().trim();
    let message = $('#message').val().trim();
    let status = $('#msg-status');

    
    if (name === "" || email === "" || message === "") {
        status.text("Veuillez remplir tous les champs.").css("color", "red").fadeIn();
    } else if (!email.includes("@") || !email.includes(".")) {
        status.text("Veuillez entrer un email valide.").css("color", "red").fadeIn();
    } else {
        
        status.text("Merci " + name + ", votre message a été envoyé avec succès !").css("color", "green").fadeIn();
        
        setTimeout(function() {
            $('#contactForm')[0].reset();
            status.fadeOut();
        }, 3000);
    }
});

// 2. PARTIE REACT (SECTION PROJETS)


const ProjectCard = ({ title, description, tech, link }) => {
    return (
        <div className="project-card">
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="tech-tags">
                {tech.map(t => <span key={t} className="badge">{t}</span>)}
            </div>
            <a href={link} target="_blank" rel="noreferrer">Voir le code</a>
        </div>
    );
};

const ProjectsApp = () => {
    const data = [
        { 
            title: "Application de Jeu (C++)", 
            description: "Développement d'un jeu interactif en utilisant les concepts de la programmation orientée objet.", 
            tech: ["C++", "POO"], 
            link: "https://github.com/chaimae3614-cpu/MonJeuCpp.git" 
        },
        { 
            title: "DeliciousFood (Projet de groupe)", 
            description: "Site vitrine pour un restaurant réalisé en collaboration. Participation à l'intégration HTML/CSS.", 
            tech: ["HTML5", "CSS3"], 
            link: "https://ezzaitounihiba681-cell.github.io/mini-projet/"
        },
        { 
            title: "CV Interactif (Ce projet)", 
            description: "Création d'un portfolio dynamique avec gestion du DOM via jQuery et composants React.", 
            tech: [ "HTML/CSS","ReactJS", "jQuery"], 
            link: "#" 
        }
    ];

    return (
        <div className="projects-grid">
            {data.map((p, idx) => <ProjectCard key={idx} {...p} />)}
        </div>
    );
};

// Montage React
const rootElement = document.getElementById('react-projects-root');
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<ProjectsApp />);
}