import { hestaDiscordInvite } from '../community-links'

const editions = [
  { name: 'Standard', style: 'standard', description: 'L’édition classique de vos cartes.' },
  { name: 'Holographique', style: 'holographic', description: 'Une finition aux reflets irisés.' },
  { name: 'Prestige', style: 'prestige', description: 'Une finition dorée à collectionner.' },
  { name: 'Holographique Prestige', style: 'ultimate', description: 'L’édition ultime, accessible via la Forge ou les échanges.' },
] as const

const features = [
  { symbol: '▤', title: 'Albums et succès', text: 'Complétez les albums de campagnes et d’Archives, suivez les éditions manquantes et débloquez des succès et titres de profil.', command: '/album · /collection · /achievements' },
  { symbol: '✦', title: 'Recrutements et cartes du jour', text: 'Recrutez les apparitions dans le salon dédié et recevez deux cartes quotidiennes, plus un bonus saisonnier quand une fenêtre est active.', command: '/claim · /daily' },
  { symbol: '⇄', title: 'Échanges, cadeaux et drops', text: 'Proposez des échanges privés, offrez des exemplaires à un joueur ou partagez une carte à recruter par la communauté.', command: '/trade · /gift · /drop · /show' },
  { symbol: '◇', title: 'Bourse et wishlist', text: 'Parcourez les cartes proposées à l’échange et retrouvez les exemplaires correspondant à votre liste de souhaits privée.', command: '/trade browse · /trade find · /wishlist' },
  { symbol: '◆', title: 'Forge et Fragments d’Hesta', text: 'Recyclez vos doublons éligibles en fragments, fusionnez ou améliorez des cartes et fabriquez l’édition ultime. Chaque opération destructive demande une confirmation.', command: '/forge' },
  { symbol: '☼', title: 'Événements et saisons', text: 'Consultez le calendrier, participez aux objectifs collectifs et récupérez les récompenses éligibles. Certaines Archives sont disponibles lors de fenêtres saisonnières.', command: '/events' },
]

const updates = [
  { version: 'beta.28', title: 'Gameplay Experience & Interface Polish', text: 'Guide et navigation entre collection, expéditions, équipes et donjons.' },
  { version: 'beta.25–27', title: 'Aventures, combat et donjons', text: 'Expéditions, clés, entraînement et groupes coopératifs face aux boss.' },
  { version: 'beta.23–24', title: 'Événements et saisons', text: 'Calendrier, objectifs communautaires et récompenses événementielles.' },
  { version: 'beta.20–22', title: 'La Forge et le partage', text: 'Fragments, édition ultime, cartes offertes et présentations publiques.' },
  { version: 'beta.11–19', title: 'Collection et échanges', text: 'Albums, succès, wishlist, Bourse, cadeaux et interface harmonisée.' },
  { version: 'beta.7–10', title: 'Archives et communauté', text: 'Collections d’Archives, cartes quotidiennes et outils communautaires.' },
]

function DiscordLink() {
  return <a className="legends-button legends-button--primary" href={hestaDiscordInvite}>Rejoindre le Discord <span aria-hidden="true">↗</span></a>
}

function CardMotif({ style }: { style: typeof editions[number]['style'] }) {
  return (
    <div className={`card-motif card-motif--${style}`} aria-hidden="true">
      <div className="card-motif__frame">
        <span className="card-motif__crown">✦</span>
        <span className="card-motif__seal"><span>H</span></span>
        <span className="card-motif__foot">LEGENDS</span>
      </div>
    </div>
  )
}

