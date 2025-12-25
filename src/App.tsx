
import { AuthProvider } from './context/AuthContext';
import './index.css';
import AppRouter from './routes/AppRouter';
import 'leaflet/dist/leaflet.css';



function App() {

  return (
    <>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </>
  );

}

export default App;