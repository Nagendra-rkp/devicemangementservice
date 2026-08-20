import { useEffect } from "react";
import { useSocketData } from "../../SocketProvider";


const ConnectionStatus = () => {
    const { isConnected } = useSocketData();

    return (
        <div className="flex items-center gap-2 justify-end">
            {/* <h4 className="text-lg">Device Name : currentDeviceData?.deviceName</h4> */}
            <div className="relative"> 
                
                <div
                    className={`w-3 h-3 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"
                        }`}
                />

                {isConnected && (
                    <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping" />
                )}
            </div>

            <span
                className={`font-semibold ${isConnected ? "text-green-500" : "text-red-500"
                    }`}
            >
                {isConnected ? "Online" : "Offline"}
            </span>
        </div>
    );
};

export default ConnectionStatus;