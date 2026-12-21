import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";
import { Spinner } from "../components/Loader";


const Login = () => {

  const [currState, setCurrState] = useState('Login');

  const {token, setToken, navigate, backendUrl} = useContext(ShopContext);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async(e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if(currState === 'Sign Up') {
        const response = await axios.post(backendUrl + '/api/user/register', {name, email, password});
        if(response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
        } else {
          toast.error(response.data.msg);
        }
      } else {
        const response = await axios.post(backendUrl + '/api/user/login', {email, password});
        if(response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
        } else {
          toast.error(response.data.msg);
        }
      }
      

    } catch(err) {
      console.log(err);
      toast.error(err.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    if(token) {
      navigate('/');
    }
  }, [token]);

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800">
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">{currState}</p>
        <hr className="border h-[1.5px] w-8 bg=gray-800"/>
      </div>
      {currState === 'Login' ? '' : <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="w-full px-3 py-2 border border-gray-800" placeholder="Name" required/>}
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full px-3 py-2 border border-gray-800" placeholder="Email" required/>
      <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full px-3 py-2 border border-gray-800" placeholder="Password" required/>
      <div className="w-full flex justify-between text-sm-mt-[-8px]">
        <p>Forgot your password?</p>
        {
          currState === 'Login'
          ? <p onClick={() => setCurrState('Sign Up')} className="cursor-pointer">Create account</p>
          : <p onClick={() => setCurrState('Login')} className="cursor-pointer">Login Here</p>
        }
      </div>
      <button disabled={loading} className="inline-flex items-center gap-2 bg-black text-white font-light px-8 py-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed">
        {loading && <Spinner/>}
        {currState === 'Login' ? 'Sign In' : 'Sign Up'}
      </button>
    </form>
  )
}

export default Login

