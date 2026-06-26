/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { config, lien } from "static/Lien";

const ReportAreaChart = () => {
  const [options, setOptions] = useState();
  const [series, setSerie] = useState();
  const [donner, setDonner] = useState();

  const loadingData = () => {
    if (donner && donner.length > 0) {
      try {
        let table = [];
        let option = [];
        for (let i = 0; i < donner.length; i++) {
          table.push(donner[i].total);
          option.push(donner[i]._id);
        }

        setOptions({
          chart: {
            id: "basic-bar",
          },
          xaxis: {
            categories: option,
          },
        });
        setSerie([
          {
            name: "Demande au total",
            data: table,
          },
        ]);
      } catch (error) {
        console.log(error);
      }
    }
  };
  const [load, setLoad] = useState(false);
  const loading = async () => {
    setLoad(true);
    try {
      const response = await axios.get(
        lien + "/demandePourChaquePeriode",
        config,
      );
      if (response.status !== 200) {
        window.location.replace("/login");
      } else {
        setDonner(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    loading();
  }, []);
  useEffect(() => {
    loadingData();
  }, [donner]);

  return (
    <div>
      {load ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "20rem",
          }}
        >
          <p style={{ textAlign: "center" }}>Loading...</p>
        </div>
      ) : (
        options &&
        series && (
          <ReactApexChart
            options={options}
            series={series}
            type="line"
            height={345}
          />
        )
      )}
    </div>
  );
};

export default ReportAreaChart;
