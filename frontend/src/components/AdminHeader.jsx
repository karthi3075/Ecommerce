  import React from 'react'
  import { useState, useEffect } from "react"
  import { Link } from 'react-router-dom'
  import axios from "axios"
  import {CircleUserRoundIcon} from "lucide-react"

  const AdminHeader = () => {
    const [profileImg, setProfileImg] = useState("")

    useEffect(() => {
      fetchProfile()
    }, [])
    const fetchProfile = async () => {
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/profile/view`)
      if (res.data.status) {
        setProfileImg(res.data.user.img_url)
      }
    }
    return (
      <div className='p-3 bg-blue-600 text-white flex justify-between fixed top-0 left-0 right-0'>
        <h1>EasyBasket</h1>
        <Link to="/admin/profile">
          <div className='w-8 h-8 flex justify-center items-center'>
            {profileImg ?
              <img src={profileImg} className=' rounded-full' />
              :
              <CircleUserRoundIcon size={30} />
            }
            </div>
        </Link>
      </div>
    )
  }

  export default AdminHeader