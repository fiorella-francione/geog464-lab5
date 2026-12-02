// BEHAVIOR: Build the map, load its data, and update its controls and ranked locations.

const text = window.siteText || function (value) { return value; };
const map = L.map('map', { preferCanvas: true }).setView([45.5017, -73.5673], 12);

// Add the street basemap and set the drawing order for heat cells and parking markers.
const streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

map.createPane('gridPane');
map.getPane('gridPane').style.zIndex = 350;
map.createPane('parkingPane');
map.getPane('parkingPane').style.zIndex = 450;

const heatClasses = {
  'Température plus froide que la moyenne': {
    label: 'Cooler than average'
  },
  'Îlot de fraicheur': {
    label: 'Cool island'
  },
  'Température proche de la moyenne': {
    label: 'Near-average temperature'
  },
  'Zones à risque': {
    label: 'At-risk zones'
  },
  'Îlot de chaleur': {
    label: 'Heat island'
  }
};

// Turn French heat classes from the source data into readable map labels.
function getHeatLabel(classQual) {
  return heatClasses[classQual] ? text(heatClasses[classQual].label) : text('Unknown');
}

const priorityColors = ['#398b98', '#e6a14a', '#8fbe7f', '#d97870', '#9272b1'];
let priorityMin;
let priorityMax;
const temperatureColors = ['#4b5c9b', '#a7a8cd', '#f1d9ae', '#dc8769', '#b95d5a'];
let temperatureMin;
let temperatureMax;

// Format data values for labels in popups and the shortlist.
function parseNumber(value) {
  return value === null || value === undefined || value === '' ? NaN : Number(value);
}

function formatHourlyRate(cents) {
  const amount = (cents / 100).toFixed(2);
  if (window.siteLanguage && window.siteLanguage() === 'fr') {
    return amount.replace('.', ',') + ' $/h';
  }
  return '$' + amount + '/hour';
}

// Choose marker and grid colors based on each score or temperature.
function colourForPriority(value) {
  const score = parseNumber(value);
  if (!Number.isFinite(score) || priorityMin === undefined || priorityMax === undefined) {
    return '#999999';
  }
  if (priorityMin === priorityMax) {
    return priorityColors[0];
  }
  const classIndex = Math.min(
    priorityColors.length - 1,
    Math.floor((score - priorityMin) / (priorityMax - priorityMin) * priorityColors.length)
  );
  return priorityColors[Math.max(0, classIndex)];
}

function colourForTemperature(value) {
  const temperature = parseNumber(value);
  if (!Number.isFinite(temperature) || temperatureMin === undefined || temperatureMax === undefined) {
    return '#999999';
  }
  if (temperatureMin === temperatureMax) {
    return temperatureColors[2];
  }
  const classIndex = Math.min(
    temperatureColors.length - 1,
    Math.floor((temperature - temperatureMin) / (temperatureMax - temperatureMin) * temperatureColors.length)
  );
  return temperatureColors[Math.max(0, classIndex)];
}

// Draw the priority-score legend
function addPriorityLegend() {
  const div = document.getElementById('priority-legend');
  let items;

  if (priorityMin === undefined || priorityMax === undefined) {
    items = '<div>' + text('No priority scores') + '</div>';
  } else if (priorityMin === priorityMax) {
    items = '<div><span style="background:' + priorityColors[0] + '"></span>' +
      text('All locations have the same score') + '</div>';
  } else {
    const interval = (priorityMax - priorityMin) / priorityColors.length;
    items = priorityColors.map(function (color, index) {
      const lower = priorityMin + interval * index;
      const upper = index === priorityColors.length - 1
        ? priorityMax
        : priorityMin + interval * (index + 1);
      return '<div><span style="background:' + color + '"></span>' +
        lower.toFixed(1) + '–' + upper.toFixed(1) + '</div>';
    }).join('');
  }

  div.innerHTML = '<strong>' + text('Priority score (0–100)') + '</strong><br>' +
    '<small>' + text('Higher score = higher priority') + '</small>' + items;
}

