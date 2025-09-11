import React, { useState } from "react";
import { Calendar } from "lucide-react";

const EcoCalendar = () => {
  const [events, setEvents] = useState([
    {
      date: "2025-09-12",
      time: "08:30",
      currency: "USD",
      event: "CPI m/m",
      impact: "High",
      actual: "0.5%",
      forecast: "0.6%",
      previous: "0.4%",
    },
    {
      date: "2025-09-13",
      time: "10:00",
      currency: "EUR",
      event: "ECB Interest Rate Decision",
      impact: "Medium",
      actual: "0.25%",
      forecast: "0.25%",
      previous: "0.25%",
    },
    {
      date: "2025-09-14",
      time: "12:00",
      currency: "GBP",
      event: "Retail Sales m/m",
      impact: "Medium",
      actual: "0.8%",
      forecast: "0.7%",
      previous: "0.5%",
    },
    {
      date: "2025-09-15",
      time: "09:00",
      currency: "AUD",
      event: "RBA Rate Statement",
      impact: "Low",
      actual: "0.1%",
      forecast: "0.1%",
      previous: "0.0%",
    },
    {
      date: "2025-09-16",
      time: "14:30",
      currency: "USD",
      event: "Non-Farm Payrolls (NFP)",
      impact: "High",
      actual: "210K",
      forecast: "200K",
      previous: "180K",
    },
  ]);

  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-3 mb-4">
          <Calendar className="w-10 h-10 text-[#00C853]" />
          <h1 className="text-4xl font-bold text-white">
            Economic <span className="text-[#00C853]">Calendar</span>
          </h1>
        </div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Track upcoming economic events that impact the markets. Stay informed
          to make smarter trading decisions.
        </p>
      </div>

      <div className="overflow-x-auto bg-[#111111] rounded-2xl border border-gray-800 shadow-lg">
        <table className="min-w-full divide-y divide-gray-700 text-left">
          <thead className="bg-[#1a1a1a]">
            <tr>
              <th className="px-6 py-3 text-gray-400 font-semibold">Date</th>
              <th className="px-6 py-3 text-gray-400 font-semibold">Time</th>
              <th className="px-6 py-3 text-gray-400 font-semibold">
                Currency
              </th>
              <th className="px-6 py-3 text-gray-400 font-semibold">Event</th>
              <th className="px-6 py-3 text-gray-400 font-semibold">Impact</th>
              <th className="px-6 py-3 text-gray-400 font-semibold">Actual</th>
              <th className="px-6 py-3 text-gray-400 font-semibold">
                Forecast
              </th>
              <th className="px-6 py-3 text-gray-400 font-semibold">
                Previous
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {events.map((ev, idx) => (
              <tr key={idx} className="hover:bg-[#00C853]/10 transition">
                <td className="px-6 py-3 text-gray-300">{ev.date}</td>
                <td className="px-6 py-3 text-gray-300">{ev.time}</td>
                <td className="px-6 py-3 text-gray-300 font-semibold">
                  {ev.currency}
                </td>
                <td className="px-6 py-3 text-gray-300">{ev.event}</td>
                <td
                  className={`px-6 py-3 font-semibold ${
                    ev.impact === "High"
                      ? "text-red-500"
                      : ev.impact === "Medium"
                      ? "text-yellow-400"
                      : "text-green-400"
                  }`}
                >
                  {ev.impact}
                </td>
                <td className="px-6 py-3 text-gray-300">{ev.actual}</td>
                <td className="px-6 py-3 text-gray-300">{ev.forecast}</td>
                <td className="px-6 py-3 text-gray-300">{ev.previous}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-gray-500 text-sm mt-4 text-center">
        * Data is for illustrative purposes. For live updates, connect to an
        API.
      </p>
    </section>
  );
};

export default EcoCalendar;
