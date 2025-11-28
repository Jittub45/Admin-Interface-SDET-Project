import { useState } from 'react';
import { Bell, Shield, Globe, Moon, Sun } from 'lucide-react';

export default function Settings() {
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(false);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 divide-y divide-gray-200 dark:divide-gray-700">

                {/* General Section */}
                <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4 flex items-center">
                        <Globe className="h-5 w-5 mr-2 text-primary" />
                        General
                    </h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-700 dark:text-gray-300">Site Name</p>
                                <p className="text-sm text-gray-500">The name displayed on the dashboard</p>
                            </div>
                            <input
                                type="text"
                                defaultValue="Admin Panel"
                                className="rounded-md border border-gray-300 dark:border-gray-600 px-3 py-1 text-sm bg-white dark:bg-gray-700"
                            />
                        </div>
                    </div>
                </div>

                {/* Appearance Section */}
                <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4 flex items-center">
                        {darkMode ? <Moon className="h-5 w-5 mr-2 text-primary" /> : <Sun className="h-5 w-5 mr-2 text-primary" />}
                        Appearance
                    </h2>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-700 dark:text-gray-300">Dark Mode</p>
                            <p className="text-sm text-gray-500">Toggle dark mode theme</p>
                        </div>
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? 'bg-primary' : 'bg-gray-200'
                                }`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'
                                }`} />
                        </button>
                    </div>
                </div>

                {/* Notifications Section */}
                <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4 flex items-center">
                        <Bell className="h-5 w-5 mr-2 text-primary" />
                        Notifications
                    </h2>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-700 dark:text-gray-300">Email Notifications</p>
                            <p className="text-sm text-gray-500">Receive emails about new activity</p>
                        </div>
                        <button
                            onClick={() => setNotifications(!notifications)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifications ? 'bg-primary' : 'bg-gray-200'
                                }`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : 'translate-x-1'
                                }`} />
                        </button>
                    </div>
                </div>

                {/* Security Section */}
                <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4 flex items-center">
                        <Shield className="h-5 w-5 mr-2 text-primary" />
                        Security
                    </h2>
                    <button className="text-sm text-primary hover:underline">Change Password</button>
                </div>

            </div>
        </div>
    );
}
