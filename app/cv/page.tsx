import CVEntry from "@/components/CVEntry";

export default function CVPage() {
  return (
    <section>
      <header>
        <img src="/Matthys.png" alt="Photo de Matthys Rafael" />
        <h1>MATTHYS RAFAEL</h1>
        <p>43, Chemin d&apos;Auderghem — 1970 Wezembeek-Oppem</p>
        <p>
          Email : <strong>raf.matthys@gmail.com</strong> | Téléphone :{" "}
          <strong>0485/002/444</strong>
        </p>
      </header>

      <hr />

      <h2>Profil</h2>
      <p>
        Étudiant en <strong>ingénierie industrielle à l'ECAM</strong>,
        rigoureux et autonome, doté de bases solides en programmation (Python,
        C++, HTML) ainsi que d'une première expérience en gestion
        administrative et comptable (WinBOOKS, Excel). À la recherche d'un
        stage / d'une opportunité permettant de mettre à profit mes
        compétences analytiques et mon sens du contact humain.
      </p>

      <hr />

      <h2>Formation scolaire</h2>

      <CVEntry
        title="Ingénieur Génie Électrique"
        employer="ECAM Woluwe-Saint-Lambert"
        date="2022 - Aujourd'hui"
      />

      <CVEntry
        title="Informatique"
        employer="IPL Woluwe-Saint-Lambert"
        date="2021 - 2021"
      />

      <CVEntry
        title="Option Comptabilité"
        employer="IPES Wavre"
        date="2017 - 2021"
      />

      <hr />

      <h2>Expériences professionnelles</h2>

      <CVEntry
        title="Coursier / Livreur"
        employer="Deliveroo"
        date="Actuellement (temps libre)"
      >
        <p>Livraison de commandes en autonomie.</p>
      </CVEntry>

      <CVEntry
        title="Aide comptable"
        employer="Maditel SPRL & MMA Services"
        date="Expérience passée"
      >
        <p>Gestion administrative et comptable.</p>
      </CVEntry>

      <CVEntry
        title="Agent d'entretien"
        employer="VCS"
        date="Expérience passée"
      />

      <hr />

      <h2>Compétences</h2>
      <ul>
        <li>
          <strong>Français :</strong> Langue maternelle
        </li>
        <li>
          <strong>Anglais :</strong> Excellent
        </li>
        <li>
          <strong>Permis de conduire</strong>
        </li>
        <li>
          <strong>Langages de programmation :</strong> Python, C++, HTML
        </li>
        <li>
          <strong>Programmes informatiques :</strong> WinBooks, Excel, Word
        </li>
      </ul>

      <hr />

      <h2>Centres d'intérêt</h2>
      <ul>
        <li>Karting</li>
        <li>Automobile</li>
        <li>Guitare</li>
        <li>Informatique</li>
        <li>Musculation</li>
      </ul>
    </section>
  );
}