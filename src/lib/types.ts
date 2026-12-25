export const MODULES = ["home", "inspiration", "toolbox", "profile"] as const;

export type ModuleKey = (typeof MODULES)[number];

export type ModuleAccess = Record<ModuleKey, boolean>;

export type FontSize = "standard" | "large" | "xlarge";

export type UserRole = "admin" | "student";

export type UserStatus = "active" | "disabled";

export type StudentProfile = {
  displayName: string;
  lineId: string;
  phone: string;
  fontSize: FontSize;
};

export type Account = {
  studentId: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  modules: ModuleAccess;
  profile: StudentProfile;
  createdAt: string;
  updatedAt: string;
};

export type ProfileRecord = StudentProfile & {
  updatedAt?: string;
};

export type StoreData = {
  profiles: Record<string, ProfileRecord>;
};

export const MODULE_LABELS: Record<ModuleKey, string> = {
  home: "首頁",
  inspiration: "靈感庫",
  toolbox: "百寶箱",
  profile: "我的資料",
};

export function allModules(enabled = true): ModuleAccess {
  return {
    home: enabled,
    inspiration: enabled,
    toolbox: enabled,
    profile: enabled,
  };
}

export function emptyProfile(): StudentProfile {
  return {
    displayName: "",
    lineId: "",
    phone: "",
    fontSize: "standard",
  };
}
