import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { HomePage } from './pages/HomePage';
import { ToolDirectoryPage } from './pages/ToolDirectoryPage';
import { CategoryPage } from './pages/CategoryPage';
import { CategoriesDirectoryPage } from './pages/CategoriesDirectoryPage';
import { ToolDetailsPage } from './pages/ToolDetailsPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { OnlineEarningArticlePage } from './pages/OnlineEarningArticlePage';
import { ChatGptGeminiFreeCreditsPage } from './pages/ChatGptGeminiFreeCreditsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="tools" element={<ToolDirectoryPage />} />
          <Route path="categories" element={<CategoriesDirectoryPage />} />
          <Route path="category/:categorySlug" element={<CategoryPage />} />
          <Route path="tool/:toolId" element={<ToolDetailsPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="admin" element={<AdminDashboardPage />} />
          {/* Online Earning in Pakistan Article Routes */}
          <Route path="online-earning-in-pakistan" element={<OnlineEarningArticlePage />} />
          <Route path="article/online-earning-in-pakistan" element={<OnlineEarningArticlePage />} />
          <Route path="article" element={<OnlineEarningArticlePage />} />
          {/* ChatGPT & Gemini Unlimited Credits Free Article Routes */}
          <Route path="chatgpt-gemini-free-credits" element={<ChatGptGeminiFreeCreditsPage />} />
          <Route path="article/chatgpt-gemini-free-credits" element={<ChatGptGeminiFreeCreditsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
