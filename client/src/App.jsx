import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import LoadingPage from './components/LoadingPage';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const PortalLandingPage = lazy(() => import('./pages/PortalLandingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const AdminSetupPage = lazy(() => import('./pages/AdminSetupPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('./pages/AdminUsersPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const SubjectsPage = lazy(() => import('./pages/SubjectsPage'));
const SubjectDetailPage = lazy(() => import('./pages/SubjectDetailPage'));
const ModulesPage = lazy(() => import('./pages/ModulesPage'));
const DataScienceWorkspacePage = lazy(() => import('./pages/DataScienceWorkspacePage'));
const DataScienceReaderPage = lazy(() => import('./pages/DataScienceReaderPage'));
const QuickAccessPage = lazy(() => import('./pages/QuickAccessPage'));
const CodingPracticePage = lazy(() => import('./pages/CodingPracticePage'));
const ToolsPage = lazy(() => import('./pages/ToolsPage'));
const ToolDetailPage = lazy(() => import('./pages/ToolDetailPage'));
const CloudLibraryPage = lazy(() => import('./pages/CloudLibraryPage'));
const CloudModulesPage = lazy(() => import('./pages/CloudModulesPage'));
const CloudToolsPage = lazy(() => import('./pages/CloudToolsPage'));
const CloudLearningPage = lazy(() => import('./pages/CloudLearningPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const PublicResumePage = lazy(() => import('./pages/PublicResumePage'));
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'));
const CareerPreparationPage = lazy(() => import('./pages/CareerPreparationPage'));
const PublicPortfolioPage = lazy(() => import('./pages/PublicPortfolioPage'));
const DigitalLibraryPage = lazy(() => import('./pages/DigitalLibraryPage'));
const BookDetailPage = lazy(() => import('./pages/BookDetailPage'));
const BorrowingHistoryPage = lazy(() => import('./pages/BorrowingHistoryPage'));
const LibraryAdminPage = lazy(() => import('./pages/LibraryAdminPage'));
const ModulePreviewPage = lazy(() => import('./pages/ModulePreviewPage'));
const EducationalSectionPage = lazy(() => import('./pages/EducationalSectionPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const modulePaths = [
  '/my-learning',
  '/lab-experiments',
  '/study-materials',
  '/references',
  '/images',
  '/assignments',
  '/quizzes-tests',
  '/datasets',
  '/settings',
];

export function AppRoutes() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Routes>
        <Route path="/login" element={<Navigate to="/dashboard" replace />} />
        <Route path="/student/login" element={<LoginPage />} />
        <Route path="/admin/login" element={<LoginPage role="admin" />} />
        <Route path="/admin/setup" element={<AdminSetupPage />} />
        <Route path="/register" element={<Navigate to="/dashboard" replace />} />
        <Route path="/portfolio/:slug" element={<PublicPortfolioPage />} />
        <Route path="/modules/data-science/:moduleId/read/:materialId" element={<DataScienceReaderPage />} />
        <Route path="/" element={<PortalLandingPage />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
          <Route path="/admin/users/create" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsersPage /></ProtectedRoute>} />
          <Route path="/modules" element={<ModulesPage />} />
          <Route path="/modules/data-science" element={<DataScienceWorkspacePage />} />
          <Route path="/modules/data-science/:moduleId" element={<DataScienceWorkspacePage />} />
          <Route path="/coding-practice" element={<CodingPracticePage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/tools/:toolKey" element={<ToolDetailPage />} />
          <Route path="/cloud-aws" element={<CloudLibraryPage />} />
          <Route path="/cloud-aws/modules" element={<CloudModulesPage />} />
          <Route path="/cloud-aws/tools" element={<CloudToolsPage />} />
          <Route path="/cloud-aws/learning" element={<CloudLearningPage />} />
          <Route path="/projects" element={<ProtectedRoute allowedRoles={['student']}><ProjectsPage /></ProtectedRoute>} />
          <Route path="/my-resume" element={<PublicResumePage />} />
          <Route path="/my-resume/edit" element={<ProtectedRoute allowedRoles={['student']}><ResumePage /></ProtectedRoute>} />
          <Route path="/certificates" element={<ProtectedRoute allowedRoles={['student']}><CertificatesPage /></ProtectedRoute>} />
          <Route path="/career-preparation" element={<ProtectedRoute allowedRoles={['student']}><CareerPreparationPage /></ProtectedRoute>} />
          <Route path="/digital-library" element={<DigitalLibraryPage />} />
          <Route path="/digital-library/books/:bookId" element={<BookDetailPage />} />
          <Route path="/library/my-borrowing" element={<ProtectedRoute allowedRoles={['student']}><BorrowingHistoryPage /></ProtectedRoute>} />
          <Route path="/library/admin" element={<ProtectedRoute allowedRoles={['admin']}><LibraryAdminPage /></ProtectedRoute>} />
          <Route path="/my-subjects" element={<SubjectsPage />} />
          <Route path="/my-subjects/:subjectId" element={<ProtectedRoute allowedRoles={['student']}><SubjectDetailPage /></ProtectedRoute>} />
          <Route path="/quick-access" element={<QuickAccessPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route
            path="/my-profile"
            element={<ProtectedRoute allowedRoles={['student']}><ProfilePage /></ProtectedRoute>}
          />
          {modulePaths.map((path) => (
            <Route key={path} path={path} element={<EducationalSectionPage />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
