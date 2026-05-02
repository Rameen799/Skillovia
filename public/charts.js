document.addEventListener("DOMContentLoaded", () => {
  if (!summary || !Array.isArray(summary)) return;

  const labels = summary.map(s => s.courseTitle || "Course");
  const lessons = summary.map(s => s.lessonsCompleted || 0);
  const quizzes = summary.map(s => s.quizzesTaken || 0);
  const avgScores = summary.map(s => Number(s.avgScore) || 0);

  const ctx = document.getElementById("progressChart")?.getContext("2d");
  if (!ctx) return;

  new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Lessons Completed",
          data: lessons,
          backgroundColor: "rgba(0, 255, 200, 0.6)",
        },
        {
          label: "Quizzes Taken",
          data: quizzes,
          backgroundColor: "rgba(0, 180, 255, 0.6)",
        },
        {
          label: "Avg Score",
          data: avgScores,
          backgroundColor: "rgba(255, 255, 0, 0.6)",
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: "rgba(255,255,255,0.1)" },
          ticks: { color: "#fff" }
        },
        x: {
          grid: { color: "rgba(255,255,255,0.1)" },
          ticks: { color: "#fff" }
        }
      },
      plugins: {
        legend: { labels: { color: "#fff" } }
      }
    }
  });
});
