import React, { useState, useEffect } from 'react';
import ChartOne from '../../components/Charts/ChartOne';
import ChartTwo from '../../components/Charts/ChartTwo';
import ConnectionStatus from './ConnectionStatus';
import { SocketProvider } from '../../SocketProvider';
import KPICards from './KPICards';
import ChartThree from '../../components/Charts/ChartThree';
import { useParams } from "react-router-dom";
import Loader from '../../common/Loader';
 
const DeviceDashboard: React.FC = () => {
    const [refresh, setRefresh] = useState(true)
    const { deviceId } = useParams();
 
    useEffect(() =>{
        setRefresh(false)
        setTimeout(() => {
            setRefresh(true)
        }, 1000);
    },[deviceId])
 
    return (
        <SocketProvider>
            {refresh && (
                <>
                    <KPICards />
                    <div className="mt-4 grid grid-cols-12 gap-4 md:mt-6 md:gap-6 2xl:mt-7.5 2xl:gap-7.5" >
                        <ChartOne />
                        <ChartTwo />
                        <ChartThree />
                    </div>
                </>
            )}
            {!refresh && (<>
             <div className="flex h-screen items-center justify-center">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
            </div>
            </>)}
        </SocketProvider>
    );
};
 
export default DeviceDashboard;