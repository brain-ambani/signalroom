import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export function Signals() {
    return (
        <Card className="h-full shadow-sm">
            <CardHeader>
                <CardTitle className="text-sm font-medium">Emotional Signal (7d)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                        <span>Clarity</span>
                        <span className="text-muted-foreground">45%</span>
                    </div>
                    <Progress value={45} className="h-2" />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                        <span>Resistance</span>
                        <span className="text-muted-foreground">20%</span>
                    </div>
                    <Progress value={20} className="h-2" />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                        <span>Motivation</span>
                        <span className="text-muted-foreground">35%</span>
                    </div>
                    <Progress value={35} className="h-2" />
                </div>
            </CardContent>
        </Card>
    )
}
