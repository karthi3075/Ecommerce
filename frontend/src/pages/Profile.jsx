import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import axios from "axios"
import { toast } from "react-toastify"
import Loading from "../components/Loading"
import { CircleUserRoundIcon, UserCheck } from 'lucide-react'

const Profile = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm()
    const [edit, setEdit] = useState(false)
    const [profileImg, setProfileImg] = useState("")
    const [loading,setLoading]=useState(false)
    const [updateLoading,setUpdateLoading]=useState(false)

    useEffect(() => {
        fetchDetails()
    }, [])

    const fetchDetails = async () => {
        setLoading(true)
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/profile/view`)
        setLoading(false)
        console.log(res.data)
        if (res.data.user.profileImg) {

            setProfileImg(res.data.user.img_url)
            console.log(profileImg)
        }
        reset({
            profileImg: res.data.user.profileImg,
            name: res.data.user.name,
            email: res.data.user.email,
            mobile: res.data.user.mobile,
            door_no: res.data.user.door_no,
            street: res.data.user.street,
            village_city: res.data.user.village_city,
            taluke: res.data.user.taluke,
            district: res.data.user.district,
            state: res.data.user.state,
            pinCode: res.data.user.pinCode,
        })
    }

    const onSubmit = async (data) => {

        setUpdateLoading(true)
        const formData = new FormData()

        if (data.profileImg && data.profileImg.length > 0) {
            formData.append("profileImg", data.profileImg[0])
        }

        formData.append("name", data.name)
        formData.append("mobile", data.mobile)
        formData.append("email", data.email)
        formData.append("door_no", data.door_no)
        formData.append("street", data.street)
        formData.append("village_city", data.village_city)                            
        formData.append("taluke", data.taluke)                            
        formData.append("district", data.district)                            
        formData.append("state", data.state)                            
        formData.append("pinCode", data.pinCode)                            

        const res = await axios.patch(`${import.meta.env.VITE_BASE_URL}/profile/update`, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })

        if (res.data.status) {
            toast.success("profile updated")
            setEdit(false)
            fetchDetails()
        } else {
            toast.error("profile not updated")
        }
        setUpdateLoading(false)
    }

    const onEditClick = (event) => {
        event.preventDefault()
        setEdit(!edit)
    }
    return (
        <>
        {loading && <Loading />}
        {!loading &&
        <div className='mt-15 flex justify-center'>
            <div className="shadow bg-white rounded p-3 mb-5 m-20">
                <form onSubmit={handleSubmit(onSubmit)} className='grid grid-cols-3 gap-3'>
                    <div className=''>
                        <div className='flex justify-center items-center p-3'>
                            {/* <img src={profileImg ? `${import.meta.env.VITE_BASE_URL}/uploads/${profileImg}` : "/favicon.svg"} className='rounded-full p-5 bg-white h-50' /> */}
                            {profileImg?
                                <img src={ profileImg}/>
                            :
                                <CircleUserRoundIcon size={250}/>
                            }
                        </div>
                        {edit &&
                            <div>
                                <input type="file"
                                    {...register("profileImg")}
                                    className='px-2 py-1 outline-2 rounded outline-blue-500 w-full'
                                />
                                {errors.profileImg && <p className="text-sm mt-1 text-red-700">{errors.profileImg.message}</p>}
                            </div>
                        }

                    </div>
                    <div className="flex flex-col gap-1 mb-2 col-span-2">
                        <div className='grid grid-cols-2 gap-3'>
                            
                                <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">Name</label>
                                    <input type="text"
                                        {...register("name", { required: "Name is required" })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500'
                                        readOnly={!edit}
                                    />
                                    {errors.name && <p className="text-sm mt-1 text-red-700">{errors.name.message}</p>}
                                </div>

                                <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">Mobile</label>
                                    <input type="text"
                                        readOnly={true}
                                        {...register("mobile", {
                                            required: "Name is required",
                                            pattern: {
                                                value: /^[6-9]\d{9}$/,
                                                message: "Enter a valid 10-digit mobile number",
                                            }
                                        })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500' />
                                    {errors.mobile && <p className="text-sm mt-1 text-red-700">{errors.mobile.message}</p>}
                                </div>
                                
                                <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">Email</label>
                                    <input type="text"
                                        readOnly={!edit}
                                        {...register("email", {
                                            required: "Name is required",
                                            pattern: {
                                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                message: "Please enter a valid email address",
                                            }
                                        })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500'
                                    />
                                    {errors.email && <p className="text-sm mt-1 text-red-700">{errors.email.message}</p>}
                                </div>
                            
                                
                                <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">Door No</label>
                                    <input type="text"
                                        readOnly={!edit}
                                        {...register("door_no", {
                                            required: "Door number is required",
                                        })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500'
                                    />
                                    {errors.door_no && <p className="text-sm mt-1 text-red-700">{errors.door_no.message}</p>}
                                </div>
                                 <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">Street</label>
                                    <input type="text"
                                        readOnly={!edit}
                                        {...register("street", {
                                            required: "street is required",
                                        })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500'
                                    />
                                    {errors.street && <p className="text-sm mt-1 text-red-700">{errors.street.message}</p>}
                                </div>
                                 <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">village/city name</label>
                                    <input type="text"
                                        readOnly={!edit}
                                        {...register("village_city", {
                                            required: "Village/City Name is required",
                                        })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500'
                                    />
                                    {errors.village_city && <p className="text-sm mt-1 text-red-700">{errors.village_city.message}</p>}
                                </div>
                                 <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">Taluke</label>
                                    <input type="text"
                                        readOnly={!edit}
                                        {...register("taluke", {
                                            required: "Taluke is required",
                                        })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500'
                                    />
                                    {errors.taluke && <p className="text-sm mt-1 text-red-700">{errors.taluke.message}</p>}
                                </div>
                                 <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">District</label>
                                    <input type="text"
                                        readOnly={!edit}
                                        {...register("district", {
                                            required: "District Name is required",
                                        })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500'
                                    />
                                    {errors.district && <p className="text-sm mt-1 text-red-700">{errors.district.message}</p>}
                                </div>
                                 <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">State</label>
                                    <input type="text"
                                        readOnly={!edit}
                                        {...register("state", {
                                            required: "State Name is required",
                                        })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500'
                                    />
                                    {errors.state && <p className="text-sm mt-1 text-red-700">{errors.state.message}</p>}
                                </div>
                                 <div className='flex flex-col gap-1 mb-2'>
                                    <label htmlFor="">Pin Code</label>
                                    <input type="number"
                                        readOnly={!edit}
                                        {...register("pinCode", {
                                            required: "Pin Code is required",
                                        })}
                                        className='px-2 py-1 outline-2 rounded outline-blue-500'
                                    />
                                    {errors.pinCode && <p className="text-sm mt-1 text-red-700">{errors.pinCode.message}</p>}
                                </div>
                            
                        </div>

                        <div>
                            {edit ?
                                <button type='submit' className='px-2 py-1 rounded bg-green-600 text-white mt-4 w-full'>{updateLoading?"Updating...":"Update"}</button>
                                :
                                <button type='button' className='px-2 py-1 rounded bg-yellow-400 text-white mt-4 w-full' onClick={onEditClick}>Edit</button>
                            }
                        </div>
                    </div>
                </form>
            </div>
        </div>
        }
        </>
    )
}

export default Profile