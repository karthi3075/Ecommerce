import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams,Link  } from 'react-router-dom'
import { toast } from "react-toastify"
import Loading from "../components/Loading"

const ProductDetails = () => {
    const [product, setProduct] = useState({})
    const [loading, setLoading] = useState(false)
    const [cartLoading, setCartLoading] = useState(false)
    const [userRole, setUserRole] = useState("")
    const api = import.meta.env.VITE_BASE_URL
    useEffect(() => {
        fetchDetails();
    }, [])

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/me`)
                setUserRole(response.data.user.role)
                console.log(response.data.user.role)
            } catch (error) {
                console.error(error)
            }
        }
        fetchUser()
    }, [])

    const { id } = useParams()
    const fetchDetails = async () => {
        setLoading(true)
        const response = await axios.post(`${api}/product/find`, { id: id })
        setProduct(response.data.product)
        setLoading(false)
    }

    const addToCart = async (event, id) => {
        event.preventDefault()
        setCartLoading(true)
        const res = await axios.post(`${api}/product/add_cart`, { id: id })
        if (res.data.status) {
            toast.success("Added to Cart", { position: "bottom-right" })
            setCartLoading(false)
        } else {
            toast.error("Add to cart failed", { position: "bottom-right" })
        }
    }
    return (
        <div className='bg-slate-50 min-h-screen text-slate-900'>
            {loading && <Loading />}
            {!loading &&
                <div className="grid grid-cols-3 mt-15 pt-8 p-4 gap-3">
                    <div>
                        <img src={product.productImg_url} alt="" width={400} />
                    </div>
                    <div className="col-span-2">
                        <h1>{product.productName}</h1>
                        <h2>price:Rs. {product.price}</h2>
                        <h2>category: {product.category}</h2>
                        <p>{product.description}</p>
                        <div className='flex gap-5 mt-5'>

                            {userRole === "guest" ?
                                <Link to="/login">
                                    <button className="px-2 py-1 bg-sky-500 text-white rounded w-full mt-2 cursor-pointer">{cartLoading?"Adding to Cart...":"Add to Cart"}</button>
                                </Link>
                                :
                                <button onClick={(event) => { addToCart(event, product._id) }} className="px-2 py-1 bg-sky-500 text-white    rounded cursor-pointer">{cartLoading?"Adding to Cart...":"Add to Cart"}</button>
                            }
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}

export default ProductDetails