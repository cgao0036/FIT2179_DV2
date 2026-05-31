// Section 4 Chart 1: Flow lines into Australia
const sourceCountryMapSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 820,
  "height": 460,

  "projection": {
    "type": "equalEarth",
    "scale": 150,
    "translate": [410, 230]
  },

  "layer": [
    {
      "data": {
        "sphere": true
      },
      "mark": {
        "type": "geoshape",
        "fill": "#eef3f4",
        "stroke": "#c7d3d8"
      }
    },
    {
      "data": {
        "graticule": true
      },
      "mark": {
        "type": "geoshape",
        "stroke": "#d8e0e4",
        "strokeWidth": 0.5
      }
    },
    {
      "data": {
        "url": "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",
        "format": {
          "type": "topojson",
          "feature": "countries"
        }
      },
      "mark": {
        "type": "geoshape",
        "fill": "#dbe5e8",
        "stroke": "#ffffff",
        "strokeWidth": 0.4
      }
    },

    // Flow lines
    {
      "data": {
        "url": "./data/source_country_points_2025.csv",
        "format": {
          "type": "csv",
          "parse": {
            "latitude": "number",
            "longitude": "number",
            "trips_2025_000": "number",
            "spend_2025_m": "number",
            "spend_per_trip_2025_aud": "number"
          }
        }
      },
      "transform": [
        {
          "filter": "datum.trips_2025_000 >= 170"
        },
        {
          "calculate": "134",
          "as": "dest_longitude"
        },
        {
          "calculate": "-25",
          "as": "dest_latitude"
        },
        {
          "calculate": "datum.trips_2025_000 / 1000",
          "as": "trips_million"
        }
      ],
      "mark": {
        "type": "rule",
        "color": "#2f3b45",
        "opacity": 0.42
      },
      "encoding": {
        "longitude": {
          "field": "longitude",
          "type": "quantitative"
        },
        "latitude": {
          "field": "latitude",
          "type": "quantitative"
        },
        "longitude2": {
          "field": "dest_longitude"
        },
        "latitude2": {
          "field": "dest_latitude"
        },
        "size": {
          "field": "trips_million",
          "type": "quantitative",
          "legend": null,
          "scale": {
            "range": [0.7, 3.6]
          }
        },
        "tooltip": [
          {
            "field": "country",
            "type": "nominal",
            "title": "Source country"
          },
          {
            "field": "trips_million",
            "type": "quantitative",
            "title": "Trips (millions)",
            "format": ".2f"
          },
          {
            "field": "spend_2025_m",
            "type": "quantitative",
            "title": "Spend ($M)",
            "format": ",.0f"
          }
        ]
      }
    },

    // Source country points
    {
      "data": {
        "url": "./data/source_country_points_2025.csv",
        "format": {
          "type": "csv",
          "parse": {
            "latitude": "number",
            "longitude": "number",
            "trips_2025_000": "number"
          }
        }
      },
      "transform": [
        {
          "filter": "datum.trips_2025_000 >= 170"
        },
        {
          "calculate": "datum.trips_2025_000 / 1000",
          "as": "trips_million"
        }
      ],
      "mark": {
        "type": "circle",
        "color": "#1f5f8b",
        "opacity": 0.82,
        "stroke": "#ffffff",
        "strokeWidth": 0.8
      },
      "encoding": {
        "longitude": {
          "field": "longitude",
          "type": "quantitative"
        },
        "latitude": {
          "field": "latitude",
          "type": "quantitative"
        },
        "size": {
          "field": "trips_million",
          "type": "quantitative",
          "title": "Trips (millions)",
          "scale": {
            "range": [55, 760]
          }
        }
      }
    },

    // Australia destination point
    {
      "data": {
        "values": [
          {
            "place": "Australia",
            "longitude": 134,
            "latitude": -25
          }
        ]
      },
      "mark": {
        "type": "point",
        "filled": true,
        "shape": "diamond",
        "size": 220,
        "color": "#b36b2c",
        "stroke": "#ffffff",
        "strokeWidth": 1.2
      },
      "encoding": {
        "longitude": {
          "field": "longitude",
          "type": "quantitative"
        },
        "latitude": {
          "field": "latitude",
          "type": "quantitative"
        }
      }
    },

    // Manually positioned labels to avoid overlap
    {
      "data": {
        "values": [
          {
            "label": "USA",
            "longitude": -103,
            "latitude": 42
          },
          {
            "label": "UK",
            "longitude": -2,
            "latitude": 57
          },
          {
            "label": "China",
            "longitude": 99,
            "latitude": 39
          },
          {
            "label": "Korea",
            "longitude": 126,
            "latitude": 43
          },
          {
            "label": "Japan",
            "longitude": 149,
            "latitude": 34
          },
          {
            "label": "India",
            "longitude": 75,
            "latitude": 24
          },
          {
            "label": "Singapore",
            "longitude": 105,
            "latitude": -4
          },
          {
            "label": "New Zealand",
            "longitude": 172,
            "latitude": -45
          }
        ]
      },
      "mark": {
        "type": "text",
        "fontSize": 11,
        "color": "#1f2a33",
        "fontWeight": "normal"
      },
      "encoding": {
        "longitude": {
          "field": "longitude",
          "type": "quantitative"
        },
        "latitude": {
          "field": "latitude",
          "type": "quantitative"
        },
        "text": {
          "field": "label"
        }
      }
    },

    // Australia label
    {
      "data": {
        "values": [
          {
            "label": "Australia",
            "longitude": 139,
            "latitude": -31
          }
        ]
      },
      "mark": {
        "type": "text",
        "fontSize": 12,
        "fontWeight": "bold",
        "color": "#7a4b1f"
      },
      "encoding": {
        "longitude": {
          "field": "longitude",
          "type": "quantitative"
        },
        "latitude": {
          "field": "latitude",
          "type": "quantitative"
        },
        "text": {
          "field": "label"
        }
      }
    }
  ],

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

