(function () {
  const translations = {
    'Home': 'Accueil',
    'Explore map': 'Explorer la carte',
    'About': 'À propos',
    'Data': 'Données',
    'Main navigation': 'Navigation principale',
    'Switch language': 'Changer de langue',
    'Switch to French': 'Passer au français',
    'Switch to English': 'Passer à l’anglais',
    'Parking to Green | Montreal Parking Greening Priorities': 'Du stationnement au vert | Priorités de verdissement des stationnements à Montréal',
    'About | Parking to Green': 'À propos | Du stationnement au vert',
    'Data | Parking to Green': 'Données | Du stationnement au vert',
    'Off-Street Parking across the City of Montreal': 'Stationnements hors rue dans la ville de Montréal',
    'Parking to Green': 'Du stationnement au vert',
    'Zoom in': 'Zoom avant',
    'Zoom out': 'Zoom arrière',
    'Close popup': 'Fermer la fenêtre contextuelle',
    'MONTREAL': 'MONTRÉAL',
    'Parking to': 'Du stationnement au',
    'Green': 'vert',
    'See which Montréal parking lots to look at first for greening, ranked by heat and size.': 'Découvrez quels stationnements montréalais prioriser pour le verdissement, selon la chaleur et la taille.',
    'Explore the map': 'Explorer la carte',
    'Priorities and data coverage': 'Priorités et couverture des données',
    'Adjust how much heat versus lot size matters to match your priorities.': 'Ajustez l’importance de la chaleur et de la taille des stationnements selon vos priorités.',
    'The municipal parking data covers eight Montréal boroughs: Ahuntsic-Cartierville, Côte-des-Neiges-Notre-Dame-de-Grâce, Le Plateau-Mont-Royal, Le Sud-Ouest, Outremont, Rosemont-La Petite-Patrie, Verdun, and Ville-Marie.': 'Les données municipales sur les stationnements couvrent huit arrondissements de Montréal : Ahuntsic-Cartierville, Côte-des-Neiges–Notre-Dame-de-Grâce, Le Plateau-Mont-Royal, Le Sud-Ouest, Outremont, Rosemont–La Petite-Patrie, Verdun et Ville-Marie.',
    'How to use the map': 'Comment utiliser la carte',
    'Pick a borough.': 'Choisissez un arrondissement.',
    'Search for a borough or choose one from the list.': 'Recherchez un arrondissement ou choisissez-en un dans la liste.',
    'Review the ranked lots.': 'Consultez les stationnements classés.',
    'Compare candidates and select a lot to see its details.': 'Comparez les sites potentiels et sélectionnez un stationnement pour afficher ses détails.',
    'Save and download your shortlist.': 'Enregistrez et téléchargez votre sélection.',
    'Save locations from their map popups, then download your saved places as GeoJSON.': 'Enregistrez des emplacements à partir de leurs fenêtres contextuelles, puis téléchargez-les au format GeoJSON.',
    'MONTREAL · PROJECT OVERVIEW': 'MONTRÉAL · APERÇU DU PROJET',
    'About this project': 'À propos du projet',
    'Why it matters': 'Pourquoi c’est important',
    'Cover of Montréal\'s 2020–2030 Climate Plan progress report, April 2025': 'Couverture du rapport d’étape du Plan climat Montréal 2020–2030, avril 2025',
    'MONTRÉAL 2030 CLIMATE PLAN': 'PLAN CLIMAT MONTRÉAL 2030',
    'Montréal 2030 Climate Plan tree target': 'Objectif de plantation du Plan climat Montréal 2030',
    'new trees to plant and maintain': 'nouveaux arbres à planter et à entretenir',
    'Asphalt parking lots absorb and retain heat, warming nearby areas. Converting paved lots into green space could help combat the urban heat island effect.': 'Les stationnements asphaltés absorbent et retiennent la chaleur, ce qui réchauffe les environs. Leur transformation en espaces verts pourrait contribuer à lutter contre les îlots de chaleur urbains.',
    'Learn more about Montréal’s 2030 Climate Plan': 'Pour en savoir plus sur le Plan climat Montréal 2030',
    'here': 'ici',
    'Methods': 'Méthodes',
    'I group parking points that are within 30 metres of each other using DBSCAN, separately for each borough. Each group appears as one parking location on the map.': 'Je regroupe les points de stationnement situés à moins de 30 mètres les uns des autres avec DBSCAN, séparément pour chaque arrondissement. Chaque groupe apparaît comme un emplacement de stationnement sur la carte.',
    'Each location gets two percentile scores, calculated across all parking locations: one based on its mean temperature, and one based on the log of its grouped parking-point count. The temperature score measures heat; the point-count score is only a rough estimate of lot size, not a measured area. By default, heat makes up 70% of the priority score and the size estimate makes up 30%. Use the map slider to change the weights; they always add up to 100%. Scores compare all locations, but the displayed rankings are calculated separately for each borough.': 'Chaque emplacement reçoit deux scores en percentile, calculés parmi tous les stationnements : l’un selon sa température moyenne, l’autre selon le logarithme du nombre de points de stationnement regroupés. Le premier mesure la chaleur; le second donne seulement une estimation approximative de la taille du site, et non sa superficie réelle. Par défaut, la chaleur compte pour 70 % du score de priorité et l’indicateur de taille pour 30 %. Le curseur de la carte permet de modifier ces pondérations; leur total reste toujours de 100 %. Les scores comparent tous les emplacements, mais les rangs affichés sont calculés séparément pour chaque arrondissement.',
    'Limitations': 'Limites',
    'The parking lot dataset does not include all off-street parking locations in each borough under Montreal\'s municipal jurisdiction. It is important to understand that the absence of a location does not indicate that it is not a candidate for conversion.': 'Le jeu de données sur les stationnements ne comprend pas tous les emplacements hors rue de chaque arrondissement relevant de la compétence municipale de Montréal. L’absence d’un emplacement dans les données ne signifie pas qu’il ne pourrait pas être converti.',
    'The data also uses the number of parking points in clusters as a proxy for lot size, which may not accurately reflect the actual area available for green space conversion. Therefore, this tool is best used as a first step in deciding where to look first': 'Les données utilisent également le nombre de points de stationnement regroupés comme indicateur indirect de la taille du site, ce qui peut ne pas refléter fidèlement la superficie réellement disponible pour un espace vert. Cet outil sert donc surtout à déterminer où chercher en premier.',
    'What I would do next': 'Prochaines étapes',
    'This version has no budget impact. This tool is meant to serve preliminary steps that show planners where to look first, not what conversion costs would be.': 'Cette version n’évalue pas les incidences budgétaires. L’outil constitue une première étape pour indiquer aux planificateurs où chercher, et non pour estimer les coûts de conversion.',
    'Cost can\'t be estimated reliably here since lot size is measured by the number of parking points in clusters rather than actual area, and published conversion costs range widely (between $10-$50 per square foot) depending on site conditions, soil, and drainage.': 'Il est impossible d’estimer les coûts de façon fiable puisque la taille des sites est mesurée par le nombre de points regroupés plutôt que par leur superficie réelle. De plus, les coûts de conversion publiés varient beaucoup (de 10 à 50 $ le pied carré) selon l’état du site, le sol et le drainage.',
    'A future iteration could measure real parking lot areas, then incorporate an accurate cost range for conversion.': 'Une prochaine version pourrait mesurer la superficie réelle des stationnements et intégrer une fourchette de coûts de conversion plus précise.',
    'MONTREAL · SOURCES & METHODS': 'MONTRÉAL · SOURCES ET MÉTHODES',
    'Data and methods': 'Données et méthodes',
    'Municipal parking locations': 'Emplacements de stationnement municipaux',
    '— Agence de mobilité durable. Licensed under Creative Commons CC BY 4.0; accessed September 25, 2026.': '— Agence de mobilité durable. Licence Creative Commons CC BY 4.0; consulté le 25 septembre 2026.',
    'The source contained 19,641 records. The project retained 1,678 off-street parking records for the analysis.': 'La source contenait 19 641 enregistrements. Le projet en a retenu 1 678 concernant des stationnements hors rue.',
    'Urban heat information': 'Données sur la chaleur urbaine',
    '— Ville de Montréal. Attribution CC BY 4.0; accessed October 23, 2026.': '— Ville de Montréal. Attribution CC BY 4.0; consulté le 23 octobre 2026.',
    'Surface-temperature information from August 21, 2025 is used to characterize the heat exposure at each mapped parking cluster.': 'Les températures de surface du 21 août 2025 servent à caractériser l’exposition à la chaleur de chaque groupe de stationnement cartographié.',
    'Borough boundaries': 'Limites des arrondissements',
    '— Government and Municipalities of Québec. Creative Commons CC BY 4.0; accessed October 8, 2026.': '— Gouvernement et municipalités du Québec. Licence Creative Commons CC BY 4.0; consulté le 8 octobre 2026.',
    'Administrative boundaries of the agglomeration of Montreal (NAD83/MTM zone 8)': 'Limites administratives de l’agglomération de Montréal (NAD83/MTM, zone 8)',
    'The project uses the borough name and geometry fields to assign parking locations to boroughs.': 'Le projet utilise le nom et la géométrie des arrondissements pour attribuer les emplacements de stationnement à leur arrondissement.',
    'An interactive map of municipal off-street parking locations, ranked by heat exposure to support preliminary greening decisions.': 'Une carte interactive des stationnements municipaux hors rue, classés selon leur exposition à la chaleur pour appuyer les premières décisions de verdissement.',
    'My places': 'Mes emplacements',
    'saved': 'enregistrés',
    'Open a place and press Save to add it here': 'Ouvrez un emplacement et sélectionnez Enregistrer pour l’ajouter ici',
    'This browser would not save it (private window?)': 'Le navigateur n’a pas pu l’enregistrer (fenêtre privée ?)',
    'Visited (undo)': 'Visité (annuler)',
    'Mark as visited': 'Marquer comme visité',
    'Saved (remove)': 'Enregistré (retirer)',
    'Save to ': 'Enregistrer dans ',
    'Progress': 'Progression',
    'No saved places yet.': 'Aucun emplacement enregistré.',
    'Download saved places (GeoJSON)': 'Télécharger les emplacements enregistrés (GeoJSON)',
    'Choose a borough to focus the map and shortlist. Click a P marker to view details and save a place.': 'Choisissez un arrondissement pour centrer la carte et afficher une sélection. Cliquez sur un repère P pour voir les détails et enregistrer un emplacement.',
    'Search borough:': 'Rechercher un arrondissement :',
    'Enter a borough name': 'Saisissez le nom d’un arrondissement',
    'Search': 'Rechercher',
    'Borough suggestions': 'Suggestions d’arrondissements',
    'Show borough': 'Afficher l’arrondissement',
    'All Boroughs': 'Tous les arrondissements',
    'Loading priority-ranked parking locations...': 'Chargement des stationnements classés par priorité…',
    'Highest-priority candidates to investigate': 'Sites prioritaires à examiner',
    'How the priority score is calculated': 'Comment le score de priorité est calculé',
    'How the score is calculated': 'Calcul du score',
    'Heat': 'Chaleur',
    'Size proxy': 'Indicateur de taille',
    'Formula:': 'Formule :',
    'each cluster\'s mean surface temperature is ranked as a percentile across all parking clusters. The temperature is from the heat polygon containing that location, based on satellite data from August 21, 2025.': 'la température moyenne de surface de chaque groupe est classée en percentile parmi tous les groupes de stationnement. La température provient du polygone de chaleur qui contient l’emplacement, selon les données satellitaires du 21 août 2025.',
    'the number of grouped parking points (': 'le nombre de points de stationnement regroupés (',
    ') is natural-log-transformed, then ranked as a percentile across all clusters. This is a proxy for lot size based on the number of parking points in clusters.': ') est transformé par logarithme naturel, puis classé en percentile parmi tous les groupes. Il s’agit d’un indicateur indirect de la taille fondé sur le nombre de points de stationnement regroupés.',
    'heat percentile': 'percentile de chaleur',
    'size percentile': 'percentile de taille',
    'Heat (': 'Chaleur (',
    '): each cluster\'s mean surface temperature is ranked as a percentile across all parking clusters. The temperature is from the heat polygon containing that location, based on satellite data from August 21, 2025.': ') : la température moyenne de surface de chaque groupe est classée en percentile parmi tous les groupes de stationnement. La température provient du polygone de chaleur qui contient l’emplacement, selon les données satellitaires du 21 août 2025.',
    'Size proxy (': 'Indicateur de taille (',
    '): the number of grouped parking points (': ') : le nombre de points de stationnement regroupés (',
    ') is natural-log-transformed, then ranked as a percentile across all clusters. This is a proxy for lot size based on the number of parking points in clusters.': ') est transformé par logarithme naturel, puis classé en percentile parmi tous les groupes. Il s’agit d’un indicateur indirect de la taille fondé sur le nombre de points de stationnement regroupés.',
    'Formula: (': 'Formule : (',
    ' × heat percentile + ': ' × percentile de chaleur + ',
    ' × size percentile) × 100.': ' × percentile de taille) × 100.',
    'Percentiles use ranks across the full dataset; ties share an average rank. The displayed rank is within the borough (1 = highest). The score is a relative screening aid, not a probability or a recommendation.': 'Les percentiles sont calculés sur l’ensemble des données; les égalités reçoivent le rang moyen. Le rang affiché est propre à l’arrondissement (1 = le plus élevé). Le score est un outil de comparaison, pas une probabilité ni une recommandation.',
    'Adjust priority weighting': 'Ajuster la pondération des priorités',
    'Heat percentile': 'Percentile de chaleur',
    'Size percentile': 'Percentile de taille',
    'Recommended: 70% heat / 30% size. Adjusting heat automatically updates size so weights always total 100%.': 'Valeurs recommandées : 70 % chaleur / 30 % taille. Modifier la chaleur ajuste automatiquement la taille pour que le total reste à 100 %.',
    'For this borough, the first lots listed have the highest priority. Click one to zoom to it on the map and open its popup.': 'Dans cet arrondissement, les premiers stationnements de la liste sont les plus prioritaires. Cliquez sur l’un d’eux pour le repérer sur la carte et ouvrir sa fenêtre contextuelle.',
    'Priority score legend': 'Légende du score de priorité',
    'Loading candidates...': 'Chargement des sites potentiels…',
    'Priority score (0–100)': 'Score de priorité (0–100)',
    'Higher score = higher priority': 'Un score élevé = une priorité élevée',
    'No priority scores': 'Aucun score de priorité',
    'All locations have the same score': 'Tous les emplacements ont le même score',
    'Mean heat temperature': 'Température moyenne de chaleur',
    'No grid temperature data': 'Aucune donnée de température pour la grille',
    'Not available': 'Non disponible',
    'Refined cell from 1 km grid cell: ': 'Cellule affinée à partir de la cellule de 1 km : ',
    'Grid cell: ': 'Cellule de la grille : ',
    'Parking points: ': 'Points de stationnement : ',
    'Mean heat temperature: ': 'Température moyenne de chaleur : ',
    'Heat class: ': 'Classe de chaleur : ',
    'Average surface temperature: ': 'Température moyenne de surface : ',
    'Priority score: ': 'Score de priorité : ',
    'Borough priority rank: ': 'Rang de priorité dans l’arrondissement : ',
    'Hourly rate: ': 'Tarif horaire : ',
    'Rate unavailable': 'Tarif non disponible',
    'Address unavailable': 'Adresse non disponible',
    'Cooler than average': 'Plus frais que la moyenne',
    'Cool island': 'Îlot de fraîcheur',
    'Near-average temperature': 'Température près de la moyenne',
    'At-risk zones': 'Zones à risque',
    'Heat island': 'Îlot de chaleur',
    'Unknown': 'Inconnu',
    'Choose a borough to see its highest-priority candidates.': 'Choisissez un arrondissement pour voir les sites les plus prioritaires.',
    'Priority data is missing. Rebuild the parking priority GeoJSON.': 'Les données de priorité sont manquantes. Recréez le fichier GeoJSON des priorités de stationnement.',
    'No parking locations found in ': 'Aucun stationnement trouvé dans ',
    'Priority rank ': 'Rang de priorité ',
    ', ': ', ',
    ' parking points, ': ' points de stationnement, ',
    'heat class ': 'classe de chaleur ',
    ', priority score ': ', score de priorité ',
    ' out of 100, ': ' sur 100, ',
    'Score ': 'Score ',
    ' · Heat class ': ' · Classe de chaleur ',
    ' · ': ' · ',
    ' parking points': ' points de stationnement',
    'Temperature unavailable': 'Température non disponible',
    'all boroughs': 'tous les arrondissements',
    ' clustered parking locations shown in ': ' emplacements de stationnement regroupés affichés dans ',
    'Borough not found, try again': 'Arrondissement introuvable, réessayez',
    'Place': 'Emplacement',
    'Score': 'Score',
    'Heat class': 'Classe de chaleur',
    'Mean temp': 'Temp. moyenne',
    'Street map': 'Carte routière',
    'Urban heat grid (mean °C)': 'Grille de chaleur urbaine (moyenne °C)',
    'Priority-ranked parking locations': 'Stationnements classés par priorité',
    'Could not load the heat grid or priority-ranked parking locations. Open the console (F12) for details.': 'Impossible de charger la grille de chaleur ou les stationnements classés par priorité. Consultez la console (F12) pour plus de détails.',
    'OpenStreetMap': 'OpenStreetMap',
    'contributors': 'contributeurs'
  };

  const languageKey = 'parking-to-green-language';
  let language = 'en';
  try {
    const savedLanguage = localStorage.getItem(languageKey);
    if (savedLanguage === 'fr' || savedLanguage === 'en') language = savedLanguage;
  } catch (error) {
    console.warn('Could not read the saved language preference.', error);
  }

  function translate(value, targetLanguage) {
    if (targetLanguage === 'fr') return translations[value] || value;
    const english = Object.keys(translations).find(function (key) {
      return translations[key] === value;
    });
    return english || value;
  }

  function translateTextNode(node) {
    const original = node.nodeValue;
    const trimmed = original.trim();
    if (!trimmed) return;
    const normalized = trimmed.replace(/\s+/g, ' ');
    const translated = translate(normalized, language);
    if (translated !== normalized) {
      const start = original.indexOf(trimmed);
      node.nodeValue = original.slice(0, start) + translated + original.slice(start + trimmed.length);
    }
  }

  function translateElementAttributes(element) {
    ['alt', 'aria-label', 'placeholder', 'title'].forEach(function (name) {
      if (!element.hasAttribute(name)) return;
      const value = element.getAttribute(name);
      const translated = translate(value, language);
      if (translated !== value) element.setAttribute(name, translated);
    });
  }

  function translatePage() {
    document.documentElement.lang = language;
    document.title = translate(document.title, language);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
    document.body.querySelectorAll('*').forEach(translateElementAttributes);
    const button = document.getElementById('language-toggle');
    if (button) {
      button.setAttribute('aria-label', language === 'en' ? 'Switch to French' : 'Passer à l’anglais');
      button.setAttribute('title', language === 'en' ? 'Switch to French' : 'Passer à l’anglais');
      button.setAttribute('aria-pressed', language === 'fr' ? 'true' : 'false');
    }
  }

  window.siteText = function (englishText) {
    return translate(englishText, language);
  };
  window.siteLanguage = function () {
    return language;
  };

  document.addEventListener('DOMContentLoaded', function () {
    translatePage();
    document.getElementById('language-toggle').addEventListener('click', function () {
      language = language === 'en' ? 'fr' : 'en';
      try {
        localStorage.setItem(languageKey, language);
      } catch (error) {
        console.warn('Could not save the language preference.', error);
      }
      translatePage();
      window.dispatchEvent(new CustomEvent('site-language-changed', {
        detail: { language: language }
      }));
    });

    const observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (addedNode) {
          if (addedNode.nodeType === Node.TEXT_NODE) translateTextNode(addedNode);
          if (addedNode.nodeType === Node.ELEMENT_NODE) {
            translateElementAttributes(addedNode);
            const walker = document.createTreeWalker(addedNode, NodeFilter.SHOW_TEXT);
            let child;
            while ((child = walker.nextNode())) translateTextNode(child);
            addedNode.querySelectorAll('*').forEach(translateElementAttributes);
          }
        });
        if (mutation.type === 'characterData') translateTextNode(mutation.target);
        if (mutation.type === 'attributes') translateElementAttributes(mutation.target);
      });
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['alt', 'aria-label', 'placeholder', 'title']
    });
  });
})();
