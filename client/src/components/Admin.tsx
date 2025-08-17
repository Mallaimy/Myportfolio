import { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Plus, X, FileText, Upload, Code, Award, Trash2, Mail, MessageSquare, Edit } from "lucide-react";
import type { InsertProject, InsertCvFile, InsertSkill, InsertCertification, Project, Skill, Certification, ContactMessage } from "@shared/schema";

export default function Admin() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const queryClient = useQueryClient();
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [newTech, setNewTech] = useState("");
  const [activeTab, setActiveTab] = useState<"projects" | "skills" | "certifications" | "cv" | "messages">("projects");

  // Fetch existing data
  const { data: existingProjects } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
    enabled: isAuthenticated,
  });

  const { data: existingSkills } = useQuery<Skill[]>({
    queryKey: ["/api/skills"],
    enabled: isAuthenticated,
  });

  const { data: existingCertifications } = useQuery<Certification[]>({
    queryKey: ["/api/certifications"],
    enabled: isAuthenticated,
  });

  const { data: contactMessages } = useQuery<ContactMessage[]>({
    queryKey: ["/api/contact"],
    enabled: isAuthenticated,
  });

  // CV state
  const [cvData, setCvData] = useState<InsertCvFile>({
    filename: "",
    fileUrl: "",
  });

  // Skills state
  const [skillData, setSkillData] = useState<InsertSkill>({
    name: "",
    category: "",
    level: 50,
    description: "",
    icon: "",
    featured: false,
  });

  // Certifications state
  const [certificationData, setCertificationData] = useState<InsertCertification>({
    name: "",
    issuer: "",
    issueDate: "",
    expiryDate: "",
    credentialId: "",
    credentialUrl: "",
    badgeUrl: "",
    description: "",
    category: "",
    skills: [],
    featured: false,
  });

  const [certSkills, setCertSkills] = useState<string[]>([]);
  const [newCertSkill, setNewCertSkill] = useState("");
  
  // Edit states
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [editingCertification, setEditingCertification] = useState<Certification | null>(null);
  
  // Local skill levels for smooth UI updates
  const [localSkillLevels, setLocalSkillLevels] = useState<Record<string, number>>({});
  const skillUpdateTimeouts = useRef<Record<string, NodeJS.Timeout>>({});
  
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

  // Add mutations
  const addCvMutation = useMutation({
    mutationFn: async (cv: InsertCvFile) => {
      const response = await apiRequest("POST", "/api/cv/manual", cv);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "CV Added!",
        description: "Your CV has been successfully added.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/cv"] });
      setCvData({ filename: "", fileUrl: "" });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add CV. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addSkillMutation = useMutation({
    mutationFn: async (skill: InsertSkill) => {
      const response = await apiRequest("POST", "/api/skills", skill);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Skill Added!",
        description: "Your skill has been successfully added.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/skills"] });
      setSkillData({
        name: "",
        category: "",
        level: 50,
        description: "",
        icon: "",
        featured: false,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add skill. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addCertificationMutation = useMutation({
    mutationFn: async (certification: InsertCertification) => {
      const response = await apiRequest("POST", "/api/certifications", certification);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Certification Added!",
        description: "Your certification has been successfully added.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/certifications"] });
      setCertificationData({
        name: "",
        issuer: "",
        issueDate: "",
        expiryDate: "",
        credentialId: "",
        credentialUrl: "",
        badgeUrl: "",
        description: "",
        category: "",
        skills: [],
        featured: false,
      });
      setCertSkills([]);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add certification. Please try again.",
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
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add project. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateProjectMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: Partial<InsertProject> }) => {
      const response = await apiRequest("PUT", `/api/projects/${id}`, data);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Project Updated!",
        description: "Your project has been successfully updated.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      setEditingProject(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update project. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateSkillMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: Partial<InsertSkill> }) => {
      const response = await apiRequest("PUT", `/api/skills/${id}`, data);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/skills"] });
      setEditingSkill(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update skill. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Debounced skill level update function
  const debouncedSkillUpdate = useCallback((skillId: string, newLevel: number) => {
    // Clear existing timeout for this skill
    if (skillUpdateTimeouts.current[skillId]) {
      clearTimeout(skillUpdateTimeouts.current[skillId]);
    }

    // Set new timeout for database update
    skillUpdateTimeouts.current[skillId] = setTimeout(() => {
      updateSkillMutation.mutate({ 
        id: skillId, 
        data: { level: newLevel } 
      });
      delete skillUpdateTimeouts.current[skillId];
    }, 500); // 500ms delay
  }, [updateSkillMutation]);

  // Handle skill level change with immediate UI update and debounced API call
  const handleSkillLevelChange = useCallback((skillId: string, newLevel: number) => {
    // Update local state immediately for smooth UI
    setLocalSkillLevels(prev => ({ ...prev, [skillId]: newLevel }));
    
    // Debounce the API call
    debouncedSkillUpdate(skillId, newLevel);
  }, [debouncedSkillUpdate]);

  const updateCertificationMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: Partial<InsertCertification> }) => {
      const response = await apiRequest("PUT", `/api/certifications/${id}`, data);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Certification Updated!",
        description: "Your certification has been successfully updated.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/certifications"] });
      setEditingCertification(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update certification. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete mutations
  const deleteProjectMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/projects/${id}`);
    },
    onSuccess: () => {
      toast({
        title: "Project Deleted",
        description: "Project has been successfully deleted.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete project.",
        variant: "destructive",
      });
    },
  });

  const deleteSkillMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/skills/${id}`);
    },
    onSuccess: () => {
      toast({
        title: "Skill Deleted",
        description: "Skill has been successfully deleted.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/skills"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete skill.",
        variant: "destructive",
      });
    },
  });

  const deleteCertificationMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/certifications/${id}`);
    },
    onSuccess: () => {
      toast({
        title: "Certification Deleted",
        description: "Certification has been successfully deleted.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/certifications"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete certification.",
        variant: "destructive",
      });
    },
  });

  // Form handlers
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

  const handleSkillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addSkillMutation.mutate(skillData);
  };

  const handleCertificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const certData = {
      ...certificationData,
      skills: certSkills,
    };
    addCertificationMutation.mutate(certData);
  };

  const addCertSkill = () => {
    if (newCertSkill.trim() && !certSkills.includes(newCertSkill.trim())) {
      setCertSkills([...certSkills, newCertSkill.trim()]);
      setNewCertSkill("");
    }
  };

  const removeCertSkill = (skill: string) => {
    setCertSkills(certSkills.filter(s => s !== skill));
  };

  const handleSkillInputChange = (field: keyof InsertSkill, value: string | boolean | number) => {
    setSkillData(prev => ({ ...prev, [field]: value }));
  };

  const handleCertificationInputChange = (field: keyof InsertCertification, value: string | boolean | string[]) => {
    setCertificationData(prev => ({ ...prev, [field]: value }));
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
            <div className="bg-gray-100 p-1 rounded-lg grid grid-cols-2 md:grid-cols-5 gap-1">
              <button
                onClick={() => setActiveTab("projects")}
                className={`px-4 py-2 rounded-md font-medium transition-all text-sm ${
                  activeTab === "projects"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Plus className="w-4 h-4 mr-2 inline" />
                Projects
              </button>
              <button
                onClick={() => setActiveTab("skills")}
                className={`px-4 py-2 rounded-md font-medium transition-all text-sm ${
                  activeTab === "skills"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Code className="w-4 h-4 mr-2 inline" />
                Skills
              </button>
              <button
                onClick={() => setActiveTab("certifications")}
                className={`px-4 py-2 rounded-md font-medium transition-all text-sm ${
                  activeTab === "certifications"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Award className="w-4 h-4 mr-2 inline" />
                Certifications
              </button>
              <button
                onClick={() => setActiveTab("cv")}
                className={`px-4 py-2 rounded-md font-medium transition-all text-sm ${
                  activeTab === "cv"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <FileText className="w-4 h-4 mr-2 inline" />
                CV Management
              </button>
              <button
                onClick={() => setActiveTab("messages")}
                className={`px-4 py-2 rounded-md font-medium transition-all text-sm ${
                  activeTab === "messages"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <MessageSquare className="w-4 h-4 mr-2 inline" />
                Messages
              </button>
            </div>
          </div>

          <Card className="bg-white shadow-lg">
            <CardContent className="p-8">
              {/* PROJECTS TAB */}
              {activeTab === "projects" && (
                <div className="space-y-8">
                  {/* Existing Projects List */}
                  {existingProjects && existingProjects.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Existing Projects</h3>
                      <div className="grid gap-4">
                        {existingProjects.map((project) => (
                          <div key={project.id} className="bg-gray-50 rounded-lg p-4 flex justify-between items-start">
                            <div className="flex-1">
                              <h4 className="font-medium text-slate-900">{project.title}</h4>
                              <p className="text-sm text-slate-600 mt-1">{project.description}</p>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {project.technologies?.map((tech, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                              {project.featured && (
                                <Badge className="mt-2 bg-orange-100 text-orange-800">Featured</Badge>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setEditingProject(project)}
                                className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                                data-testid={`button-edit-project-${project.id}`}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => deleteProjectMutation.mutate(project.id)}
                                disabled={deleteProjectMutation.isPending}
                                className="text-red-600 hover:text-red-800 hover:bg-red-50"
                                data-testid={`button-delete-project-${project.id}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Edit Project Form */}
                  {editingProject && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-slate-900">Edit Project: {editingProject.title}</h3>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingProject(null)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.target as HTMLFormElement);
                        const updatedData = {
                          title: formData.get('edit-title') as string,
                          description: formData.get('edit-description') as string,
                          organization: formData.get('edit-organization') as string,
                          period: formData.get('edit-period') as string,
                          category: formData.get('edit-category') as string,
                          imageUrl: formData.get('edit-imageUrl') as string,
                          projectUrl: formData.get('edit-projectUrl') as string,
                          githubUrl: formData.get('edit-githubUrl') as string,
                          featured: formData.get('edit-featured') === 'on',
                          technologies: editingProject.technologies, // Keep existing for now
                        };
                        updateProjectMutation.mutate({ id: editingProject.id, data: updatedData });
                      }} className="grid md:grid-cols-2 gap-4">
                        <Input name="edit-title" defaultValue={editingProject.title} placeholder="Project Title" required />
                        <Input name="edit-category" defaultValue={editingProject.category || ''} placeholder="Category" />
                        <Input name="edit-organization" defaultValue={editingProject.organization || ''} placeholder="Organization" />
                        <Input name="edit-period" defaultValue={editingProject.period || ''} placeholder="Period" />
                        <Input name="edit-imageUrl" defaultValue={editingProject.imageUrl || ''} placeholder="Image URL" />
                        <Input name="edit-projectUrl" defaultValue={editingProject.projectUrl || ''} placeholder="Project URL" />
                        <Input name="edit-githubUrl" defaultValue={editingProject.githubUrl || ''} placeholder="GitHub URL" />
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            name="edit-featured"
                            id="edit-featured"
                            defaultChecked={editingProject.featured || false}
                            className="w-4 h-4"
                          />
                          <Label htmlFor="edit-featured">Featured Project</Label>
                        </div>
                        <div className="md:col-span-2">
                          <Textarea
                            name="edit-description"
                            defaultValue={editingProject.description || ''}
                            placeholder="Project Description"
                            rows={3}
                          />
                        </div>
                        <div className="md:col-span-2 flex gap-2">
                          <Button type="submit" disabled={updateProjectMutation.isPending}>
                            {updateProjectMutation.isPending ? 'Updating...' : 'Update Project'}
                          </Button>
                          <Button type="button" variant="outline" onClick={() => setEditingProject(null)}>
                            Cancel
                          </Button>
                        </div>
                      </form>
                    </div>
                  )}
                  
                  {/* Add New Project Form */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Add New Project</h3>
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
                          checked={formData.featured || false}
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
                  </div>
                </div>
              )}

              {/* SKILLS TAB */}
              {activeTab === "skills" && (
                <div className="space-y-8">
                  {/* Existing Skills List */}
                  {existingSkills && existingSkills.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Existing Skills</h3>
                      <div className="grid gap-4">
                        {existingSkills.map((skill) => (
                          <div key={skill.id} className="bg-gray-50 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-medium text-slate-900">{skill.name}</h4>
                                  <Badge variant="outline" className="text-xs">
                                    {skill.level}%
                                  </Badge>
                                </div>
                                <p className="text-sm text-slate-600">{skill.category}</p>
                                {skill.description && (
                                  <p className="text-sm text-slate-500 mt-1">{skill.description}</p>
                                )}
                                {skill.featured && (
                                  <Badge className="mt-2 bg-orange-100 text-orange-800">Featured</Badge>
                                )}
                              </div>
                              <div className="flex gap-2 ml-4">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => setEditingSkill(skill)}
                                  className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                                  data-testid={`button-edit-skill-${skill.id}`}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => deleteSkillMutation.mutate(skill.id)}
                                  disabled={deleteSkillMutation.isPending}
                                  className="text-red-600 hover:text-red-800 hover:bg-red-50"
                                  data-testid={`button-delete-skill-${skill.id}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                            
                            {/* Quick Level Adjuster */}
                            <div className="mt-3 p-3 bg-white rounded border">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-slate-700">Skill Level</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-bold text-blue-600">
                                    {localSkillLevels[skill.id] ?? skill.level}%
                                  </span>
                                  {skillUpdateTimeouts.current[skill.id] && (
                                    <div className="w-3 h-3 border border-blue-500 border-t-transparent rounded-full animate-spin" />
                                  )}
                                </div>
                              </div>
                              
                              {/* Visual Progress Bar */}
                              <div className="mb-3">
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
                                    style={{ width: `${localSkillLevels[skill.id] ?? skill.level}%` }}
                                  />
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-3">
                                <input
                                  type="range"
                                  min="0"
                                  max="100"
                                  value={localSkillLevels[skill.id] ?? skill.level}
                                  onChange={(e) => {
                                    const newLevel = parseInt(e.target.value);
                                    handleSkillLevelChange(skill.id, newLevel);
                                  }}
                                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-smooth"
                                  data-testid={`slider-skill-level-${skill.id}`}
                                />
                                <input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={localSkillLevels[skill.id] ?? skill.level}
                                  onChange={(e) => {
                                    const newLevel = parseInt(e.target.value) || 0;
                                    if (newLevel >= 0 && newLevel <= 100) {
                                      handleSkillLevelChange(skill.id, newLevel);
                                    }
                                  }}
                                  className="w-16 px-2 py-1 text-sm border rounded transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
                                  data-testid={`input-skill-level-${skill.id}`}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Edit Skill Form */}
                  {editingSkill && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-slate-900">Edit Skill: {editingSkill.name}</h3>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingSkill(null)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.target as HTMLFormElement);
                        const updatedData = {
                          name: formData.get('edit-skill-name') as string,
                          category: formData.get('edit-skill-category') as string,
                          level: parseInt(formData.get('edit-skill-level') as string),
                          description: formData.get('edit-skill-description') as string,
                          icon: formData.get('edit-skill-icon') as string,
                          featured: formData.get('edit-skill-featured') === 'on',
                        };
                        updateSkillMutation.mutate({ id: editingSkill.id, data: updatedData });
                      }} className="grid md:grid-cols-2 gap-4">
                        <Input name="edit-skill-name" defaultValue={editingSkill.name} placeholder="Skill Name" required />
                        <Input name="edit-skill-category" defaultValue={editingSkill.category} placeholder="Category" required />
                        <Input name="edit-skill-level" type="number" min="0" max="100" defaultValue={editingSkill.level} placeholder="Level (0-100)" required />
                        <Input name="edit-skill-icon" defaultValue={editingSkill.icon || ''} placeholder="Icon name" />
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            name="edit-skill-featured"
                            id="edit-skill-featured"
                            defaultChecked={editingSkill.featured || false}
                            className="w-4 h-4"
                          />
                          <Label htmlFor="edit-skill-featured">Featured Skill</Label>
                        </div>
                        <div className="md:col-span-2">
                          <Textarea
                            name="edit-skill-description"
                            defaultValue={editingSkill.description || ''}
                            placeholder="Skill Description"
                            rows={3}
                          />
                        </div>
                        <div className="md:col-span-2 flex gap-2">
                          <Button type="submit" disabled={updateSkillMutation.isPending}>
                            {updateSkillMutation.isPending ? 'Updating...' : 'Update Skill'}
                          </Button>
                          <Button type="button" variant="outline" onClick={() => setEditingSkill(null)}>
                            Cancel
                          </Button>
                        </div>
                      </form>
                    </div>
                  )}
                  
                  {/* Add New Skill Form */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Add New Skill</h3>
                    <form onSubmit={handleSkillSubmit} className="space-y-6">
                      <div className="text-center mb-6">
                        <Code className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">Add New Skill</h3>
                        <p className="text-slate-600">Add technical skills to showcase your expertise</p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="skill-name" className="text-sm font-medium text-slate-700">
                            Skill Name *
                          </Label>
                          <Input
                            id="skill-name"
                            type="text"
                            value={skillData.name}
                            onChange={(e) => handleSkillInputChange("name", e.target.value)}
                            placeholder="e.g., React, AWS, Docker"
                            required
                            className="mt-1"
                            data-testid="input-skill-name"
                          />
                        </div>

                        <div>
                          <Label htmlFor="skill-category" className="text-sm font-medium text-slate-700">
                            Category *
                          </Label>
                          <Input
                            id="skill-category"
                            type="text"
                            value={skillData.category}
                            onChange={(e) => handleSkillInputChange("category", e.target.value)}
                            placeholder="e.g., Frontend, Backend, Cloud, DevOps"
                            required
                            className="mt-1"
                            data-testid="input-skill-category"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="skill-level" className="text-sm font-medium text-slate-700">
                          Skill Level (1-100) *
                        </Label>
                        <Input
                          id="skill-level"
                          type="number"
                          min="1"
                          max="100"
                          value={skillData.level}
                          onChange={(e) => handleSkillInputChange("level", parseInt(e.target.value))}
                          placeholder="75"
                          required
                          className="mt-1"
                          data-testid="input-skill-level"
                        />
                      </div>

                      <div>
                        <Label htmlFor="skill-description" className="text-sm font-medium text-slate-700">
                          Description
                        </Label>
                        <Textarea
                          id="skill-description"
                          value={skillData.description || ""}
                          onChange={(e) => handleSkillInputChange("description", e.target.value)}
                          placeholder="Brief description of your experience with this skill..."
                          rows={3}
                          className="mt-1"
                          data-testid="textarea-skill-description"
                        />
                      </div>

                      <div>
                        <Label htmlFor="skill-icon" className="text-sm font-medium text-slate-700">
                          Icon (Lucide icon name or URL)
                        </Label>
                        <Input
                          id="skill-icon"
                          type="text"
                          value={skillData.icon || ""}
                          onChange={(e) => handleSkillInputChange("icon", e.target.value)}
                          placeholder="e.g., Code, Cloud, Database"
                          className="mt-1"
                          data-testid="input-skill-icon"
                        />
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          id="skill-featured"
                          type="checkbox"
                          checked={skillData.featured || false}
                          onChange={(e) => handleSkillInputChange("featured", e.target.checked)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          data-testid="checkbox-skill-featured"
                        />
                        <Label htmlFor="skill-featured" className="text-sm font-medium text-slate-700">
                          Featured Skill
                        </Label>
                      </div>

                      <div className="flex gap-4 pt-6">
                        <Button
                          type="submit"
                          disabled={addSkillMutation.isPending}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 font-medium"
                          data-testid="button-add-skill"
                        >
                          {addSkillMutation.isPending ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                              Adding...
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4 mr-2" />
                              Add Skill
                            </>
                          )}
                        </Button>
                        
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => window.location.href = "/"}
                          className="px-8 py-3"
                          data-testid="button-back-portfolio"
                        >
                          Back to Portfolio
                        </Button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* CERTIFICATIONS TAB */}
              {activeTab === "certifications" && (
                <div className="space-y-8">
                  {/* Existing Certifications List */}
                  {existingCertifications && existingCertifications.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Existing Certifications</h3>
                      <div className="grid gap-4">
                        {existingCertifications.map((cert) => (
                          <div key={cert.id} className="bg-gray-50 rounded-lg p-4 flex justify-between items-start">
                            <div className="flex-1">
                              <h4 className="font-medium text-slate-900">{cert.name}</h4>
                              <p className="text-sm text-slate-600 mt-1">{cert.issuer}</p>
                              {cert.description && (
                                <p className="text-sm text-slate-500 mt-1">{cert.description}</p>
                              )}
                              <div className="flex flex-wrap gap-1 mt-2">
                                <Badge variant="outline" className="text-xs">
                                  {cert.category}
                                </Badge>
                                {cert.issueDate && (
                                  <Badge variant="outline" className="text-xs">
                                    {cert.issueDate}
                                  </Badge>
                                )}
                              </div>
                              {cert.featured && (
                                <Badge className="mt-2 bg-orange-100 text-orange-800">Featured</Badge>
                              )}
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deleteCertificationMutation.mutate(cert.id)}
                              disabled={deleteCertificationMutation.isPending}
                              className="text-red-600 hover:text-red-800 hover:bg-red-50 ml-4"
                              data-testid={`button-delete-certification-${cert.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Add New Certification Form */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Add New Certification</h3>
                    <form onSubmit={handleCertificationSubmit} className="space-y-6">
                      <div className="text-center mb-6">
                        <Award className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">Add New Certification</h3>
                        <p className="text-slate-600">Add professional certifications and achievements</p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="cert-name" className="text-sm font-medium text-slate-700">
                            Certification Name *
                          </Label>
                          <Input
                            id="cert-name"
                            type="text"
                            value={certificationData.name}
                            onChange={(e) => handleCertificationInputChange("name", e.target.value)}
                            placeholder="e.g., AWS Solutions Architect"
                            required
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor="cert-issuer" className="text-sm font-medium text-slate-700">
                            Issuer *
                          </Label>
                          <Input
                            id="cert-issuer"
                            type="text"
                            value={certificationData.issuer}
                            onChange={(e) => handleCertificationInputChange("issuer", e.target.value)}
                            placeholder="e.g., Amazon Web Services"
                            required
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="cert-issue-date" className="text-sm font-medium text-slate-700">
                            Issue Date
                          </Label>
                          <Input
                            id="cert-issue-date"
                            type="date"
                            value={certificationData.issueDate || ""}
                            onChange={(e) => handleCertificationInputChange("issueDate", e.target.value)}
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor="cert-expiry-date" className="text-sm font-medium text-slate-700">
                            Expiry Date
                          </Label>
                          <Input
                            id="cert-expiry-date"
                            type="date"
                            value={certificationData.expiryDate || ""}
                            onChange={(e) => handleCertificationInputChange("expiryDate", e.target.value)}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="cert-description" className="text-sm font-medium text-slate-700">
                          Description
                        </Label>
                        <Textarea
                          id="cert-description"
                          value={certificationData.description || ""}
                          onChange={(e) => handleCertificationInputChange("description", e.target.value)}
                          placeholder="Brief description of the certification..."
                          rows={3}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="cert-category" className="text-sm font-medium text-slate-700">
                          Category
                        </Label>
                        <Input
                          id="cert-category"
                          type="text"
                          value={certificationData.category || ""}
                          onChange={(e) => handleCertificationInputChange("category", e.target.value)}
                          placeholder="e.g., Cloud, Security, Development"
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label className="text-sm font-medium text-slate-700">
                          Related Skills
                        </Label>
                        <div className="flex gap-2 mt-2 mb-3">
                          <Input
                            type="text"
                            value={newCertSkill}
                            onChange={(e) => setNewCertSkill(e.target.value)}
                            placeholder="Add skill..."
                            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCertSkill())}
                            className="flex-1"
                          />
                          <Button type="button" onClick={addCertSkill} size="sm">
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {certSkills.map((skill, index) => (
                            <Badge key={index} variant="secondary" className="flex items-center gap-1">
                              {skill}
                              <button
                                type="button"
                                onClick={() => removeCertSkill(skill)}
                                className="ml-1 hover:text-red-600"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          id="cert-featured"
                          type="checkbox"
                          checked={certificationData.featured || false}
                          onChange={(e) => handleCertificationInputChange("featured", e.target.checked)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <Label htmlFor="cert-featured" className="text-sm font-medium text-slate-700">
                          Featured Certification
                        </Label>
                      </div>

                      <div className="flex gap-4 pt-6">
                        <Button
                          type="submit"
                          disabled={addCertificationMutation.isPending}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 font-medium"
                        >
                          {addCertificationMutation.isPending ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                              Adding...
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4 mr-2" />
                              Add Certification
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
                  </div>
                </div>
              )}

              {/* MESSAGES TAB */}
              {activeTab === "messages" && (
                <div className="space-y-8">
                  <div className="text-center mb-6">
                    <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Contact Messages</h3>
                    <p className="text-slate-600">View and manage messages from your contact form</p>
                  </div>

                  {contactMessages && contactMessages.length > 0 ? (
                    <div className="space-y-4">
                      {contactMessages.map((message) => (
                        <Card key={message.id} className={`border-l-4 ${message.isRead ? 'border-l-gray-300 bg-gray-50' : 'border-l-blue-500 bg-blue-50'}`}>
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="font-semibold text-slate-900">
                                  {message.firstName} {message.lastName}
                                </h4>
                                <p className="text-sm text-slate-600">{message.email}</p>
                                {message.company && (
                                  <p className="text-sm text-slate-500">{message.company}</p>
                                )}
                              </div>
                              <div className="text-right">
                                <p className="text-sm text-slate-500">
                                  {message.createdAt ? new Date(message.createdAt).toLocaleDateString() : 'Unknown date'}
                                </p>
                                {!message.isRead && (
                                  <Badge className="bg-blue-100 text-blue-800 ml-2">New</Badge>
                                )}
                              </div>
                            </div>
                            
                            <div className="mb-4">
                              <h5 className="font-medium text-slate-900 mb-2">Subject: {message.subject}</h5>
                              <p className="text-slate-700 whitespace-pre-wrap">{message.message}</p>
                            </div>

                            <div className="flex gap-2">
                              {!message.isRead && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={async () => {
                                    try {
                                      await fetch(`/api/contact/${message.id}/read`, { method: 'PUT' });
                                      queryClient.invalidateQueries({ queryKey: ['/api/contact'] });
                                      toast({
                                        title: "Message marked as read",
                                        description: "The message has been marked as read.",
                                      });
                                    } catch (error) {
                                      toast({
                                        title: "Error",
                                        description: "Failed to mark message as read.",
                                        variant: "destructive",
                                      });
                                    }
                                  }}
                                >
                                  Mark as Read
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={async () => {
                                  if (confirm('Are you sure you want to delete this message?')) {
                                    try {
                                      const response = await fetch(`/api/contact/${message.id}`, { method: 'DELETE' });
                                      if (response.ok) {
                                        queryClient.invalidateQueries({ queryKey: ['/api/contact'] });
                                        toast({
                                          title: "Success!",
                                          description: "Message has been deleted successfully.",
                                        });
                                      } else {
                                        throw new Error('Failed to delete');
                                      }
                                    } catch (error) {
                                      console.error('Delete error:', error);
                                      toast({
                                        title: "Error",
                                        description: "Failed to delete message. Please try again.",
                                        variant: "destructive",
                                      });
                                    }
                                  }
                                }}
                              >
                                <Trash2 className="w-4 h-4 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No messages yet</h3>
                      <p className="text-gray-600">Contact messages will appear here when people submit the contact form.</p>
                    </div>
                  )}
                </div>
              )}

              {/* CV TAB */}
              {activeTab === "cv" && (
                <form onSubmit={handleCvSubmit} className="space-y-6">
                  <div className="text-center mb-6">
                    <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">CV Management</h3>
                    <p className="text-slate-600">Add your CV file for download</p>
                  </div>

                  <div>
                    <Label htmlFor="cv-filename" className="text-sm font-medium text-slate-700">
                      CV Filename *
                    </Label>
                    <Input
                      id="cv-filename"
                      type="text"
                      value={cvData.filename}
                      onChange={(e) => handleCvInputChange("filename", e.target.value)}
                      placeholder="e.g., Abakar-Mahamat-CV-2024.pdf"
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cv-url" className="text-sm font-medium text-slate-700">
                      CV File URL *
                    </Label>
                    <Input
                      id="cv-url"
                      type="url"
                      value={cvData.fileUrl}
                      onChange={(e) => handleCvInputChange("fileUrl", e.target.value)}
                      placeholder="https://example.com/cv.pdf"
                      required
                      className="mt-1"
                    />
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
                          Adding...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Add CV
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