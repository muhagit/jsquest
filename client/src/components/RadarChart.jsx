import { Radar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
);

const RadarChart = ({ stats }) => {
    const data = {
        labels: ["Variables", "Logic", "Loops", "Array", "Object", "Function"],
        datasets: [
            {
                label: "Skill Points (XP)",
                data: [
                    stats.variables || 0,
                    stats.logic || 0,
                    stats.loops || 0,
                    stats.array || 0,
                    stats.object || 0,
                    stats.function || 0,
                ],
                backgroundColor: "rgba(6, 182, 212, 0.2)",
                borderColor: "#06b6d4",
                borderWidth: 2,
                pointBackgroundColor: "#22d3ee",
                pointBorderColor: "#fff",
                pointHoverBackgroundColor: "#fff",
                pointHoverBorderColor: "#06b6d4",
            },
        ],
    };

    const options = {
        scales: {
            r: {
                angleLines: { color: "rgba(255, 255, 255, 0.1)" },
                grid: { color: "rgba(255, 255, 255, 0.1)" },
                pointLabels: {
                    color: "#94a3b8",
                    font: {
                        size: 12,
                        weight: "bold",
                        family: "JetBrains Mono",
                    },
                },
                ticks: { display: false, count: 5 },
                suggestedMin: 0,
                suggestedMax: 500, // Sesuaikan dengan skala XP Anda
            },
        },
        plugins: {
            legend: { display: false },
        },
    };

    return (
        <div className="w-full h-full flex items-center justify-center p-4">
            <Radar data={data} options={options} />
        </div>
    );
};

export default RadarChart;
