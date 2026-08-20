import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import DevicesList from '../components/Tables/DeviceList';
const Tables = () => {
  return (
    <>
      <Breadcrumb pageName="Devices" />

      <div className="flex flex-col gap-10">
        <DevicesList />
        {/* <TableOne />
        <TableTwo />
        <TableThree /> */}
      </div>
    </>
  );
};

export default Tables;
