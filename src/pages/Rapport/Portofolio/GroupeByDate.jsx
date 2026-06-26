import _ from 'lodash';
import { useMemo, useState } from 'react';
import './portofolio.style.css';

function GroupeByDate({ data = [] }) {
  const [typedata, setType] = useState('all');
  const { dates, agents, moisGroupes, stats } = useMemo(() => {
    const dates = _.sortBy(_.uniq(data.map((d) => d.dateSave)));
    const agents = _.uniq(data.map((d) => d.agent));

    const stats = {};

    (typedata === 'all' ? data : _.filter(data, { type: typedata })).forEach(
      ({ agent, dateSave }) => {
        if (!stats[agent]) stats[agent] = {};
        stats[agent][dateSave] = (stats[agent][dateSave] || 0) + 1;
      }
    );

    const moisGroupes = _.groupBy(dates, (date) => {
      const d = new Date(date);
      return `${d.getFullYear()}-${d.getMonth()}`;
    });
    console.log(stats);
    return {
      dates,
      agents,
      moisGroupes,
      stats,
    };
  }, [data, typedata]);

  return (
    <div className="table-container">
      <table className="rapport-table">
        <thead>
          <tr>
            <th rowSpan={2} className="sticky-col colonne_pa">
              <select onChange={(event) => setType(event.target.value)}>
                <option value="all">ALL</option>
                <option value="Reachable">REACHABLE</option>
                <option value="Unreachable">UNREACHABLE</option>
                <option value="Remind">REMIND</option>
              </select>
            </th>

            {Object.entries(moisGroupes).map(([mois, jours]) => {
              const d = new Date(jours[0]);

              return (
                <th key={mois} colSpan={jours.length} className="month-header">
                  {d.toLocaleDateString('fr-FR', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </th>
              );
            })}

            <th rowSpan={2} className="total-header">
              Total
            </th>
          </tr>

          <tr>
            {Object.values(moisGroupes)
              .flat()
              .map((date) => (
                <th key={date} className="day-header">
                  {new Date(date).getDate()}
                </th>
              ))}
          </tr>
        </thead>

        <tbody>
          {agents.map((agent) => (
            <tr key={agent}>
              <td className="sticky-col agent-name">{agent}</td>

              {dates.map((date) => (
                <td key={date}>{stats[agent]?.[date] || ''}</td>
              ))}

              <td className="total-cell">
                {Object.values(stats[agent] || {}).reduce((a, b) => a + b, 0)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GroupeByDate;
