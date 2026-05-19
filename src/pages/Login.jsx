/* eslint-disable no-unused-vars */

import React, {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import {
    motion,
} from "framer-motion";

const Login = () => {

    const navigate =
        useNavigate();

    const [formData, setFormData] =
        useState({

            email: "",
            password: "",
        });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        console.log(formData);

        navigate("/dashboard");
    };

    return (
        <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-5">

            <motion.form
                initial={{
                    opacity: 0,
                    y: 40,
                }}

                animate={{
                    opacity: 1,
                    y: 0,
                }}

                onSubmit={handleSubmit}

                className="w-full max-w-md bg-[#111827] border border-white/10 rounded-3xl p-8"
            >

                <h2 className="text-4xl font-bold text-center text-white mb-2">

                    Admin Login

                </h2>

                <p className="text-gray-400 text-center mb-10">

                    Welcome back admin

                </p>

                {/* Email */}
                <div className="mb-6">

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"

                        value={formData.email}

                        onChange={handleChange}

                        className="w-full h-[55px] px-5 rounded-2xl bg-[#0F172A] border border-white/10 outline-none text-white"
                    />

                </div>

                {/* Password */}
                <div className="mb-8">

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"

                        value={formData.password}

                        onChange={handleChange}

                        className="w-full h-[55px] px-5 rounded-2xl bg-[#0F172A] border border-white/10 outline-none text-white"
                    />

                </div>

                <button
                    type="submit"

                    className="w-full h-[55px] rounded-2xl bg-[#D4AF37] text-[#0F172A] font-bold text-lg"
                >

                    Login

                </button>

            </motion.form>

        </div>
    );
};

export default Login;