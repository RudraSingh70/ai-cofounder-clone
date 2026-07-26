import { supabase } from "./supabase";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  projectType?: string;
  primaryBlocker?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  tag: string;
  description: string;
  emoji: string;
  validated: boolean;
  milestones: string[];
  competitors: { name: string; gap: string }[];
  marketDemandScore: number;
  auditedChannels: { name: string; threads: number; sentiment: string }[];
  createdAt: string;
}

// Get User by Email
export async function getUserByEmail(email: string): Promise<User | null> {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email);

  if (error || !data || data.length === 0) return null;
  const u = data[0];
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    passwordHash: u.password_hash,
    projectType: u.project_type,
    primaryBlocker: u.primary_blocker,
    createdAt: u.created_at
  };
}

// Get User by ID
export async function getUserById(id: string): Promise<User | null> {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", id);

  if (error || !data || data.length === 0) return null;
  const u = data[0];
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    passwordHash: u.password_hash,
    projectType: u.project_type,
    primaryBlocker: u.primary_blocker,
    createdAt: u.created_at
  };
}

// Create User
export async function createUser(user: Omit<User, "createdAt">): Promise<User> {
  const { data, error } = await supabase
    .from("users")
    .insert([
      {
        id: user.id,
        name: user.name,
        email: user.email,
        password_hash: user.passwordHash,
        project_type: user.projectType,
        primary_blocker: user.primaryBlocker
      }
    ])
    .select();

  if (error || !data || data.length === 0) {
    throw new Error(error?.message || "Failed to create user in Supabase");
  }

  const u = data[0];
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    passwordHash: u.password_hash,
    projectType: u.project_type,
    primaryBlocker: u.primary_blocker,
    createdAt: u.created_at
  };
}

// Get Projects for User
export async function getUserProjects(userId: string): Promise<Project[]> {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", userId);

  if (error || !data) return [];
  return data.map((d) => ({
    id: d.id,
    userId: d.user_id,
    name: d.name,
    tag: d.tag,
    description: d.description,
    emoji: d.emoji,
    validated: d.validated,
    milestones: d.milestones,
    competitors: d.competitors,
    marketDemandScore: d.market_demand_score,
    auditedChannels: d.audited_channels,
    createdAt: d.created_at
  }));
}

// Create Project
export async function createProject(project: Omit<Project, "createdAt">): Promise<Project> {
  const { data, error } = await supabase
    .from("projects")
    .insert([
      {
        id: project.id,
        user_id: project.userId,
        name: project.name,
        tag: project.tag,
        description: project.description,
        emoji: project.emoji,
        validated: project.validated,
        milestones: project.milestones,
        competitors: project.competitors,
        market_demand_score: project.marketDemandScore,
        audited_channels: project.auditedChannels
      }
    ])
    .select();

  if (error || !data || data.length === 0) {
    throw new Error(error?.message || "Failed to create project in Supabase");
  }

  const d = data[0];
  return {
    id: d.id,
    userId: d.user_id,
    name: d.name,
    tag: d.tag,
    description: d.description,
    emoji: d.emoji,
    validated: d.validated,
    milestones: d.milestones,
    competitors: d.competitors,
    marketDemandScore: d.market_demand_score,
    auditedChannels: d.audited_channels,
    createdAt: d.created_at
  };
}
