// Chart 1: Monthly international visitor arrivals
const monthlyArrivalsSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 900,
  "height": 330,
  "data": {
    "url": "./data/monthly_arrivals_abs.csv",
    "format": {
      "type": "csv",
      "parse": {
        "date": "date",
        "year": "number",
        "month_num": "number",
        "arrivals": "number"
      }
    }
  },
  "transform": [
    {
      "filter": "trim(datum.country) == 'Total'"
    },
    {
      "calculate": "datum.arrivals / 1000000",
      "as": "arrivals_million"
    }
  ],
  "layer": [
    {
      "mark": {
        "type": "line",
        "strokeWidth": 3,
        "color": "#1f5f8b"
      },
      "encoding": {
        "x": {
          "field": "date",
          "type": "temporal",
          "title": "Year",
          "axis": {
            "format": "%Y",
            "labelAngle": 0,
            "tickCount": {"interval": "year", "step": 1}
          }
        },
        "y": {
          "field": "arrivals_million",
          "type": "quantitative",
          "title": "Visitor arrivals (millions)",
          "axis": {
            "format": ".1f"
          }
        },
        "tooltip": [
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
    {
      "data": {
        "values": [
          {
            "date": "2020-04-01",
            "arrivals_million": 0.05,
            "label": "International travel collapsed in 2020"
          },
          {
          "date": "2022-03-01",
          "arrivals_million": 0.27,
          "label": "Travel gradually reopened"
            }
        ]
      },
      "mark": {
        "type": "text",
        "align": "left",
        "dx": 8,
        "dy": -8,
        "fontSize": 12,
        "color": "#4d5963"
      },
      "encoding": {
        "x": {
          "field": "date",
          "type": "temporal"
        },
        "y": {
          "field": "arrivals_million",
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
    "axis": {
      "labelFontSize": 12,
      "titleFontSize": 13,
      "gridColor": "#e7e0d6"
    }
  }
};

vegaEmbed("#monthly_arrivals_chart", monthlyArrivalsSpec, { actions: false });


// Chart 2: Indexed recovery compared with 2019 monthly average
const indexedRecoverySpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "width": 900,
  "height": 330,
  "data": {
    "url": "./data/monthly_arrivals_abs.csv",
    "format": {
      "type": "csv",
      "parse": {
        "date": "date",
        "year": "number",
        "month_num": "number",
        "arrivals": "number"
      }
    }
  },
  "transform": [
    {
      "filter": "trim(datum.country) == 'Total'"
    },
    {
      "calculate": "datum.year == 2019 ? datum.arrivals : null",
      "as": "arrivals_2019"
    },
    {
      "joinaggregate": [
        {
          "op": "mean",
          "field": "arrivals_2019",
          "as": "baseline_2019"
        }
      ]
    },
    {
      "calculate": "datum.arrivals / datum.baseline_2019 * 100",
      "as": "recovery_index"
    }
  ],
  "layer": [
    {
      "mark": {
        "type": "line",
        "strokeWidth": 3,
        "color": "#b36b2c"
      },
      "encoding": {
        "x": {
          "field": "date",
          "type": "temporal",
          "title": "Year",
          "axis": {
            "format": "%Y",
            "labelAngle": 0,
            "tickCount": {"interval": "year", "step": 1}
          }
        },
        "y": {
          "field": "recovery_index",
          "type": "quantitative",
          "title": "Index: 2019 monthly average = 100",
          "axis": {
            "format": ".0f"
          }
        },
        "tooltip": [
          {
            "field": "date",
            "type": "temporal",
            "title": "Month",
            "format": "%b %Y"
          },
          {
            "field": "recovery_index",
            "type": "quantitative",
            "title": "Recovery index",
            "format": ".1f"
          }
        ]
      }
    },
    {
      "mark": {
        "type": "rule",
        "strokeDash": [6, 4],
        "color": "#777"
      },
      "encoding": {
        "y": {
          "datum": 100
        }
      }
    },
    {
      "data": {
        "values": [
          {
            "date": "2025-01-01",
            "recovery_index": 100,
            "label": "2019 average level"
          }
        ]
      },
      "mark": {
        "type": "text",
        "align": "left",
        "dx": 8,
        "dy": -8,
        "color": "#555",
        "fontSize": 12
      },
      "encoding": {
        "x": {
          "field": "date",
          "type": "temporal"
        },
        "y": {
          "field": "recovery_index",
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
    "axis": {
      "labelFontSize": 12,
      "titleFontSize": 13,
      "gridColor": "#e7e0d6"
    }
  }
};

vegaEmbed("#indexed_recovery_chart", indexedRecoverySpec, { actions: false });