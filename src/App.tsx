import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import Loader from './common/Loader';
import PageTitle from './components/PageTitle';
import DeviceDashboard from './pages/Dashboard/DeviceDashboard';
import Tables from './pages/Tables';
import SaveDevicePage from './pages/SaveDevicePage';
import Alerts from './pages/UiElements/Alerts';
import Buttons from './pages/UiElements/Buttons';
import DefaultLayout from './layout/DefaultLayout';
import WebSocketTestPage from './WebSocketTestPage';
import IntroductionPage from './pages/IntroductionPage';

function App() {
  const [loading, setLoading] = useState<boolean>(true);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return loading ? (
    <Loader />
  ) : (
    <DefaultLayout>
      <Routes>
        <Route
          index
          path="/"
          element={
            <>
              <PageTitle title="IntroductionPage" />
              <IntroductionPage />
            </>
          }
        />
        <Route
          path="/:deviceId"
          element={
            <>
              <PageTitle title="Device Dashboard " />
              <DeviceDashboard />
            </>
          }
        />
       
        <Route
          path="/tables"
          element={
            <>
              <PageTitle title="LTTS - Devices" />
              <Tables />
            </>
          }
        />
        <Route
          path="/ui/alerts"
          element={
            <>
              <PageTitle title="LTTS - Alerts" />
              <Alerts />
            </>
          }
        />
        <Route
          path="/ui/buttons"
          element={
            <>
              <PageTitle title="LTTS - Buttons" />
              <Buttons />
            </>
          }
        />
        <Route
          path="/saveDevice"
          element={
            <>
              <PageTitle title="Save Device" />
              <SaveDevicePage />
            </>
          }
        />
        <Route
          path="/saveDevice/:deviceId"
          element={
            <>
              <PageTitle title="Save Device" />
              <SaveDevicePage />
            </>
          }
        /> <Route
          path="/WebSocketTest"
          element={
            <>
              <PageTitle title="Save Device" />
              <WebSocketTestPage />
            </>
          }
        />
      </Routes>
    </DefaultLayout>
  );
}

export default App;
