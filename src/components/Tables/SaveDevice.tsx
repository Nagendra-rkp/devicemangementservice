import { useState } from 'react'
import { useForm, useFieldArray } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

const SaveDevice = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const guid = uuidv4();
    const { deviceId } = useParams();
    const [hasError, setHasError] = useState<boolean>(false);
    const [isOptionSelected, setIsOptionSelected] = useState<boolean>(false);
    const data = queryClient.getQueryData(["fetchDevices"]);
    const currentDeviceData = data?.filter((d) => d.deviceId === deviceId)?.[0]
    const {
        register,
        control,
        handleSubmit    } = useForm({
        defaultValues: currentDeviceData ?? {
            deviceName: "",
            location: "",
            pollingInterval: "",
            active: true,
            configurations: [
                {
                    parameterType: "VOLTAGE",
                    unit: "V",
                    simulationMinimum: "20",
                    simulationMaximum: "50",
                }, {
                    parameterType: "CURRENT",
                    unit: "A",
                    simulationMinimum: "20",
                    simulationMaximum: "50",
                }, {
                    parameterType: "TEMPERATURE",
                    unit: "°C",
                    simulationMinimum: "20",
                    simulationMaximum: "50",
                }, {
                    parameterType: "FREQUENCY",
                    unit: "Hz",
                    simulationMinimum: "20",
                    simulationMaximum: "50",
                }, {
                    parameterType: "POWER_FACTOR",
                    unit: "kVA",
                    simulationMinimum: "20",
                    simulationMaximum: "50",
                },
            ]
        }
    });
    const { fields } = useFieldArray({
        control,
        name: "configurations"
    });

    const saveDevice = async (payload: any) => {
        const response = await fetch(`/device/${deviceId ? ('update/' + deviceId) : 'createdevice'}`, {
            method: deviceId ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error("Save Failed");
        }

        return response.json();
    };
    
    const togglePolling = async (payload: any) => {
        const response = await fetch(`/device/${deviceId}/polling?enabled=${payload}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error("Update Failed");
        }

        return response.json();
    };

    const mutation = useMutation({
        mutationFn: saveDevice,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["fetchDevices"],
            });
            navigate('../tables')
        },
        onError: (error) => {
            console.log(error.message);
        },
    });

     const mutationTogglePolling = useMutation({
        mutationFn: togglePolling,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["fetchDevices"],
            });
        },
        onError: (error) => {
            console.log(error.message);
        },
    });


    const onSubmit = (data: any) => {
        const requiredFields = [
            "deviceName",
            "location",
            "pollingInterval",
        ];

        const isValid = requiredFields.every(
            (field) => data[field] !== undefined &&
                data[field] !== null &&
                data[field] !== ""
        );
        if (!isValid) { setHasError(true) }
        else {
            let payload = {
                deviceId: deviceId ?? guid,
                ...data,
                deviceName: data?.deviceName?.toUpperCase()
            }
            mutation.mutate(payload);
        }
    };



    return (
        <>
            <form action="#" >
                <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:grid-cols-[500px_1fr]">
                    <div className="grid grid-cols-6 sm:grid-cols-1">
                        <div className="flex flex-col gap-9">
                            <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                                <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
                                    <h3 className="font-medium text-black dark:text-white">
                                        Device Information
                                    </h3>
                                </div>

                                <div className="p-6.5">

                                    <div className="mb-4.5">
                                        <label className="mb-2.5 block text-black dark:text-white">
                                            Device Name <span className="text-meta-1">*</span>
                                        </label>
                                        <input
                                            {...register("deviceName")}
                                            style={{ textTransform: "capitalize" }}
                                            type="text"
                                            placeholder="Enter Device Name"
                                            className="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                        />
                                    </div>

                                    <div className="mb-6">
                                        <label className="mb-2.5 block text-black dark:text-white">
                                            Device Location <span className="text-meta-1">*</span>
                                        </label>
                                        <select
                                            {...register("location")}
                                            className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${isOptionSelected ? 'text-black dark:text-white' : ''
                                                }`}
                                        >
                                            <option value="" disabled className="text-body dark:text-bodydark">
                                                Select your location
                                            </option>
                                            <option value="Transformer Yard" className="text-body dark:text-bodydark">
                                                Transformer Yard
                                            </option>
                                            <option value="Electrical Panels / Switchgear Rooms" className="text-body dark:text-bodydark">
                                                Electrical Panels / Switchgear Rooms
                                            </option>
                                            <option value="Boiler Area" className="text-body dark:text-bodydark">
                                                Boiler Area
                                            </option>
                                            <option value="Furnace Area" className="text-body dark:text-bodydark">
                                                Furnace Area
                                            </option>
                                        </select>
                                    </div>
                                    <div className="mb-6">
                                        <label className="mb-2.5 block text-black dark:text-white">
                                            Polling Interval <span className="text-meta-1">*</span>
                                        </label>
                                        <select
                                            {...register("pollingInterval")}
                                            className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary ${isOptionSelected ? 'text-black dark:text-white' : ''
                                                }`}
                                        >
                                            <option value="" disabled className="text-body dark:text-bodydark">
                                                Select your interval
                                            </option>
                                            <option value="5000" className="text-body dark:text-bodydark">
                                                5 S
                                            </option>
                                            <option value="30000" className="text-body dark:text-bodydark">
                                                30 S
                                            </option>
                                            <option value="60000" className="text-body dark:text-bodydark">
                                                1 Min
                                            </option>
                                            <option value="300000" className="text-body dark:text-bodydark">
                                                5 Mins
                                            </option>
                                        </select>
                                    </div>
                                    <div className="mt-5 mb-5.5 flex items-center justify-between">
                                        <label htmlFor="formCheckbox" className="flex cursor-pointer">
                                            <div className="relative pt-0.5">
                                                <input
                                                    {...register("active")}
                                                    type="checkbox"
                                                    id="formCheckbox"
                                                    className="taskCheckbox sr-only"
                                                    onChange={(e) => { mutationTogglePolling.mutate(e.target.checked)}}
                                                />
                                                <div className="box mr-3 flex h-5 w-5 items-center justify-center rounded border border-stroke dark:border-strokedark">
                                                    <span className="text-white opacity-0">
                                                        <svg
                                                            className="fill-current"
                                                            width="10"
                                                            height="7"
                                                            viewBox="0 0 10 7"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                fillRule="evenodd"
                                                                clipRule="evenodd"
                                                                d="M9.70685 0.292804C9.89455 0.480344 10 0.734667 10 0.999847C10 1.26503 9.89455 1.51935 9.70685 1.70689L4.70059 6.7072C4.51283 6.89468 4.2582 7 3.9927 7C3.72721 7 3.47258 6.89468 3.28482 6.7072L0.281063 3.70701C0.0986771 3.5184 -0.00224342 3.26578 3.785e-05 3.00357C0.00231912 2.74136 0.10762 2.49053 0.29326 2.30511C0.4789 2.11969 0.730026 2.01451 0.992551 2.01224C1.25508 2.00996 1.50799 2.11076 1.69683 2.29293L3.9927 4.58607L8.29108 0.292804C8.47884 0.105322 8.73347 0 8.99896 0C9.26446 0 9.51908 0.105322 9.70685 0.292804Z"
                                                                fill=""
                                                            />
                                                        </svg>
                                                    </span>
                                                </div>
                                            </div>
                                            <p>Polling Enable</p>
                                        </label>

                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-9">
                        <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                            <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
                                <h3 className="font-medium text-black dark:text-white">
                                    Parameters
                                </h3>
                            </div>
                            <div className="p-6.5">

                                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                                    <div className="w-full xl:w-1/4">
                                        <label className="mb-2.5 block text-black dark:text-white">
                                            Parameter Name
                                        </label>
                                    </div>

                                    <div className="w-full xl:w-1/4">
                                        <label className="mb-2.5 block text-black dark:text-white">
                                            Units
                                        </label>

                                    </div>
                                    <div className="w-full xl:w-1/4">
                                        <label className="mb-2.5 block text-black dark:text-white">
                                            Min
                                        </label>

                                    </div>
                                    <div className="w-full xl:w-1/4">
                                        <label className="mb-2.5 block text-black dark:text-white">
                                            Max
                                        </label>

                                    </div>
                                </div>
                                {fields.map((field: any, index: any) => (
                                    <>
                                        <div key={index} className="mb-5 flex flex-col gap-6 xl:flex-row">
                                            <div className="w-full xl:w-1/4">
                                                <input
                                                    {...register(`configurations.${index}.parameterType`)}
                                                    type="text"
                                                    disabled
                                                    className="w-full rounded border-[1.5px] border-stroke bg-transparent py-2 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                                />
                                            </div>

                                            <div className="w-full xl:w-1/4">
                                                <input
                                                    {...register(`configurations.${index}.unit`)}
                                                    type="text"
                                                    placeholder="Enter your units"
                                                    className="w-full rounded border-[1.5px] border-stroke bg-transparent py-2 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                                />
                                            </div>
                                            <div className="w-full xl:w-1/4">
                                                <input
                                                    {...register(`configurations.${index}.simulationMinimum`)}
                                                    type="number"
                                                    min={0}
                                                    max={150}
                                                    placeholder="Enter your min"
                                                    className="w-full rounded border-[1.5px] border-stroke bg-transparent py-2 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                                />
                                            </div>
                                            <div className="w-full xl:w-1/4">
                                                <input
                                                    {...register(`configurations.${index}.simulationMaximum`)}
                                                    type="number"
                                                    min={0}
                                                    max={150}
                                                    placeholder="Enter your max"
                                                    className="w-full rounded border-[1.5px] border-stroke bg-transparent py-2 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                                />
                                            </div>
                                        </div>
                                    </>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex w-full">
                        {hasError && (
                            <div className="flex w-full border-l-6 border-[#F87171] bg-dark bg-opacity-[15%] px-7 py-8 shadow-md dark:bg-dark dark:bg-opacity-30 md:p-9">
                                <div className="w-full">
                                    <h5 className="mb-3 font-semibold text-[#B45454]">
                                        There were one or more errors with your submission
                                    </h5>
                                    <ul>
                                        <li className="leading-relaxed text-[#CD5D5D]">
                                            Please fill required fields
                                        </li>
                                    </ul>
                                </div>
                            </div>)
                        }
                    </div>
                    <div className="mb-4.5 flex flex-col gap-6 xl:flex-row justify-end">
                        <div className="w-full xl:w-1/4">
                            <button onClick={() => { navigate('../tables') }} className="flex w-full justify-center rounded bg-slate-600  p-3 font-medium text-gray hover:bg-opacity-90">
                                Cancel
                            </button>

                        </div>
                        <div className="w-full xl:w-1/4">
                            <button onClick={handleSubmit(onSubmit)} type="submit" className="flex w-full justify-center rounded bg-primary p-3 font-medium text-gray hover:bg-opacity-90">
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
};

export default SaveDevice;
