"use client"
import React from "react";
import { useEffect, useState } from "react";
import api from "../lib/spotify";
export default function DashboardHome(){
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile = async() => {
            const response = await api.get('/me');
            setProfile(response.data);
        }

        fetchProfile();
    }, [])
    if(!profile){
        return(
        <div>
            <h1 className="text-3xl font-bold">profile loading</h1>
        </div>
)
        }
        return ( <h1>Welcome, {profile.display_name}!</h1> );
}