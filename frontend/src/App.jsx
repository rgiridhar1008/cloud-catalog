import { useEffect, useState } from "react";
import {
  addApp,
  deleteApp,
  getAnalytics,
  getApps,
  getRecommendations,
  updateApp
} from "./api";
import AnalyticsPanel from "./components/AnalyticsPanel";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationTable from "./components/ApplicationTable";
import RecommendationPanel from "./components/RecommendationPanel";
import Toolbar from "./components/Toolbar";

const initialForm = {
  app_id: "",
  name: "",
  version: "",
  category: "",
  usage_count: "",
  dependencies: ""
};

export default function App() {
  const [apps, setApps] = useState([]);
  const [allApps, setAllApps] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalApps: 0,
    mostUsedApps: [],
    categoryDistribution: []
  });
  const [formData, setFormData] = useState(initialForm);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedApp, setSelectedApp] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [message, setMessage] = useState("");

  const loadApps = async () => {
    const data = await getApps();
    setAllApps(data);
    setApps(data);
  };

  const loadAnalytics = async () => {
    setAnalytics(await getAnalytics());
  };

  useEffect(() => {
    loadApps();
    loadAnalytics();
  }, []);

  useEffect(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filtered = allApps.filter((app) => {
      const matchesSearch = normalizedSearch
        ? app.name.toLowerCase().includes(normalizedSearch)
        : true;
      const matchesCategory = selectedCategory ? app.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });

    setApps(filtered);
  }, [allApps, searchTerm, selectedCategory]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setFormData(initialForm);
    setIsEditing(false);
  };

  const parseDependencies = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...formData,
      usage_count: Number(formData.usage_count),
      dependencies: parseDependencies(formData.dependencies)
    };

    try {
      if (isEditing) {
        await updateApp(payload);
        setMessage("Application updated successfully.");
      } else {
        await addApp(payload);
        setMessage("Application added successfully.");
      }

      resetForm();
      await loadApps();
      await loadAnalytics();
    } catch (error) {
      setMessage(error.response?.data?.error || "Failed to save application.");
    }
  };

  const handleEdit = (app) => {
    setFormData({
      ...app,
      dependencies: app.dependencies?.join(", ") || ""
    });
    setIsEditing(true);
  };

  const handleDelete = async (appId) => {
    try {
      await deleteApp(appId);
      setMessage("Application deleted successfully.");
      if (selectedApp?.app_id === appId) {
        setSelectedApp(null);
        setRecommendations([]);
      }
      await loadApps();
      await loadAnalytics();
    } catch (error) {
      setMessage(error.response?.data?.error || "Failed to delete application.");
    }
  };

  const handleRecommend = async (app) => {
    setSelectedApp(app);
    try {
      setRecommendations(await getRecommendations(app.app_id));
      setMessage("");
    } catch (error) {
      setMessage(error.response?.data?.error || "Failed to fetch recommendations.");
    }
  };

  const handleResetFilters = async () => {
    setSearchTerm("");
    setSelectedCategory("");
  };

  const categories = ["AI", "DevOps", "Storage", "Security", "Analytics", "Database"];

  return (
    <div className="page-shell">
      <header className="hero">
        <div>
          <span className="eyebrow">Intelligent Catalog Dashboard</span>
          <h1>Intelligent Cloud Application Catalog System</h1>
          <p>
            Manage cloud applications, track versions and dependencies, discover related tools,
            and monitor adoption using a single dashboard.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <span>Total Apps</span>
            <strong>{analytics.totalApps}</strong>
          </div>
          <div className="stat-card">
            <span>Tracked Categories</span>
            <strong>{analytics.categoryDistribution.length}</strong>
          </div>
        </div>
      </header>

      {message && <div className="message-banner">{message}</div>}

      <main className="dashboard-grid">
        <div className="left-column">
          <ApplicationForm
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            isEditing={isEditing}
            onCancel={resetForm}
          />
          <RecommendationPanel selectedApp={selectedApp} recommendations={recommendations} />
        </div>

        <div className="right-column">
          <Toolbar
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
            categories={categories}
            onSearchChange={setSearchTerm}
            onCategoryChange={setSelectedCategory}
            onReset={handleResetFilters}
          />
          <ApplicationTable
            apps={apps}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onRecommend={handleRecommend}
          />
          <AnalyticsPanel analytics={analytics} />
        </div>
      </main>
    </div>
  );
}
