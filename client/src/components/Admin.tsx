import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Plus, X, FileText, Upload } from "lucide-react";
import type { InsertProject, InsertCvFile } from "@shared/schema";

export default function Admin() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const queryClient = useQueryClient();
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [newTech, setNewTech] = useState("");
  const [activeTab, setActiveTab] = useState<"projects" | "cv">("projects");
  
  // CV state
  const [cvData, setCvData] = useState<InsertCvFile>({
    filename: "",
    fileUrl: "",
  });
  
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

  const addCvMutation = useMutation({
    mutationFn: async (cv: InsertCvFile) => {
      const response = await apiRequest("POST", "/api/cv/manual", cv);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "CV Added!",
        description: "Your CV has been successfully uploaded.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/cv"] });
      setCvData({ filename: "", fileUrl: "" });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to add CV. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addProjectMutation = useMutation({
    mutationFn: async (project: InsertProject) => {
      const response = await apiRequest("POST", "/api/projects", project);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Project Added!",
        description: "Your project has been successfully added.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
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
      setTechnologies([]);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to add project. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const projectData = {
      ...formData,
      technologies,
    };
    addProjectMutation.mutate(projectData);
  };

  const addTechnology = () => {
    if (newTech.trim() && !technologies.includes(newTech.trim())) {
      setTechnologies([...technologies, newTech.trim()]);
      setNewTech("");
    }
  };

  const removeTechnology = (tech: string) => {
    setTechnologies(technologies.filter(t => t !== tech));
  };

  const handleInputChange = (field: keyof InsertProject, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCvInputChange = (field: keyof InsertCvFile, value: string) => {
    setCvData(prev => ({ ...prev, [field]: value }));
  };

  const handleCvSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCvMutation.mutate(cvData);
  };

  // Show login message if not authenticated
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Admin Access Required</h2>
            <p className="text-slate-600 mb-6">
              You need to be logged in to access the admin panel.
            </p>
            <Button 
              onClick={() => window.location.href = "/api/login"}
              className="w-full"
            >
              Login to Continue
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Admin <span className="text-blue-600">Panel</span>
            </h1>
            <p className="text-lg text-slate-600">
              Manage your portfolio content
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab("projects")}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  activeTab === "projects"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Plus className="w-4 h-4 mr-2 inline" />
                Projects
              </button>
              <button
                onClick={() => setActiveTab("cv")}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  activeTab === "cv"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <FileText className="w-4 h-4 mr-2 inline" />
                CV Management
              </button>
            </div>
          </div>

          <Card className="bg-white shadow-lg">
            <CardContent className="p-8">
              {activeTab === "projects" ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="title" className="text-sm font-medium text-slate-700">
                      Project Title *
                    </Label>
                    <Input
                      id="title"
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      placeholder="e.g., Cloud Infrastructure Automation"
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="category" className="text-sm font-medium text-slate-700">
                      Category
                    </Label>
                    <Input
                      id="category"
                      type="text"
                      value={formData.category || ""}
                      onChange={(e) => handleInputChange("category", e.target.value)}
                      placeholder="e.g., Infrastructure, Data Science, Web Development"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description" className="text-sm font-medium text-slate-700">
                    Description *
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Describe your project..."
                    rows={4}
                    required
                    className="mt-1"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="organization" className="text-sm font-medium text-slate-700">
                      Organization/Company
                    </Label>
                    <Input
                      id="organization"
                      type="text"
                      value={formData.organization || ""}
                      onChange={(e) => handleInputChange("organization", e.target.value)}
                      placeholder="e.g., MSF Holland Chad"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="period" className="text-sm font-medium text-slate-700">
                      Time Period
                    </Label>
                    <Input
                      id="period"
                      type="text"
                      value={formData.period || ""}
                      onChange={(e) => handleInputChange("period", e.target.value)}
                      placeholder="e.g., 2023-2024"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-slate-700">
                    Technologies
                  </Label>
                  <div className="flex gap-2 mt-2 mb-3">
                    <Input
                      type="text"
                      value={newTech}
                      onChange={(e) => setNewTech(e.target.value)}
                      placeholder="Add technology..."
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTechnology())}
                      className="flex-1"
                    />
                    <Button type="button" onClick={addTechnology} size="sm">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-1">
                        {tech}
                        <button
                          type="button"
                          onClick={() => removeTechnology(tech)}
                          className="ml-1 hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="projectUrl" className="text-sm font-medium text-slate-700">
                      Project URL
                    </Label>
                    <Input
                      id="projectUrl"
                      type="url"
                      value={formData.projectUrl || ""}
                      onChange={(e) => handleInputChange("projectUrl", e.target.value)}
                      placeholder="https://project-demo.com"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="githubUrl" className="text-sm font-medium text-slate-700">
                      GitHub URL
                    </Label>
                    <Input
                      id="githubUrl"
                      type="url"
                      value={formData.githubUrl || ""}
                      onChange={(e) => handleInputChange("githubUrl", e.target.value)}
                      placeholder="https://github.com/username/repo"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="imageUrl" className="text-sm font-medium text-slate-700">
                    Image URL
                  </Label>
                  <Input
                    id="imageUrl"
                    type="url"
                    value={formData.imageUrl || ""}
                    onChange={(e) => handleInputChange("imageUrl", e.target.value)}
                    placeholder="https://example.com/project-image.jpg"
                    className="mt-1"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    id="featured"
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => handleInputChange("featured", e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <Label htmlFor="featured" className="text-sm font-medium text-slate-700">
                    Featured Project
                  </Label>
                </div>

                <div className="flex gap-4 pt-6">
                  <Button
                    type="submit"
                    disabled={addProjectMutation.isPending}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 font-medium"
                  >
                    {addProjectMutation.isPending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Project
                      </>
                    )}
                  </Button>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => window.location.href = "/"}
                    className="px-8 py-3"
                  >
                    Back to Portfolio
                  </Button>
                </div>
              </form>
              ) : (
                // CV Management Form
                <form onSubmit={handleCvSubmit} className="space-y-6">
                  <div className="text-center mb-6">
                    <Upload className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Upload CV</h3>
                    <p className="text-slate-600">Add your CV file to enable downloads from your portfolio</p>
                  </div>

                  <div>
                    <Label htmlFor="cv-filename" className="text-sm font-medium text-slate-700">
                      File Name *
                    </Label>
                    <Input
                      id="cv-filename"
                      type="text"
                      value={cvData.filename}
                      onChange={(e) => handleCvInputChange("filename", e.target.value)}
                      placeholder="e.g., Abakar_Mahamat_CV.pdf"
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cv-url" className="text-sm font-medium text-slate-700">
                      File URL *
                    </Label>
                    <Input
                      id="cv-url"
                      type="url"
                      value={cvData.fileUrl}
                      onChange={(e) => handleCvInputChange("fileUrl", e.target.value)}
                      placeholder="https://drive.google.com/uc?id=YOUR_FILE_ID or direct PDF link"
                      required
                      className="mt-1"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      For Google Drive: Share your file publicly and use the format above
                    </p>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <Button
                      type="submit"
                      disabled={addCvMutation.isPending}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 font-medium"
                    >
                      {addCvMutation.isPending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Upload CV
                        </>
                      )}
                    </Button>
                    
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => window.location.href = "/"}
                      className="px-8 py-3"
                    >
                      Back to Portfolio
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}