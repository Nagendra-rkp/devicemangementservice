import Breadcrumb from './components/Breadcrumbs/Breadcrumb';
import WebSocketTest from './WebSocketTest';

const SaveDevicePage = () => {
  return (
    <>
      <Breadcrumb pageName="Save Devices" />

      <div className="flex flex-col gap-10">
        <WebSocketTest />
      </div>
    </>
  );
};

export default SaveDevicePage;
