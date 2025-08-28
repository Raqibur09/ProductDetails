import React, { useEffect, useRef, useState } from 'react'
import Container from '../components/Container'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { FaPlusCircle, FaRegStar, FaStar } from 'react-icons/fa'
import { IoIosStarHalf } from 'react-icons/io'
import Colors from "../assets/Colors.png"
import Rev from "../assets/review.png"

const ProductDetails = () => {
        let { id } = useParams()
        id = id.trim()

        let [single, setSingle] = useState([])
        let getProductId = () => {
                axios.get(`https://dummyjson.com/products/${id}`).then((response) => {
                        setSingle(response.data)
                })
        }

        useEffect(() => {
                getProductId()
        }, [id])

        let clientRating = Array.from({ length: 5 }, (_, index) => {
                let Number = index + 0.5
                return (
                        single.rating > index + 1 ? <FaStar className='text-amber-500' /> : single.rating > Number ? <IoIosStarHalf /> : <FaRegStar />
                )
        })

        let [shipShow, setshipShow] = useState(false)


        return (
                <div className="">
                        <Container>
                                <div className="grid grid-cols-4">
                                        <div className="flex justify-center ">
                                                <img src={single.thumbnail} alt="" />
                                        </div>

                                </div>
                                <div className="flex items-center gap-3">
                                        <div className="flex gap-1">
                                                {clientRating}
                                        </div>
                                        <div className="">
                                                <p>Review</p>
                                        </div>
                                </div>
                                <div className="flex gap-3 py-3">
                                        <h6>$88.00</h6>
                                        <h5>$44.00</h5>
                                </div>
                                <div className="border-1 border-b-gray-300 opacity-10 w-full"></div>
                                <div className="pt-3">
                                        <img src={Colors} alt="" />
                                </div>
                                <div className="py-4">
                                        <label className='pr-14 font-bold' htmlFor="">SIZE:</label>
                                        <select className='border-1 py-1 px-6 border-bg-black opacity-50' name="" id="">
                                                <option className='gap-10' value="">S</option>
                                                <option value="">M</option>
                                                <option value="">L</option>
                                                <option value="">XL</option>
                                                <option value="">XXL</option>
                                        </select>
                                </div>

                                <div className="py-4 flex">
                                        <label className='pr-3 font-bold' htmlFor="">QUANTITY:</label>
                                        <option className='border-1 px-6 py-1 opacity-30 border-bg-[gray]' value="">-1+</option>
                                </div>

                                <div className="border-1 border-b-gray-300 opacity-10 w-full my-3"></div>
                                <div className="">
                                        <p className=' font-semibold py-3'>STATUS: In Stock</p>
                                </div>
                                <div className="border-1 border-b-gray-300 opacity-10 w-full my-3"></div>
                                <div className="py-3">
                                        <button className=' py-2 font-semibold px-8 hover:bg-black hover:text-white mr-5 border-1 border-bg-black'>Add to Wish List</button>
                                        <button className=' py-2 font-semibold px-8 hover:bg-black hover:text-white  border-1 border-bg-black'>Add to Cart</button>
                                </div>
                                <div className="border-1 border-b-gray-300 opacity-10 w-full my-3"></div>

                                <div className="">
                                        <h2>FEATURES  & DETAILS</h2>
                                </div>
                                <div className="border-1 border-b-gray-300 opacity-10 w-full my-3"></div>

                                <div className="">
                                <div className="flex items-center justify-between  cursor-pointer"
                                        onClick={() => setshipShow(prev => !prev)}>
                                        <h2>SHIPPING & RETURNS</h2>
                                        <FaPlusCircle />
                                </div>
                                <div className="border-1 border-b-gray-300 opacity-10 w-full my-3"></div>

                                {shipShow && (
                                        <div className="">
                                                <p className='w-[780x] z-[2]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                                        </div>
                                )}
                                </div>
                                <div className="border-1 border-b-gray-300 opacity-10 w-full my-3"></div>

                                <div className="flex gap-5">
                                        <h4 className=' opacity-70'>Description</h4>
                                        <h4 className=' font-bold'>Reviews (1)</h4>
                                </div>
                                <div className="py-3">
                                        <p>1 review for Product</p>
                                </div>
                                <div className="">
                                        <img src={Rev} alt="" />
                                </div>

                                <div className="py-3">
                                        <div className="pb-8">
                                                <h2 className=' font-bold'>Add a Review</h2>
                                        </div>
                                        <form action="">
                                                <label className=' font-bold' htmlFor="">Name</label>
                                        </form>
                                                <input className='py-3 w-[400px]' type=" text" placeholder='Your name here'/>
                                <div className="border-1 border-b-gray-300 opacity-10  my-3"></div>
                                </div>

                                <div className="py-3">
                                        <form action="">
                                                <label className=' font-bold' htmlFor="">Email</label>
                                        </form>
                                                <input className='py-3 w-[400px]' type="email" placeholder='Your email here'/>
                                <div className="border-1 border-b-gray-300 opacity-10 w-full my-3"></div>
                                </div>

                                <div className="py-3">
                                        <form action="">
                                                <label className=' font-bold pb-3' htmlFor="">Review</label>
                                        </form>
                                                <input className='w-[400px] pl-3 h-[138px] py-3' type="text" placeholder='Your review here'/>
                                <div className="border-1 border-b-gray-300 opacity-10 w-full my-3"></div>
                                </div>
                                <div className="py-3">
                                        <button className='border-2 border-bg-black py-2 px-10 hover:bg-black hover:text-white font-semibold'>Post</button>
                                </div>

                        </Container>
                </div>
        )
}

export default ProductDetails
