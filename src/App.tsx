import "./App.css";

type Project = {
	name: string;
	subtitle?: string;
	description?: string;
	year: string;
	link?: string;
};

const projects: Project[] = [
	{
		name: "Roomly",
		subtitle: "(En cours de développement)",
		description:
			"Une plateforme style Airbnb pour les logements atypiques et insolites sur Liège.",
		year: "2025",
		link: "https://roomly.dimagin.studio",
	},
	{
		name: "Capsule Cards",
		description: "Exploration d'animation poussée avec GSAP",
		year: "2025",
		link: "https://capsules-cards.vercel.app/",
	},
	{
		name: "Nullspace Studio",
		description: "Animation de reveal avec GSAP",
		year: "2025",
		link: "https://p-10-reveal.vercel.app/",
	},
	{
		name: "Get Your Way",
		subtitle: "Lunettes intelligentes",
		description:
			"Conception de lunettes intelligentes simples et légères — appelées aRdent — fournissant des informations directement dans le champ visuel de l’utilisateur grâce à la réalité assistée, pour optimiser les opérations en milieu industriel et hospitalier.",
		year: "2024",
		link: "https://getyourway.vercel.app/",
	},
	{
		name: "Skysculptor",
		description: "Une app de météo",
		year: "2024",
		link: "https://skysculptor.vercel.app/",
	},
	{
		name: "Gift Idea",
		description:
			"Une app de suggestion de cadeaux alimentée par l'IA pour trouver des idées de cadeaux",
		year: "2024",
		link: "https://ai-gift-idea.vercel.app/",
	},
	{
		name: "Site web d'Apple",
		subtitle: "(Clone de l'interface)",
		description:
			"Clone de la page produit lors de la présentation de l'iPhone 15 Pro",
		year: "2024",
		link: "https://iphone-website-clone.vercel.app/",
	},
	{
		name: "Numerals",
		description:
			"Bibliothèque de fonctions pour les nombres et chiffres romains",
		year: "2024",
		link: "https://github.com/delhombre/Numerals",
	},
	{
		name: "Java Website",
		description:
			"Clone du site de Java pour un exercice de développement lors de la formation DevOps",
		year: "2023",
		link: "https://java-website-clone.vercel.app/",
	},
	{
		name: "iterm2 UI",
		description: "Interface de terminal iTerm2 pour macOS",
		year: "2023",
		link: "https://iterm2-ui.vercel.app/",
	},
	{
		name: "Interface plateforme de musique",
		description:
			"Application de streaming de musique avec React et Material UI",
		year: "2022",
		link: "https://react-obscury.vercel.app/",
	},
	{
		name: "Keeezz",
		description: "TDD poussé avec PHPUnit et CQRS avec les concepts de Domain",
		year: "2022",
		link: "https://github.com/Keeezz/domain",
	},
	{
		name: "Stock Sugu",
		subtitle: "(Anciennement JDE)",
		description:
			"StockSugu est une application africaine de déstockage et de solderie. Nous avons pour objectif de fournir une marketplace accessible aux entreprises ainsi qu'aux particuliers afin de liquider rapidement leurs marchandises.",
		year: "2022",
		link: "https://stocksugu.com/",
	},
	{
		name: "Aly Traoré",
		subtitle: "(Freelance)",
		description: "Site web pour le photographe Aly Traoré",
		year: "2021",
		link: "https://aly-traore.vercel.app/",
	},
	{
		name: "Syntrax",
		subtitle: "(Freelance)",
		description: "Intégration UI pour un client",
		year: "2021",
		link: "https://askodev.vercel.app/",
	},
	{
		name: "Stock Management",
		description: "Application de gestion de stock",
		year: "2020",
		link: "https://github.com/delhombre/stock_management",
	},
	{
		name: "Obscury",
		description: "Site de téléchargement de musique et de streaming",
		subtitle: "(Premier projet)",
		year: "2020",
		link: "https://github.com/delhombre/obscury",
	},
];

function App() {
	return (
		<div className="container">
			<main className="main">
				<h1 className="name">Bruno Dogbase</h1>
				<p className="subtitle">
					Développeur Full Stack et DevOps • Projets sélectionnés
				</p>
				<div className="projects">
					{projects.map((project, index) => (
						<div key={index} className="project">
							<div className="project-content">
								<a
									href={project.link}
									target="_blank"
									rel="noopener noreferrer"
									className="project-name"
								>
									{project.name}
									{project.subtitle && (
										<span className="project-subtitle">{project.subtitle}</span>
									)}
								</a>
								<p className="project-description">{project.description}</p>
							</div>
							<div className="project-year">{project.year}</div>
						</div>
					))}
				</div>
			</main>
		</div>
	);
}

export default App;
