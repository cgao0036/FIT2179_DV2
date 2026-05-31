// Section 2 Chart 1: Australia choropleth map
const visitorStateMapSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 850,
  "height": 480,

  "data": {
    "url": "https://raw.githubusercontent.com/rowanhogan/australian-states/master/states.geojson",
    "format": {
      "type": "json",
      "property": "features"
    }
  },

  "transform": [
    {
      "calculate": "datum.properties.STATE_NAME",
      "as": "state"
    },
    {
      "lookup": "state",
      "from": {
        "data": {
          "url": "./data/international_state_2025.csv",
          "format": {
            "type": "csv",
            "parse": {
              "trips_2025_000": "number",
              "spend_2025_m": "number",
              "nights_2025_000": "number",
              "spend_per_trip_2025_aud": "number"
            }
          }
        },
        "key": "state",
        "fields": [
          "state_abbr",
          "trips_2025_000",
          "spend_2025_m",
          "nights_2025_000",
          "spend_per_trip_2025_aud"
        ]
      }
    },
    {
      "calculate": "datum.trips_2025_000 / 1000",
      "as": "trips_million"
    },
    {
      "calculate": "datum.spend_2025_m / 1000",
      "as": "spend_billion"
    }
  ],

  "projection": {
    "type": "mercator"
  },

  "mark": {
    "type": "geoshape",
    "stroke": "#ffffff",
    "strokeWidth": 1.2
  },

  "encoding": {
    "color": {
      "field": "trips_million",
      "type": "quantitative",
      "title": "Trips (millions)",
      "scale": {
        "scheme": "blues"
      }
    },
    "tooltip": [
      {
        "field": "state",
        "type": "nominal",
        "title": "State / Territory"
      },
      {
        "field": "trips_million",
        "type": "quantitative",
        "title": "Trips (millions)",
        "format": ".2f"
      },
      {
        "field": "spend_billion",
        "type": "quantitative",
        "title": "Spend ($B)",
        "format": ".2f"
      },
      {
        "field": "spend_per_trip_2025_aud",
        "type": "quantitative",
        "title": "Spend per trip ($)",
        "format": ",.0f"
      }
    ]
  },

  "config": {
    "view": {
      "stroke": null
    },
    "legend": {
      "labelFontSize": 12,
      "titleFontSize": 13
    }
  }
};

vegaEmbed("#visitor_state_map", visitorStateMapSpec, { actions: false });


// Section 2 Chart 2: Ranked bar chart
const visitorStateBarSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 850,
  "height": 360,

  "data": {
    "url": "./data/international_state_2025.csv",
    "format": {
      "type": "csv",
      "parse": {
        "trips_2025_000": "number",
        "spend_2025_m": "number",
        "nights_2025_000": "number",
        "spend_per_trip_2025_aud": "number"
      }
    }
  },

  "transform": [
    {
      "calculate": "datum.trips_2025_000 / 1000",
      "as": "trips_million"
    },
    {
      "calculate": "datum.spend_2025_m / 1000",
      "as": "spend_billion"
    }
  ],

  "layer": [
    {
      "mark": {
        "type": "bar",
        "cornerRadiusEnd": 4,
        "color": "#1f5f8b"
      },
      "encoding": {
        "y": {
          "field": "state",
          "type": "nominal",
          "sort": "-x",
          "title": null,
          "axis": {
            "labelFontSize": 12
          }
        },
        "x": {
          "field": "trips_million",
          "type": "quantitative",
          "title": "International visitor trips (millions)",
          "axis": {
            "format": ".1f"
          }
        },
        "tooltip": [
          {
            "field": "state",
            "type": "nominal",
            "title": "State / Territory"
          },
          {
            "field": "trips_million",
            "type": "quantitative",
            "title": "Trips (millions)",
            "format": ".2f"
          },
          {
            "field": "spend_billion",
            "type": "quantitative",
            "title": "Spend ($B)",
            "format": ".2f"
          }
        ]
      }
    },
    {
      "mark": {
        "type": "text",
        "align": "left",
        "dx": 6,
        "fontSize": 12,
        "color": "#1f2a33"
      },
      "encoding": {
        "y": {
          "field": "state",
          "type": "nominal",
          "sort": "-x"
        },
        "x": {
          "field": "trips_million",
          "type": "quantitative"
        },
        "text": {
          "field": "trips_million",
          "type": "quantitative",
          "format": ".2f"
        }
      }
    }
  ],

  "config": {
    "view": {
      "stroke": null
    },
    "axis": {
      "labelFontSize": 12,
      "titleFontSize": 13,
      "gridColor": "#e7e0d6"
    }
  }
};

