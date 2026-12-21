import { useEffect } from "react";
import { useState } from "react"
import { backendUrl, currency } from "../App";
import axios from "axios";
import { toast } from "react-toastify";
import Loader, { Spinner } from "../components/Loader";

const List = ({token}) => {

  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);

  const fetchList = async() => {
    try {

      const response = await axios.get(backendUrl + "/api/product/list");
      if(response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.msg);
      }

    } catch(err) {
      console.log(err);
      toast.error(err.message);
    }
    setLoading(false);
  }

  const removeProduct = async(id) => {
    if(removingId) return;
    setRemovingId(id);
    try {
      const response = await axios.post(backendUrl + '/api/product/remove', {id}, {headers: {token}});

      if(response.data.success) {
        toast.success(response.data.msg);
        await fetchList();
      } else {
        toast.error(response.data.msg);
      }
    } catch(err) {
      console.log(err);
      toast.error(err.message);
    }
    setRemovingId(null);
  }

  useEffect(() => {
    fetchList()
  }, []);

  return (
    <>
      <p className="mb-2">All Products List</p>  
      <div className="flex flex-col gap-2">

        {/* -------------------List Table Title---------------------*/}
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border border-gray-200 bg-gray-100 text-sm">
          <b>Image</b>
          <b>name</b>
          <b>Category</b>
          <b>Price</b>
          <b className="text-center">Action</b>
        </div>

        {/*-----------------Product List-------------------*/}
        {loading && <Loader text="Loading products..." />}

        {
          list.map((item, index) => (
            <div className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border border-gray-200 text-sm" key={index}>
              <img className="w-12" src={item.image[0]} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{currency}{item.price}</p>
              {removingId === item._id
                ? <p className="flex justify-end md:justify-center"><Spinner/></p>
                : <p onClick={() => removeProduct(item._id)} className="text-right md:text-center cursor-pointer text-lg">X</p>}
            </div>
          ))
        }
      </div>
    </>
  )
}

export default List