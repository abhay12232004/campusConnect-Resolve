import { useEffect } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";

const TOUR_KEY = "campus_tour_done";

export const useTourGuide = () => {
  const startTour = () => {
    const driverObj = driver({
      showProgress: true,
      animate: true,
      smoothScroll: true,
      allowClose: true,
      overlayColor: "#0B1020",
      overlayOpacity: 0.85,
      popoverClass: "campus-tour-popover",
      progressText: "{{current}} of {{total}}",
      nextBtnText: "Next →",
      prevBtnText: "← Back",
      doneBtnText: "Let's Go! 🎉",
      steps: [
        {
          element: "#tour-logo",
          popover: {
            title: "👋 Welcome to CampusConnect Resolve",
            description:
              "Your AI-powered campus grievance platform. Let's take a quick tour to get you up to speed!",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#tour-raise-btn",
          popover: {
            title: "📝 Raise a Complaint",
            description:
              "Click here to submit a new complaint. Our AI automatically routes it to the right department — Hostel, Academics, or Food.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#tour-stats",
          popover: {
            title: "📊 Your Activity Stats",
            description:
              "Track how many complaints are Pending, In Review, or Resolved — all at a glance.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: "#tour-activity",
          popover: {
            title: "🕒 Recent Activity",
            description:
              "See your latest complaints and their current status here. Click 'View All' to see the full history.",
            side: "top",
            align: "start",
          },
        },
        {
          element: "#tour-quick-actions",
          popover: {
            title: "⚡ Quick Actions",
            description:
              "Shortcuts to raise a new complaint or check your existing ones — one click away.",
            side: "left",
            align: "start",
          },
        },
        {
          element: "#tour-theme-toggle",
          popover: {
            title: "🌙 Dark / Light Mode",
            description:
              "Toggle between dark and light mode with a beautiful animated transition. Try it!",
            side: "bottom",
            align: "end",
          },
        },
        {
          element: "#tour-sidebar",
          popover: {
            title: "🗺️ Navigation Sidebar",
            description:
              "Use this sidebar to navigate between your Dashboard, Complaints, and Lost & Found — all from one place.",
            side: "right",
            align: "start",
          },
        },
      ],
      onDestroyed: () => {
        localStorage.setItem(TOUR_KEY, "true");
      },
    });

    driverObj.drive();
  };

  const startAutoTourIfFirst = () => {
    const done = localStorage.getItem(TOUR_KEY);
    if (!done) {
      // Delay so the page fully renders first
      setTimeout(() => startTour(), 1200);
    }
  };

  return { startTour, startAutoTourIfFirst };
};
