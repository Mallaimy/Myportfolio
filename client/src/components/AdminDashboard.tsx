import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  FileText,
  MessageSquare,
  BarChart3,
  Users,
  Upload,
  Save,
  X,
  ExternalLink,
} from "lucide-react";
import type { Project, BlogPost, ContactMessage, InsertProject, InsertBlogPost, CvFile } from "@shared/schema";

export default function AdminDashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("overview");
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [isBlogDialogOpen, setIsBlogDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingBlogPost, setEditingBlogPost] = useState<BlogPost | null>(null);
  const [isUploadingCV, setIsUploadingCV] = useState(false);
  const [cvDialogOpen, setCvDialogOpen] = useState(false);
  const [cvForm, setCvForm] = useState({ filename: '', fileUrl: '' });

  // Queries
  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
    retry: false,
  });

  const { data: blogPosts = [], isLoading: blogLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog", { published: false }],
    retry: false,
  });

  const { data: messages = [], isLoading: messagesLoading } = useQuery<ContactMessage[]>({
    queryKey: ["/api/contact"],
    retry: false,
  });

  const { data: cvFiles = [], isLoading: cvLoading } = useQuery<CvFile[]>({
    queryKey: ["/api/cv/all"],
    retry: false,
  });

  // CV Add mutation
  const handleAddCV = async () => {
    if (!cvForm.filename || !cvForm.fileUrl) {
      toast({
        title: "Error",
        description: "Please provide both filename and file URL",
        variant: "destructive",
      });
      return;
    }
    
    setIsUploadingCV(true);
    try {
      await apiRequest('POST', '/api/cv/manual', cvForm);
      queryClient.invalidateQueries({ queryKey: ["/api/cv/all"] });
      toast({ title: "Success", description: "CV added successfully" });
      setCvDialogOpen(false);
      setCvForm({ filename: '', fileUrl: '' });
    } catch (error) {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add CV",
        variant: "destructive",
      });
    } finally {
      setIsUploadingCV(false);
    }
  };

  // Rest of mutations...
  const createProjectMutation = useMutation({
    mutationFn: async (data: InsertProject) => {
      return await apiRequest("POST", "/api/projects", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      setIsProjectDialogOpen(false);
      setEditingProject(null);
      toast({ title: "Success", description: "Project created successfully" });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to create project",
        variant: "destructive",
      });
    },
  });

  const updateProjectMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertProject> }) => {
      return await apiRequest("PUT", `/api/projects/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      setIsProjectDialogOpen(false);
      setEditingProject(null);
      toast({ title: "Success", description: "Project updated successfully" });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to update project",
        variant: "destructive",
      });
    },
  });

  const deleteProjectMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/projects/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({ title: "Success", description: "Project deleted successfully" });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to delete project",
        variant: "destructive",
      });
    },
  });

  const createBlogMutation = useMutation({
    mutationFn: async (data: InsertBlogPost) => {
      return await apiRequest("POST", "/api/blog", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blog"] });
      setIsBlogDialogOpen(false);
      setEditingBlogPost(null);
      toast({ title: "Success", description: "Blog post created successfully" });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to create blog post",
        variant: "destructive",
      });
    },
  });

  const updateBlogMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertBlogPost> }) => {
      return await apiRequest("PUT", `/api/blog/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blog"] });
      setIsBlogDialogOpen(false);
      setEditingBlogPost(null);
      toast({ title: "Success", description: "Blog post updated successfully" });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to update blog post",
        variant: "destructive",
      });
    },
  });

  const deleteBlogMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/blog/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blog"] });
      toast({ title: "Success", description: "Blog post deleted successfully" });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to delete blog post",
        variant: "destructive",
      });
    },
  });

  const markMessageReadMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("PUT", `/api/contact/${id}/read`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to mark message as read",
        variant: "destructive",
      });
    },
  });

  const deleteMessageMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/contact/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
      toast({ title: "Success", description: "Message deleted successfully" });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to delete message",
        variant: "destructive",
      });
    },
  });

  // Overview stats
  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: FileText,
      color: "text-blue-600",
    },
    {
      title: "Blog Posts",
      value: blogPosts.length,
      icon: FileText,
      color: "text-green-600",
    },
    {
      title: "Messages",
      value: messages.length,
      icon: MessageSquare,
      color: "text-purple-600",
    },
    {
      title: "Unread Messages",
      value: messages.filter(m => !m.isRead).length,
      icon: MessageSquare,
      color: "text-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 p-4" data-testid="admin-dashboard">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2" data-testid="admin-title">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300" data-testid="admin-subtitle">
            Manage your portfolio content and monitor engagement
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5" data-testid="admin-tabs">
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="projects" data-testid="tab-projects">Projects</TabsTrigger>
            <TabsTrigger value="blog" data-testid="tab-blog">Blog</TabsTrigger>
            <TabsTrigger value="cv" data-testid="tab-cv">CV</TabsTrigger>
            <TabsTrigger value="messages" data-testid="tab-messages">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} data-testid={`stat-card-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                          {stat.title}
                        </p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {stat.value}
                        </p>
                      </div>
                      <stat.icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Messages</CardTitle>
                </CardHeader>
                <CardContent>
                  {messagesLoading ? (
                    <p>Loading messages...</p>
                  ) : messages.length === 0 ? (
                    <p className="text-gray-500">No messages yet</p>
                  ) : (
                    <div className="space-y-3">
                      {messages.slice(0, 5).map((message) => (
                        <div
                          key={message.id}
                          className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-800 rounded-lg"
                          data-testid={`recent-message-${message.id}`}
                        >
                          <div>
                            <p className="font-medium">{message.firstName} {message.lastName}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">{message.subject}</p>
                          </div>
                          {!message.isRead && (
                            <Badge variant="destructive" data-testid={`unread-badge-${message.id}`}>New</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    onClick={() => setIsProjectDialogOpen(true)}
                    className="w-full justify-start"
                    data-testid="quick-add-project"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Project
                  </Button>
                  <Button
                    onClick={() => setIsBlogDialogOpen(true)}
                    className="w-full justify-start"
                    variant="outline"
                    data-testid="quick-add-blog"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Write Blog Post
                  </Button>
                  <Button
                    onClick={() => setActiveTab("messages")}
                    className="w-full justify-start"
                    variant="outline"
                    data-testid="quick-view-messages"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    View Messages
                  </Button>
                  <Button
                    onClick={() => setCvDialogOpen(true)}
                    className="w-full justify-start"
                    variant="outline"
                    data-testid="quick-add-cv"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Add CV
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Projects</h2>
              <Button onClick={() => setIsProjectDialogOpen(true)} data-testid="add-project-button">
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </Button>
            </div>

            {projectsLoading ? (
              <p>Loading projects...</p>
            ) : projects.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">No projects yet</p>
                  <Button onClick={() => setIsProjectDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create your first project
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {projects.map((project) => (
                  <Card key={project.id} data-testid={`admin-project-${project.id}`}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                          <p className="text-gray-600 dark:text-gray-300 mb-2">{project.organization}</p>
                          <p className="text-sm text-gray-500">{project.period}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingProject(project);
                              setIsProjectDialogOpen(true);
                            }}
                            data-testid={`edit-project-${project.id}`}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => deleteProjectMutation.mutate(project.id)}
                            data-testid={`delete-project-${project.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <Badge key={index} variant="secondary">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="blog" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Blog Posts</h2>
              <Button onClick={() => setIsBlogDialogOpen(true)} data-testid="add-blog-button">
                <Plus className="w-4 h-4 mr-2" />
                Write Post
              </Button>
            </div>

            {blogLoading ? (
              <p>Loading blog posts...</p>
            ) : blogPosts.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">No blog posts yet</p>
                  <Button onClick={() => setIsBlogDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Write your first post
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {blogPosts.map((post) => (
                  <Card key={post.id} data-testid={`admin-blog-${post.id}`}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-xl font-bold">{post.title}</h3>
                            <Badge variant={post.published ? "default" : "secondary"}>
                              {post.published ? "Published" : "Draft"}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500">
                            Created: {new Date(post.createdAt!).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          {post.published && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => window.open(`/blog/${post.slug}`, "_blank")}
                              data-testid={`view-blog-${post.id}`}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingBlogPost(post);
                              setIsBlogDialogOpen(true);
                            }}
                            data-testid={`edit-blog-${post.id}`}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => deleteBlogMutation.mutate(post.id)}
                            data-testid={`delete-blog-${post.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      {post.excerpt && (
                        <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
                      )}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag, index) => (
                            <Badge key={index} variant="secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="cv" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">CV Management</h2>
              <Button onClick={() => setCvDialogOpen(true)} data-testid="add-cv-button">
                <Plus className="w-4 h-4 mr-2" />
                Add CV
              </Button>
            </div>

            {cvLoading ? (
              <p>Loading CV files...</p>
            ) : cvFiles.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">No CV files uploaded</p>
                  <Button onClick={() => setCvDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add your first CV
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {cvFiles.map((cvFile) => (
                  <Card key={cvFile.id} data-testid={`admin-cv-${cvFile.id}`}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-xl font-bold">{cvFile.filename}</h3>
                            <Badge variant={cvFile.isActive ? "default" : "secondary"}>
                              {cvFile.isActive ? "Active" : "Inactive"}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500 mb-1">
                            File: {cvFile.filename}
                          </p>
                          <p className="text-sm text-gray-500">
                            Uploaded: {new Date(cvFile.uploadedAt!).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => window.open(cvFile.fileUrl, "_blank")}
                            data-testid={`view-cv-${cvFile.id}`}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          {!cvFile.isActive && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={async () => {
                                try {
                                  await apiRequest("PUT", `/api/cv/${cvFile.id}/activate`);
                                  queryClient.invalidateQueries({ queryKey: ["/api/cv/all"] });
                                  toast({ title: "Success", description: "CV activated successfully" });
                                } catch (error) {
                                  toast({
                                    title: "Error",
                                    description: "Failed to activate CV",
                                    variant: "destructive",
                                  });
                                }
                              }}
                              data-testid={`activate-cv-${cvFile.id}`}
                            >
                              Activate
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={async () => {
                              if (confirm("Are you sure you want to delete this CV file?")) {
                                try {
                                  await apiRequest("DELETE", `/api/cv/${cvFile.id}`);
                                  queryClient.invalidateQueries({ queryKey: ["/api/cv/all"] });
                                  toast({ title: "Success", description: "CV deleted successfully" });
                                } catch (error) {
                                  toast({
                                    title: "Error",
                                    description: "Failed to delete CV",
                                    variant: "destructive",
                                  });
                                }
                              }
                            }}
                            data-testid={`delete-cv-${cvFile.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="messages" className="space-y-6">
            <h2 className="text-2xl font-bold">Contact Messages</h2>

            {messagesLoading ? (
              <p>Loading messages...</p>
            ) : messages.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <MessageSquare className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-lg text-gray-600 dark:text-gray-300">No messages yet</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {messages.map((message) => (
                  <Card key={message.id} data-testid={`admin-message-${message.id}`}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-xl font-bold">
                              {message.firstName} {message.lastName}
                            </h3>
                            {!message.isRead && (
                              <Badge variant="destructive" data-testid={`message-unread-${message.id}`}>
                                Unread
                              </Badge>
                            )}
                          </div>
                          <p className="text-gray-600 dark:text-gray-300 mb-2">
                            <strong>Subject:</strong> {message.subject}
                          </p>
                          <p className="text-sm text-gray-500 mb-2">
                            <strong>Email:</strong> {message.email}
                          </p>
                          {message.company && (
                            <p className="text-sm text-gray-500 mb-2">
                              <strong>Company:</strong> {message.company}
                            </p>
                          )}
                          <p className="text-sm text-gray-500">
                            Received: {new Date(message.createdAt!).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          {!message.isRead && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => markMessageReadMutation.mutate(message.id)}
                              data-testid={`mark-read-${message.id}`}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              if (confirm("Are you sure you want to delete this message?")) {
                                deleteMessageMutation.mutate(message.id);
                              }
                            }}
                            data-testid={`delete-message-${message.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="bg-gray-50 dark:bg-slate-800 p-4 rounded-lg">
                        <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                          {message.message}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* CV Dialog */}
        <Dialog open={cvDialogOpen} onOpenChange={setCvDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add CV File</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="cv-filename">Filename</Label>
                <Input
                  id="cv-filename"
                  value={cvForm.filename}
                  onChange={(e) => setCvForm(prev => ({ ...prev, filename: e.target.value }))}
                  placeholder="e.g., Abakar_Mallah_CV.pdf"
                  data-testid="cv-filename-input"
                />
              </div>
              <div>
                <Label htmlFor="cv-url">File URL</Label>
                <Input
                  id="cv-url"
                  value={cvForm.fileUrl}
                  onChange={(e) => setCvForm(prev => ({ ...prev, fileUrl: e.target.value }))}
                  placeholder="https://example.com/path/to/cv.pdf"
                  data-testid="cv-url-input"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Upload your CV to a cloud service (Google Drive, Dropbox, etc.) and paste the public URL here.
                </p>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setCvDialogOpen(false)} data-testid="cv-cancel-button">
                  Cancel
                </Button>
                <Button onClick={handleAddCV} disabled={isUploadingCV} data-testid="cv-submit-button">
                  {isUploadingCV ? (
                    <>
                      <Save className="w-4 h-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Add CV
                    </>
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Project Dialog */}
        <ProjectDialog
          open={isProjectDialogOpen}
          onOpenChange={setIsProjectDialogOpen}
          project={editingProject}
          onSubmit={(data) => {
            if (editingProject) {
              updateProjectMutation.mutate({ id: editingProject.id, data });
            } else {
              createProjectMutation.mutate(data);
            }
          }}
          isSubmitting={createProjectMutation.isPending || updateProjectMutation.isPending}
        />

        {/* Blog Dialog */}
        <BlogDialog
          open={isBlogDialogOpen}
          onOpenChange={setIsBlogDialogOpen}
          post={editingBlogPost}
          onSubmit={(data) => {
            if (editingBlogPost) {
              updateBlogMutation.mutate({ id: editingBlogPost.id, data });
            } else {
              createBlogMutation.mutate(data);
            }
          }}
          isSubmitting={createBlogMutation.isPending || updateBlogMutation.isPending}
        />
      </div>
    </div>
  );
}

// Project Dialog Component
function ProjectDialog({
  open,
  onOpenChange,
  project,
  onSubmit,
  isSubmitting,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project | null;
  onSubmit: (data: InsertProject) => void;
  isSubmitting: boolean;
}) {
  const [formData, setFormData] = useState<InsertProject>({
    title: "",
    description: "",
    organization: "",
    period: "",
    technologies: [],
    category: "",
    imageUrl: "",
    projectUrl: "",
    githubUrl: "",
    featured: false,
  });

  React.useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        description: project.description,
        organization: project.organization || "",
        period: project.period || "",
        technologies: project.technologies || [],
        category: project.category || "",
        imageUrl: project.imageUrl || "",
        projectUrl: project.projectUrl || "",
        githubUrl: project.githubUrl || "",
        featured: project.featured || false,
      });
    } else {
      setFormData({
        title: "",
        description: "",
        organization: "",
        period: "",
        technologies: [],
        category: "",
        imageUrl: "",
        projectUrl: "",
        githubUrl: "",
        featured: false,
      });
    }
  }, [project, open]);

  const handleTechnologiesChange = (value: string) => {
    const technologies = value.split(",").map(tech => tech.trim()).filter(tech => tech.length > 0);
    setFormData(prev => ({ ...prev, technologies }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{project ? "Edit Project" : "Add New Project"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                required
                data-testid="project-title-input"
              />
            </div>
            <div>
              <Label htmlFor="organization">Organization</Label>
              <Input
                id="organization"
                value={formData.organization || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, organization: e.target.value }))}
                data-testid="project-organization-input"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              required
              data-testid="project-description-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="period">Period</Label>
              <Input
                id="period"
                value={formData.period || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, period: e.target.value }))}
                placeholder="e.g., Jan 2024 - Present"
                data-testid="project-period-input"
              />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                data-testid="project-category-input"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="technologies">Technologies (comma-separated)</Label>
            <Input
              id="technologies"
              value={(formData.technologies || []).join(", ")}
              onChange={(e) => handleTechnologiesChange(e.target.value)}
              placeholder="e.g., React, Node.js, PostgreSQL"
              data-testid="project-technologies-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input
                id="imageUrl"
                type="url"
                value={formData.imageUrl || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                data-testid="project-image-input"
              />
            </div>
            <div>
              <Label htmlFor="projectUrl">Project URL</Label>
              <Input
                id="projectUrl"
                type="url"
                value={formData.projectUrl || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, projectUrl: e.target.value }))}
                data-testid="project-url-input"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="githubUrl">GitHub URL</Label>
            <Input
              id="githubUrl"
              type="url"
              value={formData.githubUrl || ""}
              onChange={(e) => setFormData(prev => ({ ...prev, githubUrl: e.target.value }))}
              data-testid="project-github-input"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="featured"
              checked={formData.featured || false}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
              data-testid="project-featured-switch"
            />
            <Label htmlFor="featured">Featured project</Label>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} data-testid="project-cancel-button">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} data-testid="project-submit-button">
              {isSubmitting ? (
                <>
                  <Save className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {project ? "Update" : "Create"} Project
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Blog Dialog Component  
function BlogDialog({
  open,
  onOpenChange,
  post,
  onSubmit,
  isSubmitting,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  post: BlogPost | null;
  onSubmit: (data: InsertBlogPost) => void;
  isSubmitting: boolean;
}) {
  const [formData, setFormData] = useState<InsertBlogPost>({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    imageUrl: "",
    tags: [],
    published: false,
    readTime: 5,
  });

  React.useEffect(() => {
    if (post) {
      setFormData({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt || "",
        content: post.content,
        imageUrl: post.imageUrl || "",
        tags: post.tags || [],
        published: post.published || false,
        readTime: post.readTime || 5,
      });
    } else {
      setFormData({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        imageUrl: "",
        tags: [],
        published: false,
        readTime: 5,
      });
    }
  }, [post, open]);

  const handleTagsChange = (value: string) => {
    const tags = value.split(",").map(tag => tag.trim()).filter(tag => tag.length > 0);
    setFormData(prev => ({ ...prev, tags }));
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^\w ]+/g, '')
      .replace(/ +/g, '-');
  };

  const handleTitleChange = (title: string) => {
    const slug = generateSlug(title);
    setFormData(prev => ({ ...prev, title, slug }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{post ? "Edit Blog Post" : "Create New Blog Post"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              required
              data-testid="blog-title-input"
            />
          </div>

          <div>
            <Label htmlFor="slug">Slug *</Label>
            <Input
              id="slug"
              value={formData.slug}
              onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
              required
              data-testid="blog-slug-input"
            />
          </div>

          <div>
            <Label htmlFor="excerpt">Excerpt</Label>
            <Textarea
              id="excerpt"
              value={formData.excerpt || ""}
              onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
              rows={2}
              placeholder="Brief description of the post..."
              data-testid="blog-excerpt-input"
            />
          </div>

          <div>
            <Label htmlFor="content">Content * (Markdown supported)</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              rows={12}
              required
              placeholder="Write your blog post content here..."
              data-testid="blog-content-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="imageUrl">Featured Image URL</Label>
              <Input
                id="imageUrl"
                type="url"
                value={formData.imageUrl || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                data-testid="blog-image-input"
              />
            </div>
            <div>
              <Label htmlFor="readTime">Read Time (minutes)</Label>
              <Input
                id="readTime"
                type="number"
                value={formData.readTime || 5}
                onChange={(e) => setFormData(prev => ({ ...prev, readTime: parseInt(e.target.value) || 5 }))}
                min="1"
                data-testid="blog-read-time-input"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="tags">Tags (comma-separated)</Label>
            <Input
              id="tags"
              value={(formData.tags || []).join(", ")}
              onChange={(e) => handleTagsChange(e.target.value)}
              placeholder="e.g., AWS, Cloud Architecture, Tutorial"
              data-testid="blog-tags-input"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="published"
              checked={formData.published || false}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, published: checked }))}
              data-testid="blog-published-switch"
            />
            <Label htmlFor="published">Publish immediately</Label>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} data-testid="blog-cancel-button">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} data-testid="blog-submit-button">
              {isSubmitting ? (
                <>
                  <Save className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {post ? "Update" : "Create"} Post
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}