import { useEffect, useState } from "react";
import {
    User,
    ShoppingCart,
    CreditCard,
    AlertCircle,
    CheckCircle,
    Clock,
} from "lucide-react";

const activityConfig = {
    user: {
        icon: User,
        color: "text-blue-500",
        bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    order: {
        icon: ShoppingCart,
        color: "text-emerald-500",
        bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    },
    payment: {
        icon: CreditCard,
        color: "text-purple-500",
        bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    alert: {
        icon: AlertCircle,
        color: "text-orange-500",
        bgColor: "bg-orange-100 dark:bg-orange-900/30",
    },
    completed: {
        icon: CheckCircle,
        color: "text-emerald-500",
        bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    },
};

const ActivityFeed = () => {
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/activities")
            .then((response) => response.json())
            .then((data) => {
                setActivities(data);
            })
            .catch((error) => console.error("Error:", error));
    }, []);

    return (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
            <div className="flex items-center justify-between p-6 border-b border-slate-200/50 dark:border-slate-700/50">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                        Activity Feed
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Recent System Activities
                    </p>
                </div>

                <button className="text-blue-500 hover:text-blue-700 text-sm font-medium">
                    View All
                </button>
            </div>

            <div className="p-6">
                <div className="space-y-4">
                    {activities.map((activity) => {
                        // Get config according to activity type
                        const config =
                            activityConfig[activity.type] || activityConfig.user;

                        // Get Icon Component
                        const Icon = config.icon;

                        return (
                            <div
                                key={activity.id}
                                className="flex items-start space-x-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                            >
                                <div className={`p-2 rounded-lg ${config.bgColor}`}>
                                    <Icon className={`w-4 h-4 ${config.color}`} />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                                        {activity.title}
                                    </h4>

                                    <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                                        {activity.description}
                                    </p>

                                    <div className="flex items-center space-x-1 mt-1">
                                        <Clock className="w-3 h-3 text-slate-400" />
                                        <span className="text-xs text-slate-500 dark:text-slate-400">
                                            {activity.time}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ActivityFeed;