export default function Legends() {
  return (
    <div className="legends-page" id="haut">
      <a className="legends-skip" href="#contenu">Aller au contenu</a>
      <header className="legends-header legends-wrap">
        <a className="legends-brand" href="/" aria-label="Retour au portail Hesta"><span aria-hidden="true">✦</span> HESTA</a>
        <nav aria-label="Navigation Hesta Legends">
          <a href="#collection">Collection</a>
          <a href="#aventures">Aventures</a>
          <a href="#guide">Guide</a>
        </nav>
        <a className="legends-back" href="/">← Retour au Hub</a>
      </header>

      <main id="contenu" className="legends-wrap" tabIndex={-1}>
        <section className="legends-hero" aria-labelledby="titre">
          <div className="legends-hero__copy">
            <p className="legends-kicker">Le jeu de cartes du Monde d’Hesta</p>
            <h1 id="titre">Hesta<br />Legends</h1>
            <p className="legends-lead">Collectionnez les personnages et les souvenirs d’un monde façonné par ses joueurs.</p>
            <p>Recrutez des cartes, complétez vos albums, échangez avec la communauté et composez votre équipe pour les aventures et donjons sur Discord.</p>
            <div className="legends-actions">
              <DiscordLink />
              <a className="legends-button" href="#guide">Premiers pas ↓</a>
            </div>
            <p className="legends-version">Bêta privée · guide de référence beta.28</p>
          </div>
          <figure className="legends-hero__art">
            <div className="legends-card-fan">
              <CardMotif style="standard" />
              <CardMotif style="ultimate" />
              <CardMotif style="prestige" />
            </div>
            <figcaption>Motifs de cartes provisoires, en attente de visuels autorisés.</figcaption>
          </figure>
        </section>

        <section className="legends-section" id="collection" aria-labelledby="collection-titre">
          <div className="legends-section-heading">
            <h2 id="collection-titre">Une collection, deux familles.</h2>
            <p>Chaque exemplaire rejoint votre collection personnelle, globale à tous les serveurs où vous jouez à Hesta Legends.</p>
          </div>
          <div className="legends-families">
            <article><span aria-hidden="true" className="family-symbol">♜</span><h3>Les Personnages</h3><p>Les figures du Monde d’Hesta, réunies par campagnes. Les Personnages peuvent aussi former votre équipe et participer aux activités.</p><code>/heroes</code></article>
            <article><span aria-hidden="true" className="family-symbol">▧</span><h3>Les Archives</h3><p>Les lieux, chroniques, reliques, souvenirs et commémorations qui préservent les traces de l’univers. Certaines ont une disponibilité limitée.</p><code>/archives</code></article>
          </div>
          <div className="legends-rarities">
            <h3>Trois raretés</h3>
            <ul>
              <li className="rarity-rare"><span aria-hidden="true">◆</span> Rare</li>
              <li className="rarity-epic"><span aria-hidden="true">◈</span> Épique</li>
              <li className="rarity-mythic"><span aria-hidden="true">✺</span> Mythique</li>
            </ul>
          </div>
          <h3 className="editions-title">Quatre éditions à collectionner</h3>
          <div className="legends-editions">
            {editions.map(edition => (
              <article key={edition.style}>
                <CardMotif style={edition.style} />
                <h4>{edition.name}</h4>
                <p>{edition.description}</p>
              </article>
            ))}
          </div>
          <p className="legends-note">Aperçus graphiques provisoires, sans illustration de la collection officielle.</p>
        </section>

        <section className="legends-section" aria-labelledby="activites-titre">
          <div className="legends-section-heading">
            <h2 id="activites-titre">La vie du collectionneur.</h2>
            <p>De vos premières cartes jusqu’à l’édition ultime, progressez à votre rythme avec les autres joueurs.</p>
          </div>
          <div className="legends-features">
            {features.map(feature => (
              <article key={feature.title}>
                <span className="feature-symbol" aria-hidden="true">{feature.symbol}</span>
                <div><h3>{feature.title}</h3><p>{feature.text}</p><code>{feature.command}</code></div>
              </article>
            ))}
          </div>
        </section>

        <section className="legends-section adventure-section" id="aventures" aria-labelledby="aventures-titre">
          <div className="legends-section-heading">
            <h2 id="aventures-titre">Au-delà de l’album.</h2>
            <p>Vos Personnages vous accompagnent dans les activités du jeu. Retrouvez les rapports et récompenses sur Discord.</p>
          </div>
          <ol className="legends-journey">
            <li><span aria-hidden="true">01</span><h3>Expéditions</h3><p>Préparez des missions individuelles ou coopératives, gagnez des fragments et découvrez des clés de donjon.</p><code>/adventure</code></li>
            <li><span aria-hidden="true">02</span><h3>Combat</h3><p>Formez une équipe de trois Personnages distincts et testez leur complémentarité en entraînement privé, sans récompense.</p><code>/combat</code></li>
            <li><span aria-hidden="true">03</span><h3>Donjons</h3><p>Réunissez quatre à six joueurs, utilisez une clé et affrontez l’un des trois boss sur dix niveaux de difficulté.</p><code>/dungeon</code></li>
          </ol>
        </section>

        <section className="legends-section legends-guide" id="guide" aria-labelledby="guide-titre">
          <div><h2 id="guide-titre">Premiers pas sur Discord</h2><p>Rejoignez le Monde d’Hesta et ouvrez le salon des apparitions lorsque les recrutements sont actifs.</p><DiscordLink /></div>
          <ol>
            <li><code>/help</code><span>Ouvrez le guide interactif et choisissez une rubrique.</span></li>
            <li><code>/daily</code><span>Récupérez vos cartes du jour.</span></li>
            <li><code>/claim</code><span>Recrutez une apparition active ou utilisez son bouton Recruter.</span></li>
            <li><code>/collection</code><span>Explorez vos exemplaires, puis ouvrez vos albums avec <code>/album</code>.</span></li>
            <li><code>/adventure</code><span>Découvrez les contrats et préparez votre première expédition.</span></li>
          </ol>
        </section>

        <section className="legends-section" id="historique" aria-labelledby="historique-titre">
          <div className="legends-section-heading"><h2 id="historique-titre">Les chroniques du jeu.</h2><p>Les principales évolutions déjà publiées jusqu’à la bêta 28.</p></div>
          <ol className="legends-updates">
            {updates.map(update => <li key={update.version}><span className="update-version">{update.version}</span><div><h3>{update.title}</h3><p>{update.text}</p></div></li>)}
          </ol>
        </section>
      </main>
      <footer className="legends-footer legends-wrap">
        <a className="legends-brand" href="/"><span aria-hidden="true">✦</span> HESTA</a>
        <p>Hesta Legends · Le jeu de collection du Monde d’Hesta</p>
        <a href="/">Retour au Hub</a>
        <a href="#haut">Retour en haut ↑</a>
      </footer>
    </div>
  )
}