vegaEmbed("#source_country_map", sourceCountryMapSpec, { actions: false });

// Section 4 Chart 2: Visitor volume vs visitor value
const sourceCountryBubbleSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 850,
  "height": 430,

  "data": {
    "url": "./data/source_country_points_2025.csv",
    "format": {
      "type": "csv",
      "parse": {
        "trips_2025_000": "number",
        "spend_2025_m": "number",
        "spend_per_trip_2025_aud": "number"
      }
    }
  },

  "transform": [
    {
      "filter": "datum.trips_2025_000 >= 170"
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

  "layer": [
    {
      "mark": {
        "type": "circle",
        "opacity": 0.75,
        "color": "#1f5f8b",
        "stroke": "#ffffff",
        "strokeWidth": 1
      },
      "encoding": {
        "x": {
          "field": "trips_million",
          "type": "quantitative",
          "title": "Visitor trips (millions)"
        },
        "y": {
          "field": "spend_per_trip_2025_aud",
          "type": "quantitative",
          "title": "Average spend per trip ($)",
          "axis": {
            "format": "$,.0f"
          }
        },
        "size": {
          "field": "spend_billion",
          "type": "quantitative",
          "title": "Total spend ($B)",
          "scale": {
            "range": [100, 1800]
          }
        },
        "tooltip": [
          {
            "field": "country",
            "type": "nominal",
            "title": "Country"
          },
          {
            "field": "trips_million",
            "type": "quantitative",
            "title": "Trips (millions)",
            "format": ".2f"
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
          }
        ]
      }
    },
    {
      "transform": [
        {
          "filter": "datum.country == 'New Zealand' || datum.country == 'China' || datum.country == 'United Kingdom' || datum.country == 'United States of America' || datum.country == 'India'"
        }
      ],
      "mark": {
        "type": "text",
        "align": "left",
        "dx": 8,
        "dy": -4,
        "fontSize": 12,
        "color": "#1f2a33"
      },
      "encoding": {
        "x": {
          "field": "trips_million",
          "type": "quantitative"
        },
        "y": {
          "field": "spend_per_trip_2025_aud",
          "type": "quantitative"
        },
        "text": {
          "field": "country",
          "type": "nominal"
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

vegaEmbed("#source_country_bubble", sourceCountryBubbleSpec, { actions: false });


// Section 4 Chart 3: Rank shift between volume and value
const sourceCountryRankShiftSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 700,
  "height": 460,

  "data": {
    "url": "./data/source_country_points_2025.csv",
    "format": {
      "type": "csv",
      "parse": {
        "trips_2025_000": "number",
        "spend_per_trip_2025_aud": "number"
      }
    }
  },

  "transform": [
    {
      "filter": "datum.trips_2025_000 >= 170"
    },
    {
      "window": [
        {
          "op": "rank",
          "as": "volume_rank"
        }
      ],
      "sort": [
        {
          "field": "trips_2025_000",
          "order": "descending"
        }
      ]
    },
    {
      "window": [
        {
          "op": "rank",
          "as": "value_rank"
        }
      ],
      "sort": [
        {
          "field": "spend_per_trip_2025_aud",
          "order": "descending"
        }
      ]
    },
    {
      "filter": "datum.volume_rank <= 10 || datum.value_rank <= 10"
    },
    {
      "fold": ["volume_rank", "value_rank"],
      "as": ["rank_type", "rank"]
    },
    {
      "calculate": "datum.rank_type == 'volume_rank' ? 'Visitor volume rank' : 'Spend per trip rank'",
      "as": "rank_label"
    }
  ],

  "layer": [
    {
      "mark": {
        "type": "line",
        "strokeWidth": 2,
        "opacity": 0.65
      },
      "encoding": {
        "x": {
          "field": "rank_label",
          "type": "nominal",
          "title": null,
          "axis": {
            "labelAngle": 0,
            "labelFontSize": 12
          }
        },
        "y": {
          "field": "rank",
          "type": "quantitative",
          "title": "Rank",
          "sort": "ascending",
          "scale": {
            "reverse": true
          }
        },
        "detail": {
          "field": "country",
          "type": "nominal"
        },
        "color": {
          "field": "country",
          "type": "nominal",
          "legend": null
        },
        "tooltip": [
          {
            "field": "country",
            "type": "nominal",
            "title": "Country"
          },
          {
            "field": "rank_label",
            "type": "nominal",
            "title": "Metric"
          },
          {
            "field": "rank",
            "type": "quantitative",
            "title": "Rank"
          }
        ]
      }
    },
    {
      "mark": {
        "type": "point",
        "filled": true,
        "size": 80
      },
      "encoding": {
        "x": {
          "field": "rank_label",
          "type": "nominal"
        },
        "y": {
          "field": "rank",
          "type": "quantitative",
          "scale": {
            "reverse": true
          }
        },
        "color": {
          "field": "country",
          "type": "nominal",
          "legend": null
        },
        "tooltip": [
          {
            "field": "country",
            "type": "nominal",
            "title": "Country"
          },
          {
            "field": "rank_label",
            "type": "nominal",
            "title": "Metric"
          },
          {
            "field": "rank",
            "type": "quantitative",
            "title": "Rank"
          }
        ]
      }
    },
    {
      "transform": [
        {
          "filter": "datum.rank_type == 'value_rank'"
        }
      ],
      "mark": {
        "type": "text",
        "align": "left",
        "dx": 8,
        "fontSize": 11,
        "color": "#1f2a33"
      },
      "encoding": {
        "x": {
          "field": "rank_label",
          "type": "nominal"
        },
        "y": {
          "field": "rank",
          "type": "quantitative",
          "scale": {
            "reverse": true
          }
        },
        "text": {
          "field": "country",
          "type": "nominal"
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

vegaEmbed("#source_country_rank_shift", sourceCountryRankShiftSpec, { actions: false });