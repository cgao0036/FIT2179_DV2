// Section 5 Chart 1: Month x source country heatmap
const monthlyCountryHeatmapSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 760,
  "height": 360,

  "data": {
    "url": "./data/monthly_arrivals_abs.csv",
    "format": {
      "type": "csv",
      "parse": {
        "year": "number",
        "month_num": "number",
        "arrivals": "number"
      }
    }
  },

  "transform": [
    {
      "filter": "datum.year == 2025"
    },
    {
      "filter": "datum.country == 'New Zealand' || datum.country == 'China' || datum.country == 'United States of America' || datum.country == 'United Kingdom' || datum.country == 'India' || datum.country == 'South Korea' || datum.country == 'Japan' || datum.country == 'Singapore' || datum.country == 'Indonesia' || datum.country == 'Malaysia'"
    },
    {
      "calculate": "datum.arrivals / 1000",
      "as": "arrivals_thousand"
    }
  ],

  "mark": {
    "type": "rect",
    "stroke": "#ffffff",
    "strokeWidth": 1
  },

  "encoding": {
    "x": {
      "field": "month",
      "type": "ordinal",
      "title": "Month",
      "sort": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      "axis": {
        "labelAngle": 0,
        "labelFontSize": 12
      }
    },
    "y": {
      "field": "country",
      "type": "nominal",
      "title": null,
      "sort": [
        "New Zealand",
        "China",
        "United States of America",
        "United Kingdom",
        "India",
        "South Korea",
        "Japan",
        "Singapore",
        "Indonesia",
        "Malaysia"
      ],
      "axis": {
        "labelFontSize": 12
      }
    },
    "color": {
      "field": "arrivals_thousand",
      "type": "quantitative",
      "title": "Arrivals ('000)",
      "scale": {
        "scheme": "blues"
      },
      "legend": {
        "orient": "bottom",
        "direction": "horizontal",
        "gradientLength": 300
      }
    },
    "tooltip": [
      {
        "field": "country",
        "type": "nominal",
        "title": "Source country"
      },
      {
        "field": "month",
        "type": "ordinal",
        "title": "Month"
      },
      {
        "field": "arrivals",
        "type": "quantitative",
        "title": "Arrivals",
        "format": ","
      }
    ]
  },

  "config": {
    "view": {
      "stroke": null
    },
    "axis": {
      "labelFontSize": 12,
      "titleFontSize": 13
    },
    "legend": {
      "labelFontSize": 12,
      "titleFontSize": 13
    }
  }
};

vegaEmbed("#monthly_country_heatmap", monthlyCountryHeatmapSpec, { actions: false });


// Section 5 Chart 2: Small multiples recovery trends
const countryRecoverySmallMultiplesSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",

  "data": {
    "url": "./data/monthly_arrivals_abs.csv",
    "format": {
      "type": "csv",
      "parse": {
        "date": "date",
        "year": "number",
        "arrivals": "number"
      }
    }
  },

  "transform": [
    {
      "filter": "datum.country == 'New Zealand' || datum.country == 'China' || datum.country == 'United Kingdom' || datum.country == 'United States of America' || datum.country == 'India' || datum.country == 'Japan'"
    },
    {
      "calculate": "datum.arrivals / 1000",
      "as": "arrivals_thousand"
    }
  ],

  "facet": {
    "field": "country",
    "type": "nominal",
    "title": null,
    "sort": [
      "New Zealand",
      "China",
      "United Kingdom",
      "United States of America",
      "India",
      "Japan"
    ],
    "header": {
      "labelFontSize": 14,
      "labelFontWeight": "bold",
      "labelColor": "#1f2a33"
    }
  },

  "columns": 2,
  "spacing": 24,

  "spec": {
    "width": 360,
    "height": 140,

    "mark": {
      "type": "line",
      "strokeWidth": 2,
      "color": "#1f5f8b"
    },

    "encoding": {
      "x": {
        "field": "date",
        "type": "temporal",
        "title": null,
        "axis": {
          "format": "%Y",
          "labelAngle": 0,
          "tickCount": {
            "interval": "year",
            "step": 1
          }
        }
      },
      "y": {
        "field": "arrivals_thousand",
        "type": "quantitative",
        "title": "Arrivals ('000)",
        "axis": {
          "labelFontSize": 10
        }
      },
      "tooltip": [
        {
          "field": "country",
          "type": "nominal",
          "title": "Country"
        },
        {
          "field": "date",
          "type": "temporal",
          "title": "Month",
          "format": "%b %Y"
        },
        {
          "field": "arrivals",
          "type": "quantitative",
          "title": "Arrivals",
          "format": ","
        }
      ]
    }
  },

  "resolve": {
    "scale": {
      "y": "independent"
    }
  },

  "config": {
    "view": {
      "stroke": null
    },
    "axis": {
      "labelFontSize": 10,
      "titleFontSize": 11,
      "gridColor": "#e7e0d6"
    }
  }
};

vegaEmbed("#country_recovery_small_multiples", countryRecoverySmallMultiplesSpec, { actions: false });