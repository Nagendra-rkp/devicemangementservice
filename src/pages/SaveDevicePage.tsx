import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import SaveDevice from '../components/Tables/SaveDevice';

const SaveDevicePage = () => {
  return (
    <>
      <Breadcrumb pageName="Save Devices" />

      <div className="flex flex-col gap-10">
        <SaveDevice />
      </div>
    </>
  );
};

export default SaveDevicePage;