vegaEmbed("#visitor_state_bar", visitorStateBarSpec, { actions: false });

// Section 2 Chart 3: Top tourism regions lollipop chart
const topRegionsDotSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 820,
  "height": 560,

  "data": {
    "url": "./data/top_regions_2025.csv",
    "format": {
      "type": "csv",
      "parse": {
        "rank": "number",
        "trips_2025_000": "number",
        "nights_2025_000": "number",
        "spend_2025_m": "number",
        "spend_per_trip_2025_aud": "number"
      }
    }
  },

  "transform": [
    {
      "calculate": "datum.nights_2025_000 / 1000",
      "as": "nights_million"
    },
    {
      "calculate": "datum.spend_2025_m / 1000",
      "as": "spend_billion"
    },
    {
      "calculate": "datum.region == 'Sydney' || datum.region == 'Melbourne' || datum.region == 'Destination Perth' || datum.region == 'Brisbane' || datum.region == 'Adelaide' || datum.region == 'Canberra' ? 'Gateway city' : datum.region == 'Gold Coast' || datum.region == 'Sunshine Coast' || datum.region == 'Tropical North Queensland' || datum.region == 'Australia\\'s South West' || datum.region == 'Hobart and the South' ? 'Coastal / nature destination' : 'Regional area'",
      "as": "region_type"
    }
  ],

  "layer": [
    {
      "mark": {
        "type": "point",
        "filled": true,
        "size": 140,
        "opacity": 0.9
      },
      "encoding": {
        "y": {
          "field": "region",
          "type": "nominal",
          "sort": {
            "field": "rank",
            "order": "ascending"
          },
          "title": null,
          "axis": {
            "labelFontSize": 12
          }
        },
        "x": {
          "field": "nights_million",
          "type": "quantitative",
          "title": "Visitor nights (millions)",
          "scale": {
            "domain": [0, 95]
          },
          "axis": {
            "format": ".0f"
          }
        },
        "color": {
          "field": "region_type",
          "type": "nominal",
          "title": "Region type",
          "scale": {
            "domain": [
              "Gateway city",
              "Coastal / nature destination",
              "Regional area"
            ],
            "range": [
              "#1f5f8b",
              "#b36b2c",
              "#6f7f8f"
            ]
          },
          "legend": {
            "orient": "bottom",
            "direction": "horizontal"
          }
        },
        "tooltip": [
          {
            "field": "rank",
            "type": "quantitative",
            "title": "Rank"
          },
          {
            "field": "region",
            "type": "nominal",
            "title": "Region"
          },
          {
            "field": "region_type",
            "type": "nominal",
            "title": "Region type"
          },
          {
            "field": "nights_million",
            "type": "quantitative",
            "title": "Visitor nights (millions)",
            "format": ".2f"
          },
          {
            "field": "trips_2025_000",
            "type": "quantitative",
            "title": "Trips ('000)",
            "format": ",.0f"
          },
          {
            "field": "spend_billion",
            "type": "quantitative",
            "title": "Spend ($B)",
            "format": ".2f"
          },
          {
            "field": "spend_per_trip_2025_aud",
            "type": "quantitative",
            "title": "Spend per trip",
            "format": "$,.0f"
          }
        ]
      }
    },

    {
      "transform": [
        {
          "filter": "datum.rank <= 5"
        },
        {
          "calculate": "datum.region == 'Sydney' || datum.region == 'Melbourne' ? -10 : 10",
          "as": "label_dx"
        },
        {
          "calculate": "datum.region == 'Sydney' || datum.region == 'Melbourne' ? 'right' : 'left'",
          "as": "label_align"
        }
      ],
      "mark": {
        "type": "text",
        "fontSize": 12,
        "fontWeight": "bold",
        "color": "#1f2a33"
      },
      "encoding": {
        "y": {
          "field": "region",
          "type": "nominal",
          "sort": {
            "field": "rank",
            "order": "ascending"
          }
        },
        "x": {
          "field": "nights_million",
          "type": "quantitative",
          "scale": {
            "domain": [0, 95]
          }
        },
        "text": {
          "field": "region"
        },
        "dx": {
          "field": "label_dx"
        },
        "align": {
          "field": "label_align"
        }
      }
    }
  ],

  "config": {
    "view": {
      "stroke": null
    },
    "axis": {
      "labelFontSize": 12,
      "titleFontSize": 13,
      "gridColor": "#e7e0d6"
    },
    "legend": {
      "labelFontSize": 12,
      "titleFontSize": 13
    }
  }
};

vegaEmbed("#top_regions_dot", topRegionsDotSpec, { actions: false })
  .catch(console.error);