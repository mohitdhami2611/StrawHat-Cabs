import google from '../../assets/google.svg';
import apple from '../../assets/apple.svg'
import { useState } from 'react';

const SignUp = ({ onSwitchToLogin }) => {

    const [formData, setFormData] = useState({
        name: '',
        mail: '',
        password: '',
        confirmPassword: '',
    });

    const handleChange = (e) => {
        setFormData(prevState => ({
            ...prevState,
            [e.target.name]: e.target.value
        }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data Submitted:", formData);
        alert(`Account created successfully!`);
    }

    return (
        <div>
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
                <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center">
                    <h2 className="font-montserrat text-xl font-semibold mb-4">Create Account</h2>
                    <div className="flex gap-3 w-full">
                        <a href="https://www.google.com" className="w-1/2" target="_blank">
                            <button className="flex items-center justify-center gap-2 w-full py-2 border rounded-lg hover:bg-gray-50 transition cursor-pointer">
                                <img src={google} alt="google-icon" className="w-5 h-5" />
                                Google
                            </button>
                        </a>
                        <a href="https://www.apple.com" className="w-1/2" target="_blank">
                            <button className="flex items-center justify-center gap-2 w-full py-2 border rounded-lg hover:bg-gray-50 transition cursor-pointer">
                                <img src={apple} alt="apple-icon" className="w-5 h-5" />
                                Apple
                            </button>
                        </a>
                    </div>
                    <p className="my-4 text-gray-400 text-sm flex items-center w-full">
                        <span className="flex-grow border-t border-gray-300"></span>
                        <span className="px-2">Or</span>
                        <span className="flex-grow border-t border-gray-300"></span>
                    </p>
                    <form onSubmit={handleSubmit} action="#" className="w-full flex flex-col gap-4">
                        <div className="relative">
                            <input
                                type="text"
                                name='name'
                                value={formData.name}
                                onChange={(e) => {
                                    setFormData(prevState => ({
                                        ...prevState,
                                        [e.target.name]: e.target.value.toUpperCase()
                                    }));
                                }}
                                placeholder="Enter Full Name"
                                className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                                required
                            />
                        </div>
                        <div className="relative">
                            <input
                                type="email"
                                name='mail'
                                value={formData.mail}
                                onChange={handleChange}
                                placeholder="Email Address"
                                className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                                required
                            />
                            <i className="material-symbols-rounded absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                mail
                            </i>
                        </div>
                        <div className="relative">
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                                required
                            />
                            <i className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                lock
                            </i>
                        </div>
                        <div className="relative">
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder='Confirm Password'
                                className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                                required
                            />
                            <i className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                lock
                            </i>
                        </div>
                        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition cursor-pointer">
                            Create Account
                        </button>
                    </form>
                    <p className="mt-4 text-sm text-gray-600">
                        already have an account?{" "}
                        <button onClick={onSwitchToLogin} href="#" className="text-indigo-600 font-medium hover:underline cursor-pointer">
                            Log In
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SignUp
