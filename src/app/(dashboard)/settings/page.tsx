import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export default async function SettingsPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return <div>Please log in to view settings.</div>
    }

    return (
        <div className="p-6 max-w-4xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold">Settings</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Profile</CardTitle>
                    <CardDescription>Manage your public profile and account details.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                        {session.user.image && (
                            <img src={session.user.image} alt="Avatar" className="h-16 w-16 rounded-full" />
                        )}
                        <div>
                            <p className="font-medium">{session.user.name}</p>
                            <p className="text-sm text-muted-foreground">{session.user.email}</p>
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <label className="text-sm font-medium">Display Name</label>
                        <Input defaultValue={session.user.name || ""} />
                    </div>

                    <div className="flex justify-end">
                        <Button>Save Changes</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Connected Accounts</CardTitle>
                    <CardDescription>Manage your OAuth connections.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Logic to show connected providers would go here */}
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                            <span className="font-medium">Google</span>
                            {/* <Badge variant="outline">Connected</Badge> */}
                        </div>
                        <Button variant="outline" size="sm" disabled>Connected</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                            <span className="font-medium">Reddit</span>
                        </div>
                        <Button variant="outline" size="sm">Connect</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-destructive">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent>
                    <Button variant="destructive">Delete Account</Button>
                </CardContent>
            </Card>
        </div>
    )
}
