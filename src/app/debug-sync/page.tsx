"use client";

import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { getDiagnosticInfo } from "@/app/actions/diagnostics";

export default function DebugSyncPage() {
    const { user, isLoading } = useAuthStore();
    const [diagnostics, setDiagnostics] = useState<any>(null);
    const [isChecking, setIsChecking] = useState(false);

    const checkSync = async () => {
        setIsChecking(true);
        const res = await getDiagnosticInfo();
        setDiagnostics(res);
        setIsChecking(false);
    };

    useEffect(() => {
        if (!isLoading) {
            checkSync();
        }
    }, [isLoading]);

    return (
        <div className="container mx-auto p-8 pt-24 font-mono">
            <h1 className="text-2xl font-bold mb-6">Database Sync Diagnostics</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 border rounded shadow-sm">
                    <h2 className="text-xl font-semibold mb-4">Client State</h2>
                    <pre className="bg-zinc-50 p-4 rounded overflow-auto max-h-96">
                        {JSON.stringify({
                            isLoading,
                            userEmail: user?.email,
                            userId: user?.id
                        }, null, 2)}
                    </pre>
                </div>

                <div className="p-6 border rounded shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold">Server Diagnostics</h2>
                        <button
                            onClick={checkSync}
                            disabled={isChecking}
                            className="px-4 py-2 bg-card text-foreground rounded disabled:opacity-50"
                        >
                            {isChecking ? "Checking..." : "Refresh"}
                        </button>
                    </div>
                    <pre className="bg-zinc-50 p-4 rounded overflow-auto max-h-96">
                        {diagnostics ? JSON.stringify(diagnostics, null, 2) : "Loading diagnostics..."}
                    </pre>
                </div>
            </div>

            <div className="mt-8 p-6 border rounded bg-yellow-50">
                <h3 className="font-bold mb-2">Troubleshooting Steps:</h3>
                <ul className="list-disc ml-5 space-y-1">
                    <li>If <strong>auth.userId</strong> is null on server but present on client, the cookies are not being passed or parsed.</li>
                    <li>If <strong>tables.error</strong> is "new row violates row-level security policy", the policies are preventing access even with a user ID.</li>
                    <li>If counts are 0 but you have items in local storage, the sync action might not have been triggered yet.</li>
                </ul>
            </div>
        </div>
    );
}
