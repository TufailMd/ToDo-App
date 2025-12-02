import React from 'react'
import { useNavigate } from 'react-router-dom'

function Card({ data }) {
    const navigate = useNavigate();
    const { title, icon, path } = data;

    return (
        <div
            onClick={() => navigate(path)}
            className="
                w-40 h-40
                bg-white/80 backdrop-blur-lg 
                border border-gray-200 shadow-xl rounded-2xl 
                flex flex-col items-center justify-center gap-3
                cursor-pointer
                hover:-translate-y-2 hover:shadow-2xl 
                transition-all
            "
        >
            <div className="text-center">{icon}</div>
            <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        </div>
    );
}

export default Card;
