import { useState } from "react"
import { assets } from "../assets/assets"
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
import { Spinner } from "../components/Loader";


const Add = ({token}) => {

  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestSellar, setBestSellar] = useState(false);
  const [sizes, setSizes] = useState([]);
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestSellar", bestSellar);
      formData.append("sizes", JSON.stringify(sizes));

      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      const response = await axios.post(backendUrl + "/api/product/add", formData, {headers: {token}}); 

      if(response.data.success) {
        toast.success(response.data.msg);
        setName('');
        setDescription('');
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice('');
        setSizes([]);
      } else {
        toast.error(response.data.msg);
      }
    } catch(err) {
      console.log(err);
      toast.error(err.message);
    }
    setLoading(false);
  }

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col w-full items-start gap-3">
        <div>
          <p className="mb-2">Upload Image</p>

          <div className="flex gap-2">
            <label htmlFor="image1">
              <img className="w-20" src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt="" />
              <input onChange={(e) => setImage1(e.target.files[0])} type="file" id="image1" hidden/>
            </label>
            <label htmlFor="image2">
              <img className="w-20" src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt="" />
              <input onChange={(e) => setImage2(e.target.files[0])} type="file" id="image2" hidden/>
            </label>
            <label htmlFor="image3">
              <img className="w-20" src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt="" />
              <input onChange={(e) => setImage3(e.target.files[0])} type="file" id="image3" hidden/>
            </label>
            <label htmlFor="image4">
              <img className="w-20" src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt="" />
              <input onChange={(e) => setImage4(e.target.files[0])} type="file" id="image4" hidden/>
            </label>
          </div>
        </div>

        <div className="w-full">
          <p className="mb-2">Product name</p>
          <input onChange={(e) => setName(e.target.value)} value={name} className="w-full max-w-[500px] px-3 py-2" type="text" placeholder="Type here" required />
        </div>

        <div className="w-full">
          <p className="mb-2">Product description</p>
          <textarea onChange={(e) => setDescription(e.target.value)} value={description} className="w-full max-w-[500px] px-3 py-2" type="text" placeholder="Write content here" required />
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:gap-8">

          <div>
            <p className="mb-2">Product Category</p>
            <select onChange={(e) => setCategory(e.target.value)} value={category} className="w-full px-3 py-2">
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>

          <div>
            <p className="mb-2">Product Sub Category</p>
            <select onChange={(e) => setSubCategory(e.target.value)} value={subCategory} className="w-full px-3 py-2">
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>

          <div>
            <p className="mb-2">Product Price</p>
            <input onChange={(e) => setPrice(e.target.value)} value={price} className="w-full px-3 py-1.5 sm:w-[120px]" type="Number" placeholder="25"/>
          </div>

        </div>

        <div>
          <p className="mb-2">Product Sizes</p>
          <div className="flex gap-3">
            <button type="button" aria-pressed={sizes.includes("S")} onClick={() => setSizes(prev => prev.includes("S") ? prev.filter(item => item !== "S") : [...prev, "S"])}>
              <span className={`${sizes.includes("S") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer block`}>S</span>
            </button>
            <button type="button" aria-pressed={sizes.includes("M")} onClick={() => setSizes(prev => prev.includes("M") ? prev.filter(item => item !== "M") : [...prev, "M"])}>
              <span className={`${sizes.includes("M") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer block`}>M</span>
            </button>
            <button type="button" aria-pressed={sizes.includes("L")} onClick={() => setSizes(prev => prev.includes("L") ? prev.filter(item => item !== "L") : [...prev, "L"])}>
              <span className={`${sizes.includes("L") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer block`}>L</span>
            </button>
            <button type="button" aria-pressed={sizes.includes("XL")} onClick={() => setSizes(prev => prev.includes("XL") ? prev.filter(item => item !== "XL") : [...prev, "XL"])}>
              <span className={`${sizes.includes("XL") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer block`}>XL</span>
            </button>
            <button type="button" aria-pressed={sizes.includes("XXL")} onClick={() => setSizes(prev => prev.includes("XXL") ? prev.filter(item => item !== "XXL") : [...prev, "XXL"])}>
              <span className={`${sizes.includes("XXL") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer block`}>XXL</span>
            </button>
          </div>

        </div>

        <div className="flex gap-2 mt-2">
          <input onChange={() => setBestSellar(prev => !prev)} checked = {bestSellar} type="checkbox" id="bestsellar" />
          <label className="cursor-pointer" htmlFor="bestsellar">Add to bestsellar</label>
        </div>

        <button type="submit" disabled={loading} className="min-w-28 px-4 inline-flex items-center justify-center gap-2 py-3 mt-4 bg-black text-white disabled:opacity-70 disabled:cursor-not-allowed">
          {loading && <Spinner/>}
          {loading ? 'ADDING...' : 'ADD'}
        </button>
    </form>
  )
}

export default Add