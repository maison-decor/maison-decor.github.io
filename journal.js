const main = document.getElementById('contenu');
const gallery = [
  ['gres', 'Les pichets en grès', 'Pichets en grès de tailles et de teintes différentes sur une étagère.'],
  ['entree', 'Le banc de l’entrée', 'Banc en bois sous une patère garnie de paniers et de vêtements.'],
  ['table', 'Le jaune du matin', 'Table du petit déjeuner dressée sur une nappe jaune avec un plat de poires.'],
  ['bain', 'Les bleus du bain', 'Carreaux bleu pâle autour du lavabo et serviette sous la fenêtre.'],
  ['terrasse', 'Deux chaises au jardin', 'Chaises bistrot rouges autour d’une table dans une cour arborée.']
];
const pages = {
  about: ['À propos', '<p>Inspirations Déco Maison est un carnet de décoration en français. Chaque reportage part d’un intérieur imaginé pour le journal et propose des essais à faire chez soi avec les meubles, la lumière et les objets du quotidien.</p><p>Dans le carnet visuel, les détails prennent toute la place. On y feuillette une collection de couleurs, de matières et de petites idées à reprendre librement.</p>'],
  privacy: ['Confidentialité', '<p>Cette édition charge ses images, ses styles et ses articles depuis les fichiers du journal. Son code ne dépose pas de cookies et ne comporte ni outil de mesure d’audience ni module publicitaire.</p><p>Le lien de contact ouvre votre messagerie. Les informations que vous choisissez d’envoyer transitent par votre service de courrier. Lorsque le journal est publié en ligne, son hébergeur peut également traiter les données techniques nécessaires à la consultation.</p>'],
  terms: ['Conditions d’utilisation', '<p>Les articles proposent des idées de décoration à adapter à votre espace, à vos meubles et à vos habitudes. Pour les fixations, les peintures et l’entretien des textiles, suivez les indications du fabricant du produit utilisé.</p><p>Vous pouvez partager les liens vers les articles. Pour une demande de republication de textes ou de visuels, écrivez à la rédaction.</p>'],
  contact: ['Contact', '<p>Une question sur un article, une idée de sujet ou une demande de republication ? Écrivez à la rédaction en précisant le titre de l’article concerné.</p><p><a href="mailto:contact@carolynadamsulo-creator.github.io">contact@carolynadamsulo-creator.github.io</a></p>']
};
function home() {
  const [lead, ...others] = posts;
  return `<div class="coverhead"><h1>Inspirations <em>Déco</em> Maison</h1><p>Le carnet des couleurs<br>et des matières à vivre.</p></div>
  <a class="hero" href="#${lead.id}"><div class="hero-copy"><span class="label">À la une · Salon</span><div><h2>Le salon<br><em>couleur de terre</em></h2><p>Du velours rouille, un mur ocre et la lumière qui passe de l’un à l’autre.</p></div><span class="read">Lire le reportage <b aria-hidden="true">↗</b></span></div><img src="${lead.image.replace(".png",".jpg")}" alt="${lead.alt}" fetchpriority="high"></a>
  <section id="journal"><div class="section-head"><h2>Au fil des pièces</h2></div><div class="cards">${others.map(p => `<a class="card" href="#${p.id}"><img src="${p.image.replace(".png",".jpg")}" alt="${p.alt}" loading="lazy"><span class="label">${p.category}</span><h3>${p.title}</h3><p>${p.excerpt.split('\n')[0]}</p></a>`).join('')}</div></section>
  <section id="galerie"><div class="section-head"><h2>Le carnet visuel</h2></div><div class="gallery">${gallery.map(([id, title, alt]) => `<figure class="plate"><a href="./assets/${id}.png" aria-label="Agrandir l’image · ${title}"><img src="./assets/${id}.jpg" loading="lazy" alt="${alt}"></a><figcaption>${title}</figcaption></figure>`).join('')}</div></section>`;
}
const back = '<a class="back" href="#accueil">← Retour au journal</a>';
function article(post) {
  const date = new Date(post.date + ' 12:00:00 GMT');
  const formatted = new Intl.DateTimeFormat('fr-FR', {dateStyle:'long', timeZone:'UTC'}).format(date);
  return `${back}<article><div class="reader"><span class="label">${post.category}</span><h1>${post.title}</h1><time datetime="${date.toISOString().slice(0,10)}">${formatted}</time></div><img class="lead-photo" src="${post.image}" alt="${post.alt}"><div class="body">${post.content}</div><details class="description"><summary>Description à enregistrer</summary><p>${post.excerpt}</p></details></article>${back}`;
}
function render() {
  const id = location.hash.slice(1);
  if (id === 'contenu' && main.querySelector('h1')) { main.focus(); return; }
  const post = posts.find(item => item.id === id);
  const page = Object.hasOwn(pages,id) && pages[id];
  const isHome = ['', 'accueil', 'journal', 'galerie', 'contenu'].includes(id);
  document.title = (post ? post.title + ' · ' : page ? page[0] + ' · ' : '') + 'Inspirations Déco Maison';
  if (isHome) main.innerHTML = home();
  else if (post) main.innerHTML = article(post);
  else if (page) main.innerHTML = back + '<article class="info"><h1>' + page[0] + '</h1>' + page[1] + '</article>';
  else main.innerHTML = back + '<h1>Page introuvable</h1>';
  if (id === 'journal' || id === 'galerie') document.getElementById(id).scrollIntoView();
  else window.scrollTo(0,0);
}
window.addEventListener('hashchange', render);
render();