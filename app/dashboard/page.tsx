'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Layout from '@/components/layout/Layout';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import AuthGuard from '@/components/auth/AuthGuard';

export default function DashboardPage() {
    const { state, logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    return (
        <AuthGuard>
            <Layout>
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
                        <p className="text-muted-foreground">
                            Welcome back, {state.user?.firstName || state.user?.username}!
                        </p>
                    </div>

                    {/* User Info Card */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Profile Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center space-x-3">
                                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                                        <span className="text-lg font-bold text-muted-foreground">
                                            {state.user?.firstName?.[0] || state.user?.username?.[0]}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-medium text-foreground">
                                            {state.user?.firstName} {state.user?.lastName}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            @{state.user?.username}
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <p><strong>Email:</strong> {state.user?.email}</p>
                                    <p><strong>Gender:</strong> {state.user?.gender}</p>
                                </div>

                                {/* ✨ New "Edit Profile" Button */}
                                <Button
                                    onClick={() => router.push('/profile')}
                                    className="w-full"
                                    variant="secondary"
                                >
                                    Edit Profile
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Quick Actions Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button
                                    onClick={() => router.push('/shop')}
                                    className="w-full"
                                    variant="outline"
                                >
                                    Go Shopping
                                </Button>
                                <Button
                                    onClick={() => router.push('/')}
                                    className="w-full"
                                    variant="outline"
                                >
                                    View Home
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Account Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Account</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Button
                                    onClick={handleLogout}
                                    className="w-full"
                                    variant="destructive"
                                >
                                    Logout
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Welcome Message */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Getting Started</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-4">
                                This is a simple dashboard for authenticated users. You can:
                            </p>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>• Browse products in the shop</li>
                                <li>• Add items to your cart</li>
                                <li>• View your profile information</li>
                                <li>• Logout when you&apos;re done</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </Layout>
        </AuthGuard>
    );
}