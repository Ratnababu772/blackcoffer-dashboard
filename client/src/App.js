import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

function App() {
  const [data, setData] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [searchText, setSearchText] = useState("");
  const [selectedSector, setSelectedSector] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/data")
      .then((res) => {
  setData(res.data);
  setLoading(false);
})
      .catch((err) => {
        console.log(err);
      });
  }, []);

 const filteredData = data.filter((item) => {
  if (loading) {
  return (
    <h1 style={{ textAlign: "center", marginTop: "50px" }}>
      Loading Dashboard...
    </h1>
  );
}
  return (
    (selectedRegion === "" ||
      item.region === selectedRegion) &&
    (selectedYear === "" ||
      item.end_year?.toString() === selectedYear) &&
    (searchText === "" ||
      item.topic?.toLowerCase().includes(searchText.toLowerCase()) ||
      item.country?.toLowerCase().includes(searchText.toLowerCase())) &&
    (selectedSector === "" ||
      item.sector === selectedSector) &&
    (selectedTopic === "" ||
      item.topic === selectedTopic) &&
    (selectedRegion === "" ||
      item.region === selectedRegion)
  );
});

const intensityData = filteredData.slice(0, 10);

  const countryData = [
    ...new Map(
      filteredData.map((item) => [
        item.country,
        {
          country: item.country || "Unknown",
          intensity: item.intensity || 0,
        },
      ])
    ).values(),
  ].slice(0, 5);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A"];
  const relevanceData = filteredData.slice(0, 10);
  const totalTopics = new Set(
  filteredData.map((item) => item.topic)
).size;

const totalRegions = new Set(
  filteredData.map((item) => item.region)
).size;

  return (
    <div
  style={{
    padding: "20px",
    fontFamily: "Arial",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
  }}
>
    <div
  style={{
    background: "#0f172a",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
  }}
>
  <h1>Blackcoffer Dashboard</h1>

  <p style={{ fontSize: "18px" }}>
    Data Analytics Visualization
  </p>
</div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "white",
            boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>Total Records</h2>
          <p>{data.length}</p>
        </div>

        <div
          style={{
            flex: 1,
            background: "white",
            boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>Countries</h2>
          <p>{countryData.length}</p>
        </div>
        <div
  style={{
    flex: 1,
    background: "white",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
    padding: "20px",
    borderRadius: "10px",
  }}
>
  <h2>Topics</h2>
  <p>{totalTopics}</p>
</div>

<div
  style={{
    flex: 1,
    background: "white",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
    padding: "20px",
    borderRadius: "10px",
  }}
>
  <h2>Regions</h2>
  <p>{totalRegions}</p>
</div>
      </div>
<div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "20px",
  }}
>
  <select
    value={selectedCountry}
    onChange={(e) => setSelectedCountry(e.target.value)}
    style={{
      padding: "10px",
      width: "250px",
      borderRadius: "5px",
    }}
  >
    <option value="">All Countries</option>

    {[...new Set(data.map((item) => item.country))]
      .filter(Boolean)
      .map((country, index) => (
        <option key={index} value={country}>
          {country}
        </option>
      ))}
  </select>

  <select
    value={selectedTopic}
    onChange={(e) => setSelectedTopic(e.target.value)}
    style={{
      padding: "10px",
      width: "250px",
      borderRadius: "5px",
    }}
  >
    <option value="">All Topics</option>

    {[...new Set(data.map((item) => item.topic))]
      .filter(Boolean)
      .map((topic, index) => (
        <option key={index} value={topic}>
          {topic}
        </option>
      ))}
  </select>
  <select
  value={selectedRegion}
  onChange={(e) => setSelectedRegion(e.target.value)}
  style={{
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
  }}
>
  <option value="">All Regions</option>

  {[...new Set(data.map((item) => item.region))]
    .filter(Boolean)
    .map((region, index) => (
      <option key={index} value={region}>
        {region}
      </option>
    ))}
</select>
<select
  value={selectedYear}
  onChange={(e) => setSelectedYear(e.target.value)}
  style={{
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
  }}
>
  <option value="">All Years</option>

  {[...new Set(data.map((item) => item.end_year))]
    .filter(Boolean)
    .map((year, index) => (
      <option key={index} value={year}>
        {year}
      </option>
    ))}
</select>
<input
  type="text"
  placeholder="Search Topic or Country"
  value={searchText}
  onChange={(e) => setSearchText(e.target.value)}
  style={{
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  }}
/>
<select
  value={selectedSector}
  onChange={(e) => setSelectedSector(e.target.value)}
  style={{
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
  }}
>
  <option value="">All Sectors</option>

  {[...new Set(data.map((item) => item.sector))]
    .filter(Boolean)
    .map((sector, index) => (
      <option key={index} value={sector}>
        {sector}
      </option>
    ))}
</select>
</div>
<div
  style={{
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
  }}
>
  <h2>Intensity Chart</h2>

  <ResponsiveContainer width="100%" height={400}>
    <BarChart data={intensityData}>
      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="country" />

      <YAxis />

      <Tooltip />

      <Bar dataKey="intensity" fill="#8884d8" />
    </BarChart>
  </ResponsiveContainer>
</div>
<div
  style={{
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
  }}
>
    

      <h2 style={{ marginTop: "50px" }}>Country Distribution</h2>

      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={countryData}
            dataKey="intensity"
            nameKey="country"
            outerRadius={150}
            label
          >
            {countryData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
</div>
<div
  style={{
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
  }}
>
      <h2 style={{ marginTop: "50px" }}>Relevance Chart</h2>

<ResponsiveContainer width="100%" height={400}>
  <LineChart data={relevanceData}>
    <CartesianGrid strokeDasharray="3 3" />

    <XAxis dataKey="country" />

    <YAxis />

    <Tooltip />

    <Line
      type="monotone"
      dataKey="relevance"
      stroke="#ff7300"
    />
  </LineChart>
</ResponsiveContainer>
</div>
<h2 style={{ marginTop: "50px" }}>Top Insights</h2>

<div
  style={{
    overflowX: "auto",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
  }}
>
  <table
    style={{
      width: "100%",
      borderCollapse: "collapse",
    }}
  >
    <thead>
      <tr style={{ background: "#1e293b", color: "white" }}>
        <th style={{ padding: "10px" }}>Country</th>
        <th style={{ padding: "10px" }}>Topic</th>
        <th style={{ padding: "10px" }}>Region</th>
        <th style={{ padding: "10px" }}>Intensity</th>
        <th style={{ padding: "10px" }}>Relevance</th>
      </tr>
    </thead>

    <tbody>
      {filteredData.slice(0, 10).map((item, index) => (
        <tr
          key={index}
          style={{
            textAlign: "center",
            borderBottom: "1px solid #ddd",
          }}
        >
          <td style={{ padding: "10px" }}>
            {item.country || "N/A"}
          </td>

          <td style={{ padding: "10px" }}>
            {item.topic || "N/A"}
          </td>

          <td style={{ padding: "10px" }}>
            {item.region || "N/A"}
          </td>

          <td style={{ padding: "10px" }}>
            {item.intensity || 0}
          </td>

          <td style={{ padding: "10px" }}>
            {item.relevance || 0}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </div>
  );
}
<footer
  style={{
    textAlign: "center",
    marginTop: "40px",
    padding: "20px",
    color: "#555",
  }}
>
  <p>
    Blackcoffer Visualization Dashboard | Developed by Ratna Babu
  </p>
</footer>

export default App;