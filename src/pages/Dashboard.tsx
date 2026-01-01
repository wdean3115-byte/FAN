import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Users,
  DollarSign,
  BarChart3,
  Settings,
  Plus,
  TrendingUp,
  TrendingDown,
  Eye,
  Heart,
  MessageSquare,
  ChevronDown,
  Bell,
  Flame,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatCard from "@/components/StatCArd";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const earningsData = [
  { month: "Jul", earnings: 2400 },
  { month: "Aug", earnings: 3200 },
  { month: "Sep", earnings: 2800 },
  { month: "Oct", earnings: 4100 },
  { month: "Nov", earnings: 4800 },
  { month: "Dec", earnings: 5200 },
  { month: "Jan", earnings: 5847 },
];

const recentSupporters = [
  { name: "Alex M.", amount: 25, tier: "Patron", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop", date: "2 hours ago" },
  { name: "Jordan K.", amount: 10, tier: "Art Lover", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", date: "5 hours ago" },
  { name: "Sam T.", amount: 50, tier: "Tip", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop", date: "Yesterday" },
  { name: "Chris P.", amount: 3, tier: "Supporter", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", date: "Yesterday" },
];

const recentPosts = [
  { title: "New Character Design: Forest Spirit", views: 1234, likes: 234, comments: 45, status: "Published" },
  { title: "January Wallpaper Pack", views: 2567, likes: 567, comments: 89, status: "Published" },
  { title: "Work in Progress: City Scene", views: 0, likes: 0, comments: 0, status: "Draft" },
];

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: FileText, label: "Posts" },
  { icon: Users, label: "Supporters" },
  { icon: DollarSign, label: "Earnings" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Settings, label: "Settings" },
];

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Flame className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">CreatorHub</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  item.active
                    ? "gradient-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* User */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                alt="Profile"
                className="w-10 h-10 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">Sarah Chen</p>
                <p className="text-sm text-muted-foreground truncate">@sarahillustrates</p>
              </div>
            </div>
            <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground">
              <LogOut className="w-4 h-4" />
              Sign out
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 h-16">
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-secondary"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <h1 className="font-display text-xl font-bold">Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-lg hover:bg-secondary relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              </button>
              <Button className="gradient-primary gap-2">
                <Plus className="w-4 h-4" />
                New Post
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Earnings"
              value="$5,847"
              change="+12.5%"
              changeType="positive"
              icon={DollarSign}
            />
            <StatCard
              title="Active Supporters"
              value="2,847"
              change="+8.2%"
              changeType="positive"
              icon={Users}
            />
            <StatCard
              title="Total Views"
              value="45.2K"
              change="+24.1%"
              changeType="positive"
              icon={Eye}
            />
            <StatCard
              title="Engagement Rate"
              value="18.3%"
              change="-2.1%"
              changeType="negative"
              icon={Heart}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Earnings Chart */}
            <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-semibold text-lg">Earnings Overview</h2>
                  <p className="text-muted-foreground text-sm">Last 7 months</p>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  Monthly
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={earningsData}>
                    <defs>
                      <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(12, 90%, 55%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(12, 90%, 55%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "0.75rem",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="earnings"
                      stroke="hsl(12, 90%, 55%)"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorEarnings)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Supporters */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-semibold text-lg">Recent Supporters</h2>
                <Button variant="ghost" size="sm">View all</Button>
              </div>
              <div className="space-y-4">
                {recentSupporters.map((supporter, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <img
                      src={supporter.avatar}
                      alt={supporter.name}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{supporter.name}</p>
                      <p className="text-sm text-muted-foreground">{supporter.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">${supporter.amount}</p>
                      <Badge variant="secondary" className="text-xs">{supporter.tier}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Posts */}
          <div className="mt-6 bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-semibold text-lg">Recent Posts</h2>
              <Button variant="ghost" size="sm">View all</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-muted-foreground text-sm border-b border-border">
                    <th className="pb-4 font-medium">Title</th>
                    <th className="pb-4 font-medium">Status</th>
                    <th className="pb-4 font-medium text-right">Views</th>
                    <th className="pb-4 font-medium text-right">Likes</th>
                    <th className="pb-4 font-medium text-right">Comments</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPosts.map((post, index) => (
                    <tr key={index} className="border-b border-border last:border-0">
                      <td className="py-4 font-medium">{post.title}</td>
                      <td className="py-4">
                        <Badge
                          className={
                            post.status === "Published"
                              ? "bg-success/10 text-success border-0"
                              : "bg-warning/10 text-warning border-0"
                          }
                        >
                          {post.status}
                        </Badge>
                      </td>
                      <td className="py-4 text-right text-muted-foreground">{post.views.toLocaleString()}</td>
                      <td className="py-4 text-right text-muted-foreground">{post.likes.toLocaleString()}</td>
                      <td className="py-4 text-right text-muted-foreground">{post.comments.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
