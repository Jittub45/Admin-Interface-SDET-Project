import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, LayoutDashboard, Terminal, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Home() {
    const [serverStatus, setServerStatus] = useState('checking'); // checking, online, offline

    useEffect(() => {
        checkServer();
        const interval = setInterval(checkServer, 5000);
        return () => clearInterval(interval);
    }, []);

    const checkServer = async () => {
        try {
            // We'll add a health endpoint to the server
            await fetch('http://localhost:3001/api/health');
            setServerStatus('online');
        } catch (e) {
            setServerStatus('offline');
        }
    };

    const runAutomation = async () => {
        if (serverStatus !== 'online') {
            alert('Launcher Server is OFFLINE.\nPlease run "npm start" in your terminal to enable automation.');
            return;
        }
        try {
            await fetch('http://localhost:3001/api/run-automation');
            alert('Automation Started! Look for the popup window.');
        } catch (error) {
            console.error('Failed to start automation:', error);
            alert('Failed to start automation.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4">
            <div className="max-w-2xl w-full text-center space-y-8">
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                        Admin Interface <span className="text-primary">SDET Project</span>
                    </h1>
                    <p className="text-xl text-gray-500 dark:text-gray-400">
                        Select a mode to interact with the project.
                    </p>

                    {/* Status Indicator */}
                    <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${serverStatus === 'online'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                        {serverStatus === 'online' ? (
                            <><CheckCircle2 className="w-4 h-4 mr-2" /> Launcher System Online</>
                        ) : (
                            <><AlertCircle className="w-4 h-4 mr-2" /> Launcher System Offline (Run 'npm start')</>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                    {/* Manual Mode Card */}
                    <Link
                        to="/dashboard"
                        className="group relative bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-primary transition-all duration-300 hover:shadow-xl flex flex-col items-center text-center"
                    >
                        <div className="h-16 w-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <LayoutDashboard className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Manual Dashboard</h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            Explore the Admin Interface manually. Interact with charts, users, and settings.
                        </p>
                        <span className="mt-6 inline-flex items-center text-primary font-semibold group-hover:translate-x-1 transition-transform">
                            Open Dashboard <Play className="ml-2 h-4 w-4" />
                        </span>
                    </Link>

                    {/* Automation Mode Card */}
                    <button
                        onClick={runAutomation}
                        disabled={serverStatus !== 'online'}
                        className={`group relative bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border-2 border-transparent transition-all duration-300 hover:shadow-xl flex flex-col items-center text-center ${serverStatus === 'online'
                                ? 'hover:border-purple-500 cursor-pointer'
                                : 'opacity-60 cursor-not-allowed grayscale'
                            }`}
                    >
                        <div className="h-16 w-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Terminal className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Run Automation</h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            Trigger the Playwright Test Suite. Watch the automated agent verify the system.
                        </p>
                        <span className="mt-6 inline-flex items-center text-purple-600 dark:text-purple-400 font-semibold group-hover:translate-x-1 transition-transform">
                            Start Automation <Play className="ml-2 h-4 w-4" />
                        </span>
                    </button>
                </div>

                <div className="pt-12 text-sm text-gray-400">
                    Project by Jitendra Kumar • Powered by React & Playwright
                </div>
            </div>
        </div>
    );
}
