import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';

import Header from './Header';
import Footer from './Footer';
import { useGetSettingsQuery } from '../../store/services/settingsService';

const UserLayout = () => {
    const [scrollY, setScrollY] = useState(0);
    const { data: settingsData, isLoading } = useGetSettingsQuery();
    const settings = settingsData?.settings || settingsData || {};
    useEffect(() => {
        if (settings?.data?.logo || settings?.data?.site_name) {
            try {
                const assetData = JSON.stringify({
                    logo: settings.data.logo,
                    site_name: settings.data.site_name
                });
                localStorage.setItem("assest", btoa(assetData));
            } catch (error) {
                console.error("Encryption error:", error);
            }
        }
    }, [settings]); 

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-white">
            {/* Background Decorations */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] left-[-5%] w-1/2 h-1/2 bg-[#17AAB0]/5 rounded-full blur-[150px]" />
                <div className="absolute bottom-[10%] right-[-5%] w-1/2 h-1/2 bg-blue-50/50 rounded-full blur-[150px]" />
            </div>

            <div className="relative z-10">
                <Header
                    scrollY={scrollY}
                    settings={settings}
                    isLoading={isLoading}
                />

                <main>
                    <Outlet />
                </main>

                <Footer />
            </div>
        </div>
    );
};

export default UserLayout;