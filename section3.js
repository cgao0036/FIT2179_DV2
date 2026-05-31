// Section 3 Chart 1: Spend per trip map
const spendStateMapSpec = {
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
      "field": "spend_per_trip_2025_aud",
      "type": "quantitative",
      "title": "Spend per trip ($)",
      "scale": {
        "scheme": "oranges"
      }
    },
    "tooltip": [
      {
        "field": "state",
        "type": "nominal",
        "title": "State / Territory"
      },
      {
        "field": "spend_per_trip_2025_aud",
        "type": "quantitative",
        "title": "Spend per trip ($)",
        "format": "$,.0f"
      },
      {
        "field": "spend_billion",
        "type": "quantitative",
        "title": "Total spend ($B)",
        "format": ".2f"
      },
      {
        "field": "trips_million",
        "type": "quantitative",
        "title": "Trips (millions)",
        "format": ".2f"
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

vegaEmbed("#spend_state_map", spendStateMapSpec, { actions: false });

// Section 3 Chart 2: Visitors vs spending bubble chart
const visitorsSpendScatterSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 850,
  "height": 430,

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
    },
    {
      "calculate": "datum.nights_2025_000 / 1000",
      "as": "nights_million"
    },
    {
      "calculate": "datum.state_abbr == 'NSW' ? 10 : datum.state_abbr == 'VIC' ? 10 : datum.state_abbr == 'QLD' ? 10 : datum.state_abbr == 'WA' ? 10 : datum.state_abbr == 'SA' ? 10 : datum.state_abbr == 'ACT' ? 12 : datum.state_abbr == 'TAS' ? -10 : datum.state_abbr == 'NT' ? 10 : 8",
      "as": "label_dx"
    },
    {
      "calculate": "datum.state_abbr == 'NSW' ? -6 : datum.state_abbr == 'VIC' ? -6 : datum.state_abbr == 'QLD' ? -6 : datum.state_abbr == 'WA' ? -6 : datum.state_abbr == 'SA' ? -8 : datum.state_abbr == 'ACT' ? 16 : datum.state_abbr == 'TAS' ? -18 : datum.state_abbr == 'NT' ? -4 : -4",
      "as": "label_dy"
    },
    {
      "calculate": "datum.state_abbr == 'TAS' ? 'right' : 'left'",
      "as": "label_align"
    }
  ],

  "layer": [
    {
      "mark": {
        "type": "circle",
        "opacity": 0.75,
        "color": "#b36b2c",
        "stroke": "#ffffff",
        "strokeWidth": 1
      },
      "encoding": {
        "x": {
          "field": "trips_million",
          "type": "quantitative",
          "title": "International visitor trips (millions)"
        },
        "y": {
          "field": "spend_billion",
          "type": "quantitative",
          "title": "International visitor spending ($B)"
        },
        "size": {
          "field": "nights_million",
          "type": "quantitative",
          "title": "Visitor nights (millions)",
          "scale": {
            "range": [120, 2200]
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
            "field": "nights_million",
            "type": "quantitative",
            "title": "Visitor nights (millions)",
            "format": ".1f"
          },
          {
            "field": "spend_per_trip_2025_aud",
            "type": "quantitative",
            "title": "Spend per trip (AUD)",
            "format": "$,.0f"
          }
        ]
      }
    },
    {
  "transform": [
    {
      "filter": "datum.state_abbr != 'ACT' && datum.state_abbr != 'TAS' && datum.state_abbr != 'NT'"
    }
  ],
  "mark": {
    "type": "text",
    "fontSize": 12,
    "color": "#1f2a33"
  },
  "encoding": {
    "x": {
      "field": "trips_million",
      "type": "quantitative"
    },
    "y": {
      "field": "spend_billion",
      "type": "quantitative"
    },
    "text": {
      "field": "state_abbr",
      "type": "nominal"
    },
    "dx": {
      "value": 8
    },
    "dy": {
      "value": -6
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

vegaEmbed("#visitors_spend_scatter", visitorsSpendScatterSpec, { actions: false });

// Section 3 Chart 3: Spend per trip bar chart
const spendPerTripBarSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 850,
  "height": 360,

  "data": {
    "url": "./data/international_state_2025.csv",
    "format": {
      "type": "csv",
      "parse": {
        "spend_per_trip_2025_aud": "number",
        "trips_2025_000": "number",
        "spend_2025_m": "number"
      }
    }
  },

  "mark": {
    "type": "bar",
    "cornerRadiusEnd": 4,
    "color": "#b36b2c"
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
      "field": "spend_per_trip_2025_aud",
      "type": "quantitative",
      "title": "Average spend per trip ($)",
      "axis": {
        "format": "$,.0f"
      }
    },
    "tooltip": [
      {
        "field": "state",
        "type": "nominal",
        "title": "State / Territory"
      },
      {
        "field": "spend_per_trip_2025_aud",
        "type": "quantitative",
        "title": "Spend per trip ($)",
        "format": ",.0f"
      },
      {
        "field": "spend_2025_m",
        "type": "quantitative",
        "title": "Total spend ($M)",
        "format": ",.0f"
      },
      {
        "field": "trips_2025_000",
        "type": "quantitative",
        "title": "Trips ('000)",
        "format": ",.0f"
      }
    ]
  },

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

vegaEmbed("#spend_per_trip_bar", spendPerTripBarSpec, { actions: false });