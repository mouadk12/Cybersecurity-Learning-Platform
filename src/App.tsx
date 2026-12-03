import React from 'react';
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useParams,
} from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import DomainsBrowser from './pages/DomainsBrowser';
import ToolPage from './pages/ToolPage';
import AssessmentPage from './pages/AssessmentPage';
import NotFound from './pages/NotFound';

const ToolRoute: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  if (!toolId) return <NotFound />;
  return <ToolPage toolId={toolId} />;
};

const AssessmentRoute: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  if (!toolId) return <NotFound />;
  return <AssessmentPage toolId={toolId} />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/domains" element={<DomainsBrowser />} />
        <Route path="/tools/:toolId" element={<ToolRoute />} />
        <Route
          path="/tools/:toolId/assessment"
          element={<AssessmentRoute />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