// Show the heat-grid temperature legend on the map.
function addTemperatureLegend() {
  const legend = L.control({ position: 'bottomright' });
  legend.onAdd = function () {
    const div = L.DomUtil.create('div', 'legend');
    let items;

    if (temperatureMin === undefined || temperatureMax === undefined) {
      items = '<div>' + text('No grid temperature data') + '</div>';
    } else if (temperatureMin === temperatureMax) {
      items = '<div><span style="background:' + temperatureColors[2] + '"></span>' +
        temperatureMin.toFixed(1) + ' °C</div>';
    } else {
      const interval = (temperatureMax - temperatureMin) / temperatureColors.length;
      items = temperatureColors.map(function (color, index) {
        const lower = temperatureMin + interval * index;
        const upper = index === temperatureColors.length - 1
          ? temperatureMax
          : temperatureMin + interval * (index + 1);
        return '<div><span style="background:' + color + '"></span>' +
          lower.toFixed(1) + '–' + upper.toFixed(1) + ' °C</div>';
      }).join('');
    }

    div.innerHTML = '<strong>' + text('Mean heat temperature') + '</strong><br>' + items;
    return div;
  };
  legend.addTo(map);
}

const gridFile = '../data/borough_heat_grid.geojson';
const parkingFile = '../data/parking_priority.geojson';

