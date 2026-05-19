/* eslint-disable no-unused-vars */

import React from "react";

import {
    FaBoxOpen,
    FaStar,
    FaEnvelope,
} from "react-icons/fa";

import DashboardCard from "../components/DashboardCard";

const Dashboard = () => {

    return (
        <div>

            <h2 className="text-4xl font-bold text-white mb-10">

                Dashboard

            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                <DashboardCard
                    title="Total Products"
                    value="12"
                    icon={<FaBoxOpen />}
                />

                <DashboardCard
                    title="Total Reviews"
                    value="48"
                    icon={<FaStar />}
                />

                <DashboardCard
                    title="Total Contacts"
                    value="25"
                    icon={<FaEnvelope />}
                />

            </div>

        </div>
    );
};

export default Dashboard;