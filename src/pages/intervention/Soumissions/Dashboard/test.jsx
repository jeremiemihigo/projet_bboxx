import _ from 'lodash';
import React from 'react';
import Chart from 'react-apexcharts';

function TechnicienGraphique({ donner, groupe, type }) {
  const [result, setResult] = React.useState({ categories: [], series: [] });
  const data = {
    options: {
      chart: {
        id: 'basic-bar',
      },
      xaxis: {
        categories: result.categories,
      },
      colors: ['#002d72'],
    },
    series: [
      {
        name: 'series-1',
        data: result.series,
      },
    ],
  };
  React.useEffect(() => {
    if (donner) {
      let categories = [];
      let series = [];
      const groupeBy = Object.keys(_.groupBy(donner, groupe));
      for (let i = 0; i < groupeBy.length; i++) {
        categories.push(groupeBy[i]);
        series.push(
          donner.filter((x) => x['' + groupe] === groupeBy[i]).length
        );
      }
      setResult({ categories, series });
    }
  }, [donner]);
  return (
    <div className="app">
      <div className="row">
        <div className="mixed-chart">
          <Chart
            options={data.options}
            series={data.series}
            type={type}
            height="400"
          />
        </div>
      </div>
    </div>
  );
}

export default TechnicienGraphique;