// Load both GeoJSON files before building the map layers and controls.
Promise.all([
  fetch(gridFile).then(function (response) {
    if (!response.ok) { throw new Error('HTTP ' + response.status + ' loading borough_heat_grid.geojson'); }
    return response.json();
  }),
  fetch(parkingFile).then(function (response) {
    if (!response.ok) { throw new Error('HTTP ' + response.status + ' loading parking_priority.geojson'); }
    return response.json();
  })
]).then(function (datasets) {
  const gridData = datasets[0];
  const parkingData = datasets[1];
  const heatWeightSlider = document.getElementById('heat-weight-slider');
  const heatWeightOutput = document.getElementById('heat-weight-output');
  const sizeWeightOutput = document.getElementById('size-weight-output');
  const tooltipHeatWeight = document.getElementById('tooltip-heat-weight');
  const tooltipSizeWeight = document.getElementById('tooltip-size-weight');
  const tooltipFormulaHeat = document.getElementById('tooltip-formula-heat');
  const tooltipFormulaSize = document.getElementById('tooltip-formula-size');
  if (!heatWeightSlider || !heatWeightOutput || !sizeWeightOutput ||
      !tooltipHeatWeight || !tooltipSizeWeight ||
      !tooltipFormulaHeat || !tooltipFormulaSize) {
    throw new Error('Priority weighting controls are missing from map.html.');
  }

  // Keep the slider, percentage labels, and score-formula tooltip in sync.
  function updateWeightReadouts(heatWeight) {
    const sizeWeight = 100 - heatWeight;
    heatWeightOutput.textContent = heatWeight + '%';
    sizeWeightOutput.textContent = sizeWeight + '%';
    tooltipHeatWeight.textContent = heatWeight + '%';
    tooltipSizeWeight.textContent = sizeWeight + '%';
    tooltipFormulaHeat.textContent = (heatWeight / 100).toFixed(2);
    tooltipFormulaSize.textContent = (sizeWeight / 100).toFixed(2);
  }

  // Recalculate weighted scores and rank parking locations within each borough.
  function updatePriorityScores() {
    const heatWeight = Number(heatWeightSlider.value);
    if (!Number.isInteger(heatWeight) || heatWeight < 0 || heatWeight > 100) {
      throw new Error('Heat weighting must be a whole-number percentage from 0 to 100.');
    }

    const normalizedHeatWeight = heatWeight / 100;
    const normalizedSizeWeight = (100 - heatWeight) / 100;
    const featuresByBorough = new Map();
    parkingData.features.forEach(function (feature) {
      const properties = feature.properties;
      const heatPercentile = parseNumber(properties.heat_pct);
      const sizePercentile = parseNumber(properties.size_pct);
      if (!properties.NOM || !Number.isFinite(heatPercentile) ||
          !Number.isFinite(sizePercentile)) {
        throw new Error('Every parking cluster must have borough, heat_pct, and size_pct values.');
      }

      properties.priority_score =
        (normalizedHeatWeight * heatPercentile + normalizedSizeWeight * sizePercentile) * 100;
      if (!Number.isFinite(properties.priority_score)) {
        throw new Error('Could not calculate a finite priority score for every parking cluster.');
      }

      if (!featuresByBorough.has(properties.NOM)) {
        featuresByBorough.set(properties.NOM, []);
      }
      featuresByBorough.get(properties.NOM).push(feature);
    });

    featuresByBorough.forEach(function (features) {
      const rankedFeatures = features.slice().sort(function (a, b) {
        return b.properties.priority_score - a.properties.priority_score;
      });
      let rank = 0;
      let previousScore;
      rankedFeatures.forEach(function (feature, index) {
        const score = feature.properties.priority_score;
        if (index === 0 || score !== previousScore) {
          rank = index + 1;
        }
        feature.properties.priority_rank = rank;
        previousScore = score;
      });
    });

    const scores = parkingData.features.map(function (feature) {
      return feature.properties.priority_score;
    });
    if (scores.length === 0) {
      throw new Error('No parking locations are available to score.');
    }
    priorityMin = Math.min.apply(null, scores);
    priorityMax = Math.max.apply(null, scores);
    updateWeightReadouts(heatWeight);
  }

  updatePriorityScores();

  // Find the temperature range used to color the heat grid.
  const gridTemperatures = gridData.features
    .map(function (feature) { return parseNumber(feature.properties.mean_temp); })
    .filter(Number.isFinite);
  if (gridTemperatures.length > 0) {
    temperatureMin = Math.min.apply(null, gridTemperatures);
    temperatureMax = Math.max.apply(null, gridTemperatures);
  } else {
    console.warn('No valid mean_temp values found in borough_heat_grid.geojson.');
  }

  // Check grid geometry so each refined cell can inherit data from its source cell.
  function getGeometryBounds(geometry) {
    const bounds = {
      minLng: Infinity,
      minLat: Infinity,
      maxLng: -Infinity,
      maxLat: -Infinity
    };

    function visitCoordinates(coordinates) {
      if (typeof coordinates[0] === 'number') {
        bounds.minLng = Math.min(bounds.minLng, coordinates[0]);
        bounds.maxLng = Math.max(bounds.maxLng, coordinates[0]);
        bounds.minLat = Math.min(bounds.minLat, coordinates[1]);
        bounds.maxLat = Math.max(bounds.maxLat, coordinates[1]);
        return;
      }
      coordinates.forEach(visitCoordinates);
    }

    visitCoordinates(geometry.coordinates);
    return bounds;
  }

  function pointInRing(lng, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const current = ring[i];
      const previous = ring[j];
      const crossesLatitude = (current[1] > lat) !== (previous[1] > lat);
      if (crossesLatitude &&
          lng < (previous[0] - current[0]) * (lat - current[1]) /
            (previous[1] - current[1]) + current[0]) {
        inside = !inside;
      }
    }
    return inside;
  }

  function pointInGeometry(lng, lat, geometry) {
    const polygons = geometry.type === 'Polygon'
      ? [geometry.coordinates]
      : geometry.coordinates;
    return polygons.some(function (polygon) {
      return pointInRing(lng, lat, polygon[0]) &&
        !polygon.slice(1).some(function (hole) {
          return pointInRing(lng, lat, hole);
        });
    });
  }

  const heatGridIndex = gridData.features.map(function (feature) {
    return { feature: feature, bounds: getGeometryBounds(feature.geometry) };
  });
  // Draw colored heat cells with a popup showing the cell's temperature and details.
  const gridLayer = L.geoJSON(gridData, {
    pane: 'gridPane',
    style: function (feature) {
      return {
        color: '#f4f1eb',
        weight: 0.45,
        fillColor: colourForTemperature(feature.properties.mean_temp),
        fillOpacity: 0.78
      };
    },
    onEachFeature: function (feature, layer) {
      const temperature = parseNumber(feature.properties.mean_temp);
      const temperatureLabel = Number.isFinite(temperature)
        ? temperature.toFixed(1) + ' °C'
        : text('Not available');
      layer.bindPopup(function () {
        const sourceCellLabel = feature.properties.source_cell_id === undefined
          ? text('Grid cell: ') + feature.properties.cell_id + '<br>' +
            text('Parking points: ') + feature.properties.parking_points + '<br>'
          : text('Refined cell from 1 km grid cell: ') + feature.properties.source_cell_id + '<br>';
        return sourceCellLabel + text('Mean heat temperature: ') + temperatureLabel;
      });
    }
  }).addTo(map);

  let activeBorough = 'all';
  let renderedBorough = 'all';
  let renderedGridResolution = 0;
  // Refine the heat grid for a selected borough when the map is zoomed in.
  function refreshHeatGrid() {
    const cellSizeMeters = activeBorough !== 'all' && map.getZoom() >= 13
      ? 100 / Math.cos((map.getCenter().lat * Math.PI) / 180)
      : 0;
    if (renderedBorough === activeBorough && renderedGridResolution === cellSizeMeters) return;

    if (cellSizeMeters === 0) {
      gridLayer.clearLayers();
      gridLayer.addData(gridData);
    } else {
      const bounds = parkingLayer.getBounds();
      const southWest = map.options.crs.project(bounds.getSouthWest());
      const northEast = map.options.crs.project(bounds.getNorthEast());
      const columns = Math.ceil((northEast.x - southWest.x) / cellSizeMeters) + 2;
      const rows = Math.ceil((northEast.y - southWest.y) / cellSizeMeters) + 2;
      const startX = southWest.x - cellSizeMeters;
      const startY = southWest.y - cellSizeMeters;
      const features = [];

      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const cellWest = startX + column * cellSizeMeters;
          const cellEast = cellWest + cellSizeMeters;
          const cellSouth = startY + row * cellSizeMeters;
          const cellNorth = cellSouth + cellSizeMeters;
          const center = map.options.crs.unproject(L.point(
            (cellWest + cellEast) / 2,
            (cellSouth + cellNorth) / 2
          ));
          const source = heatGridIndex.find(function (item) {
            const box = item.bounds;
            return center.lng >= box.minLng && center.lng <= box.maxLng &&
              center.lat >= box.minLat && center.lat <= box.maxLat &&
              pointInGeometry(center.lng, center.lat, item.feature.geometry);
          });
          if (!source) continue;

          const cellCorners = [
            [cellWest, cellSouth],
            [cellEast, cellSouth],
            [cellEast, cellNorth],
            [cellWest, cellNorth],
            [cellWest, cellSouth]
          ].map(function (coordinates) {
            const corner = map.options.crs.unproject(L.point(coordinates[0], coordinates[1]));
            return [corner.lng, corner.lat];
          });
          features.push({
            type: 'Feature',
            properties: {
              cell_id: row + '-' + column,
              source_cell_id: source.feature.properties.cell_id,
              mean_temp: source.feature.properties.mean_temp
            },
            geometry: {
              type: 'Polygon',
              coordinates: [cellCorners]
            }
          });
        }
      }

      gridLayer.clearLayers();
      gridLayer.addData({ type: 'FeatureCollection', features: features });
    }

    renderedBorough = activeBorough;
    renderedGridResolution = cellSizeMeters;
  }

  map.on('zoomend', refreshHeatGrid);

  // Set up borough search and filtering for the map and ranked shortlist.
  const boroughFilter = document.getElementById('borough-filter');
  const boroughSearch = document.getElementById('borough-search');
  const boroughSearchInput = document.getElementById('borough-search-input');
  const boroughSuggestions = document.getElementById('borough-suggestions');
  const candidateList = document.getElementById('candidate-list');
  const boroughNames = Array.from(new Set(parkingData.features.map(function (feature) {
    return feature.properties.NOM;
  })));
  function normalizeBorough(name) {
    return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function createParkingIcon(feature) {
    return L.divIcon({
      className: 'parking-marker-icon',
      html: '<span class="parking-symbol" style="background:' +
        colourForPriority(feature.properties.priority_score) + '">P</span>',
      iconSize: [12, 12],
      iconAnchor: [12, 12]
    });
  }

  // Add color-coded parking markers with detail popups for each location.
  const parkingLayer = L.geoJSON(null, {
    pane: 'parkingPane',
    pointToLayer: function (feature, latlng) {
      return L.marker(latlng, {
        icon: createParkingIcon(feature)
      });
    },
    onEachFeature: function (feature, layer) {
      const p = feature.properties;
      const temperature = parseNumber(p.TempMoyVF);
      const temperatureLabel = Number.isFinite(temperature)
        ? temperature.toFixed(1) + ' °C'
        : text('Not available');
      const hourlyRate = parseNumber(p.nTarifHoraire);
      const rateLabel = Number.isFinite(hourlyRate)
        ? formatHourlyRate(hourlyRate)
        : text('Rate unavailable');
      layer.bindPopup(function () {
        return '<strong>' + (p.sNomRue || text('Address unavailable')) + '</strong><hr>' +
          text('Heat class: ') + p.ClassesNB_ + ' — ' + getHeatLabel(p.ClassQual) + '<br>' +
          text('Average surface temperature: ') + temperatureLabel + '<br>' +
          text('Priority score: ') + '<span class="popup-priority-score">' +
          Number(p.priority_score).toFixed(1) + '</span> / 100<br>' +
          text('Borough priority rank: ') + '<span class="popup-priority-rank">' +
          p.priority_rank + '</span><br>' +
          text('Hourly rate: ') + rateLabel;
      });
    }
  }).addTo(map);

  // Display the ten highest-priority locations for the selected borough.
  function renderShortlist(borough) {
    candidateList.replaceChildren();
    document.getElementById('candidate-instructions').hidden = borough === 'all';

    if (borough === 'all') {
      candidateList.appendChild(document.createElement('li'))
        .textContent = text('Choose a borough to see its highest-priority candidates.');
      return;
    }

    const boroughFeatures = parkingData.features.filter(function (feature) {
      return feature.properties.NOM === borough;
    });
    if (boroughFeatures.some(function (feature) {
      return !Number.isFinite(parseNumber(feature.properties.priority_score)) ||
        !Number.isFinite(parseNumber(feature.properties.n_points));
    })) {
      candidateList.appendChild(document.createElement('li'))
        .textContent = text('Priority data is missing. Rebuild the parking priority GeoJSON.');
      return;
    }

    const candidates = boroughFeatures
      .sort(function (a, b) {
        return Number(b.properties.priority_score) - Number(a.properties.priority_score);
      })
      .slice(0, 10);

    if (candidates.length === 0) {
      candidateList.appendChild(document.createElement('li'))
        .textContent = text('No parking locations found in ') + borough + '.';
      return;
    }

    candidates.forEach(function (feature) {
      const properties = feature.properties;
      const temperature = Number(properties.TempMoyVF);
      const hourlyRate = parseNumber(properties.nTarifHoraire);
      const rateLabel = Number.isFinite(hourlyRate)
        ? formatHourlyRate(hourlyRate)
        : text('Rate unavailable');
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'candidate-row';
      button.setAttribute(
        'aria-label',
        text('Priority rank ') + properties.priority_rank + text(', ') + properties.sNomRue + text(', ') +
        properties.n_points + text(' parking points, ') +
        text('heat class ') + properties.ClassesNB_ + text(', priority score ') +
        Number(properties.priority_score).toFixed(1) + text(' out of 100, ') + rateLabel
      );

      const address = document.createElement('span');
      address.className = 'candidate-address';
      address.textContent = '#' + properties.priority_rank + ' · ' +
        (properties.sNomRue || text('Address unavailable'));
      const details = document.createElement('span');
      details.className = 'candidate-details';
      details.textContent = text('Score ') + Number(properties.priority_score).toFixed(1) + '/100' +
        text(' · Heat class ') + properties.ClassesNB_ + text(' · ') + properties.n_points +
        text(' parking points') + text(' · ') + (Number.isFinite(temperature) ? temperature.toFixed(1) + ' °C' : text('Temperature unavailable')) +
        text(' · ') + rateLabel;
      button.append(address, details);

      button.addEventListener('click', function () {
        let marker;
        parkingLayer.eachLayer(function (layer) {
          const markerProperties = layer.feature.properties;
          if (markerProperties.NOM === properties.NOM &&
              markerProperties.lot_id === properties.lot_id) {
            marker = layer;
          }
        });
        if (marker) {
          map.setView(marker.getLatLng(), Math.max(map.getZoom(), 16));
          marker.openPopup();
        }
      });

      item.appendChild(button);
      candidateList.appendChild(item);
    });
  }

  // Filter map locations and refresh the status message and shortlist.
  function showFeatures(borough) {
    const selectedBorough = borough || boroughFilter.value;
    activeBorough = selectedBorough;
    const filteredFeatures = selectedBorough === 'all'
      ? parkingData.features
      : parkingData.features.filter(function (feature) {
        return feature.properties.NOM === selectedBorough;
      });

    parkingLayer.clearLayers();
    parkingLayer.addData({
      type: 'FeatureCollection',
      features: filteredFeatures
    });
    refreshHeatGrid();

    const boroughLabel = selectedBorough === 'all' ? text('all boroughs') : selectedBorough;
    document.getElementById('status').textContent =
      filteredFeatures.length + text(' clustered parking locations shown in ') + boroughLabel;
    renderShortlist(selectedBorough);
  }
  function selectBorough(borough) {
    boroughFilter.value = borough;
    showFeatures(borough);
    const bounds = parkingLayer.getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [20, 20], maxZoom: 15 });
    }
    boroughSuggestions.hidden = true;
    boroughSuggestions.replaceChildren();
  }

  // Match typed borough names, show suggestions, and handle search submissions.
  boroughSearchInput.addEventListener('input', function () {
    const searchName = normalizeBorough(boroughSearchInput.value);
    boroughSuggestions.replaceChildren();

    if (!searchName) {
      boroughSuggestions.hidden = true;
      return;
    }

    const matches = boroughNames.filter(function (name) {
      return normalizeBorough(name).startsWith(searchName);
    });

    matches.forEach(function (name) {
      const option = document.createElement('button');
      option.type = 'button';
      option.textContent = name;
      option.addEventListener('click', function () {
        boroughSearchInput.value = name;
        selectBorough(name);
      });
      boroughSuggestions.appendChild(option);
    });
    boroughSuggestions.hidden = matches.length === 0;
  });

  boroughSearch.addEventListener('submit', function (event) {
    event.preventDefault();
    const searchName = normalizeBorough(boroughSearchInput.value);
    const matchingBorough = boroughNames.find(function (name) {
      return normalizeBorough(name) === searchName;
    });

    if (!matchingBorough) {
      document.getElementById('status').textContent = text('Borough not found, try again');
      return;
    }

    selectBorough(matchingBorough);
  });

  boroughFilter.addEventListener('change', function () {
    selectBorough(boroughFilter.value);
  });
  // Update scores, marker colors, and ranked rows when the weights change.
  heatWeightSlider.addEventListener('input', function () {
    updatePriorityScores();
    addPriorityLegend();
    parkingLayer.eachLayer(function (layer) {
      layer.setIcon(createParkingIcon(layer.feature));
      const popup = layer.getPopup();
      const popupElement = popup && popup.getElement();
      if (popupElement) {
        const score = popupElement.querySelector('.popup-priority-score');
        const rank = popupElement.querySelector('.popup-priority-rank');
        if (score) score.textContent = Number(layer.feature.properties.priority_score).toFixed(1);
        if (rank) rank.textContent = layer.feature.properties.priority_rank;
      }
    });
    renderShortlist(boroughFilter.value);
  });
  showFeatures();
  // Add save buttons to parking popups so users can build a shortlist.
  rememberMarks(map, parkingLayer, {
    idField: 'sNomRue',
    nameField: 'sNomRue',
    showPanel: false
  }); // remember.js line

  // Render saved places and provide a GeoJSON download for the user's shortlist.
  const savedPlaceCount = document.getElementById('saved-place-count');
  const savedPlaceList = document.getElementById('saved-place-list');
  const downloadSavedPlaces = document.getElementById('download-saved-places');
  const favouritesKey = 'geog464-favourites:' + location.pathname.replace(/[^/]*$/, '');

  function loadSavedPlaceIds() {
    try {
      const saved = JSON.parse(localStorage.getItem(favouritesKey));
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  function renderSavedPlaces() {
    const savedIds = loadSavedPlaceIds();
    savedPlaceCount.textContent = savedIds.length;
    downloadSavedPlaces.disabled = savedIds.length === 0;
    savedPlaceList.replaceChildren();

    if (savedIds.length === 0) {
      const item = document.createElement('li');
      item.textContent = text('No saved places yet.');
      savedPlaceList.appendChild(item);
      return;
    }

    const heading = document.createElement('li');
    heading.className = 'saved-place-heading';
    ['Place', 'Score', 'Heat class', 'Mean temp'].forEach(function (label) {
      const column = document.createElement('span');
      column.textContent = text(label);
      heading.appendChild(column);
    });
    savedPlaceList.appendChild(heading);

    savedIds.forEach(function (id) {
      const feature = parkingData.features.find(function (candidate) {
        return String(candidate.properties.sNomRue) === String(id);
      });
      if (!feature) return;

      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'saved-place-row';

      const place = document.createElement('span');
      place.textContent = feature.properties.sNomRue || text('Address unavailable');
      const score = document.createElement('span');
      const scoreValue = parseNumber(feature.properties.priority_score);
      score.textContent = Number.isFinite(scoreValue) ? scoreValue.toFixed(1) : '—';
      const heatClass = document.createElement('span');
      const heatValue = parseNumber(feature.properties.ClassesNB_);
      heatClass.textContent = Number.isFinite(heatValue) ? String(feature.properties.ClassesNB_) : '—';
      const meanTemp = document.createElement('span');
      const tempValue = parseNumber(feature.properties.TempMoyVF);
      meanTemp.textContent = Number.isFinite(tempValue) ? tempValue.toFixed(1) + ' °C' : '—';

      button.append(place, score, heatClass, meanTemp);
      button.addEventListener('click', function () {
        selectBorough('all');
        parkingLayer.eachLayer(function (layer) {
          if (String(layer.feature.properties.sNomRue) === String(id)) {
            map.setView(layer.getLatLng(), 16);
            layer.openPopup();
          }
        });
      });
      item.appendChild(button);
      savedPlaceList.appendChild(item);
    });
  }

  downloadSavedPlaces.addEventListener('click', function () {
    const savedIds = loadSavedPlaceIds();
    const features = parkingData.features.filter(function (feature) {
      return savedIds.includes(String(feature.properties.sNomRue));
    });
    const geojson = {
      type: 'FeatureCollection',
      name: 'saved_parking_places',
      features: features
    };
    const blob = new Blob([JSON.stringify(geojson, null, 2)], { type: 'application/geo+json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'saved-parking-places.geojson';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
  // Refresh the saved-place list after popup or cross-tab changes.
  window.addEventListener('geog464:marks-changed', renderSavedPlaces);
  window.addEventListener('storage', function (event) {
    if (event.key === favouritesKey) renderSavedPlaces();
  });
  renderSavedPlaces();

  // Let users toggle the basemap, heat grid, and priority-ranked parking layer.
  L.control.layers(
    { [text('Street map')]: streets },
    {
      [text('Urban heat grid (mean °C)')]: gridLayer,
      [text('Priority-ranked parking locations')]: parkingLayer
    },
    { collapsed: false, position: 'bottomleft' }
  ).addTo(map);

  addTemperatureLegend();
  addPriorityLegend();
  // Refresh visible labels after a language change and keep open popups visible.
  window.addEventListener('site-language-changed', function () {
    let openParkingLocation = null;
    parkingLayer.eachLayer(function (layer) {
      if (layer.isPopupOpen()) {
        openParkingLocation = {
          borough: layer.feature.properties.NOM,
          lotId: layer.feature.properties.lot_id
        };
      }
    });
    const openGridPopup = gridLayer.getLayers().find(function (layer) {
      return layer.isPopupOpen();
    });
    showFeatures();
    addPriorityLegend();
    renderSavedPlaces();
    if (openParkingLocation) {
      parkingLayer.eachLayer(function (layer) {
        const properties = layer.feature.properties;
        if (properties.NOM === openParkingLocation.borough &&
            properties.lot_id === openParkingLocation.lotId) {
          layer.openPopup();
        }
      });
    }
    if (openGridPopup) {
      openGridPopup.closePopup();
      openGridPopup.openPopup();
    }
  });
}).catch(function (err) {
  // Show an error in the map panel if either GeoJSON file fails to load.
  document.getElementById('status').textContent =
    text('Could not load the heat grid or priority-ranked parking locations. Open the console (F12) for details.');
  console.error(err);
});
