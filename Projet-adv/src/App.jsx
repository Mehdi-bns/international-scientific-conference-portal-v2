import { Navigate, Route, Routes } from "react-router-dom";
import AgendaPage from "./pages/AgendaPage";
import ActionPage from "./pages/ActionPage";
import CertificatePreviewPage from "./pages/CertificatePreviewPage";
import CommitteePage from "./pages/CommitteePage";
import EventDetailPage from "./pages/EventDetailPage";
import EventExplorerPage from "./pages/EventExplorerPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import MySubmissionsPage from "./pages/MySubmissionsPage";
import PaperSubmissionPage from "./pages/PaperSubmissionPage";
import RegistrationPage from "./pages/RegistrationPage";
import SignUpPage from "./pages/SignUpPage";
import SpeakerProfilePage from "./pages/SpeakerProfilePage";
import SpeakersPage from "./pages/SpeakersPage";
import SubmissionDetailPage from "./pages/SubmissionDetailPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import SingleEndpointExamplePage from "./pages/examples/SingleEndpointExamplePage";
import CombinedEndpointsExamplePage from "./pages/examples/CombinedEndpointsExamplePage";
import StaticDerivedExamplePage from "./pages/examples/StaticDerivedExamplePage";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/explorer" element={<EventExplorerPage />} />
      <Route path="/events/:eventId" element={<EventDetailPage />} />
      <Route path="/speakers" element={<SpeakersPage />} />
      <Route path="/speakers/:speakerId" element={<SpeakerProfilePage />} />
      <Route path="/agenda" element={<AgendaPage />} />
      <Route path="/committee" element={<CommitteePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<SignUpPage />} />
      <Route path="/registration" element={<RegistrationPage />} />
      <Route path="/submit-paper" element={<PaperSubmissionPage />} />
      <Route path="/dashboard" element={<UserDashboardPage />} />
      <Route path="/submissions" element={<MySubmissionsPage />} />
      <Route path="/submissions/:submissionId" element={<SubmissionDetailPage />} />
      <Route path="/certificates" element={<CertificatePreviewPage />} />
      <Route path="/action/:actionId" element={<ActionPage />} />
      <Route path="/examples/single" element={<SingleEndpointExamplePage />} />
      <Route path="/examples/combined" element={<CombinedEndpointsExamplePage />} />
      <Route path="/examples/static" element={<StaticDerivedExamplePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
