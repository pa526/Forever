import { useState } from "react";
import axios from 'axios';
import {backendUrl} from '../App';
import { toast } from "react-toastify";
import { Spinner } from "./Loader";


function Login({setToken}) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const onSubmitHandler = async(e) => {
        try {
            e.preventDefault();
            setLoading(true);
            const response = await axios.post(backendUrl + '/api/user/admin', {email, password});
            if(response.data.success) {
                setToken(response.data.token);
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
    <div className="min-h-screen flex items-center justify-center w-full">
        <div className="bg-white shadow-md rounded-lg px-8 py-6 max-w-md">
            <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
            <form onSubmit={onSubmitHandler}>
                <div className="mb-3 min-w-72">
                    <p className="text-sm font-medium text-gray-700 mb-2">Email Address</p>
                    <input onChange={(e) => setEmail(e.target.value)} value={email} className="rounded-md w-full px-3 py-2 border border-gray-300 outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" type="email" placeholder="your@email.com" required />
                </div>

                <div className="mb-3 min-w-72">
                    <p className="text-sm font-medium text-gray-700 mb-2">Password</p>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} className="rounded-md w-full px-3 py-2 border border-gray-300 outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black" type="password" placeholder="Enter your password" required />
                </div>
                <button disabled={loading} className="mt-2 w-full inline-flex items-center justify-center gap-2 py-2 px-4 rounded-md text-white bg-black disabled:opacity-70 disabled:cursor-not-allowed" type="submit">
                    {loading && <Spinner/>}
                    Login
                </button>
            </form>
        </div>
    </div>
  )
}

export default Login