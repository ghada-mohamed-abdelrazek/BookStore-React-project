
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { FaGoogle } from "react-icons/fa";
import { useForm } from "react-hook-form"
import { useAuth } from "../context/Authcontext";

const Login = () => {
    const [message, setMessage] = useState("")
    const { loginUser, signInWithGoogle } = useAuth();
    const navigate = useNavigate()
    const {
    register,
    handleSubmit,
    // watch,
    formState: { errors },
} = useForm()
const onSubmit = async (data) => {
    try {
        await loginUser(data.email, data.password);
        alert("Login Successfully!")
        navigate("/")
    } catch (error) {
        setMessage("Please Provide a valid email and password")
        console.error(error)
    }
    console.log(data)
}
const handleGoogleSignIn = async () =>{
    try {
        await signInWithGoogle();
        alert("Login Successfully!")
        navigate("/")
    } catch (error) {
        alert("Google SigIn Faild")
        console.error(error)
    }
}
    return (
        <div className=" h-[calc(100vh)] flex justify-center items-center ">
            <div className="w-full max-w-sm mx-auto bg-[#eaf5f4] shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <h2 className="text-xl font-semibold mb-4 text-center">
                    Please Login
                </h2>

                <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email</label>
                    <input 
                            {...register("email", { required: true })}
                            type="email" name="email" id="email" placeholder="Email Address"
                            className="shadow appearance-none border first:last:rouded w-full py-2 px-3 leading-tight focus:outline-none focus:shadow"/>
                            {errors.email && <span className="text-red-700 text-xs italic mb-3">This field is required</span>}
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Password</label>
                    <input
                            {...register("password", { required: true })}
                            type="password" name="password" id="password" placeholder="Enter your Password"
                            className="shadow appearance-none border first:last:rouded w-full py-2 px-3 leading-tight focus:outline-none focus:shadow"/>
                            {errors.password && <span className="text-red-700 text-xs italic mb-3">This field is required</span>}
                </div>
                {
                    message && <p className="text-red-700 text-xs italic mb-3">{message}</p>
                }
                <div>
                    <button className="bg-primary hover:bg-gray-700 text-white font-bold py-2 px-8 rounded focus:outline-none">
                        Login
                    </button>
                </div>
                </form>
                <p className="align-baseline font-medium mt-4 text-sm">
                    Haven't an account? Please
                    <Link to="/register" className='text-primary hover:text-gray-600 font-bold' > Register</Link>
                </p>
                <div className="mt-4">
                    <button 
                            onClick={handleGoogleSignIn}
                            className="w-full text-white flex flex-wrap gap-1 items-center justify-center bg-[#209e98] hover:bg-[#35c2bb] font-blod py-2 px-4 rounded focus:outline-none">
                        <FaGoogle className="mr-2 fill-white"/>
                        Sign in with Google
                    </button>
                </div>
                    <p className='mt-5 text-center text-gray-500 text-xs'>©2025 Book Store. All rights reserved.</p>
            </div>
        </div>
    )
}

export default Login