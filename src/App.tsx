import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import CreateClassroomPage from './pages/CreateClassroomPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/classrooms/create" replace />} />
        <Route path="/home" element={<div>Home page</div>} />
        <Route path="/classrooms/create" element={<CreateClassroomPage />} />
        <Route path="/classroomnew" element={<div>Classroom created</div>} />
        <Route path="*" element={<Navigate to="/classrooms/create" replace />} />
      </Route>
    </Routes>
  );
}
