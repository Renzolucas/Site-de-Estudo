/**
 * StudyOS Frontend - Typed API Integration Service
 * Conexão com o backend REST Java Spring Boot (http://localhost:8080/api/v1)
 */

export const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) 
  ? import.meta.env.VITE_API_URL 
  : 'https://backend-studyos-production.up.railway.app/api/v1';

export const DEFAULT_USER_ID = 1;

// ── Enums & Types ────────────────────────────────────────────────────────────

export type Season = 'SUMMER' | 'AUTUMN' | 'WINTER' | 'SPRING';
export type TaskCategory = 
  | 'JAVA_BACKEND' 
  | 'FRONTEND' 
  | 'DATABASE' 
  | 'DEVOPS' 
  | 'ENGLISH' 
  | 'EXERCISE' 
  | 'READING' 
  | 'OTHER';

export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'PARTIAL' | 'COMPLETED';
export type CompletionStatus = 'COMPLETED' | 'PARTIAL' | 'INTERRUPTED';

export function formatTaskCategory(category?: string | TaskCategory): string {
  const map: Record<string, string> = {
    JAVA_BACKEND: 'Java Backend',
    FRONTEND: 'Frontend',
    DATABASE: 'Banco de Dados',
    DEVOPS: 'DevOps',
    ENGLISH: 'Inglês',
    EXERCISE: 'Exercício Físico',
    READING: 'Leitura',
    OTHER: 'Outros',
  };
  if (!category) return 'Outros';
  const key = category.toUpperCase().replace(/\s+/g, '_');
  return map[key] || category.replace(/_/g, ' ');
}

export function formatTaskStatus(status?: string | TaskStatus): string {
  const map: Record<string, string> = {
    COMPLETED: 'Concluída',
    completed: 'Concluída',
    PARTIAL: 'Parcial',
    partial: 'Parcial',
    IN_PROGRESS: 'Em Andamento',
    'in-progress': 'Em Andamento',
    PENDING: 'Pendente',
    pending: 'Pendente',
  };
  if (!status) return 'Pendente';
  return map[status] || status;
}

export function formatSeason(season?: string | Season): string {
  const map: Record<string, string> = {
    SUMMER: 'Verão',
    AUTUMN: 'Outono',
    WINTER: 'Inverno',
    SPRING: 'Primavera',
  };
  if (!season) return 'Geral';
  return map[season.toUpperCase()] || season;
}

export interface TaskResponse {
  id: number;
  userId: number;
  title: string;
  description: string;
  category: TaskCategory;
  season: Season;
  seasonId?: number;
  plannedDurationMinutes: number;
  dailyMinMinutes?: number;
  actualDurationMinutes: number | null;
  status: TaskStatus;
  startDate: string;
  endDate: string;
  xpReward: number;
}

export interface SeasonEntityResponse {
  id: number;
  code: Season;
  title: string;
  description: string;
  quarter: string;
  userId: number;
}

export interface SeasonUpdatePayload {
  title?: string;
  description?: string;
}

export interface TaskCreatePayload {
  userId?: number;
  title: string;
  description?: string;
  notes?: string;
  category?: TaskCategory | string;
  season?: Season | string;
  plannedDurationMinutes?: number;
  plannedMinutes?: number;
  dailyMinMinutes?: number;
  startDate?: string;
  endDate?: string;
  xpReward?: number;
}

export interface TimeLogRequest {
  actualMinutes: number;
  completionStatus?: CompletionStatus | 'complete' | 'partial' | 'interrupted';
  notes?: string;
}

export interface TimeLogResponse {
  id: number;
  taskId: number;
  taskTitle: string;
  loggedDurationMinutes: number;
  completionStatus: CompletionStatus;
  notes: string;
  createdAt: string;
}

export type UserRole = 'STUDENT' | 'MENTOR' | 'ADMIN';

export interface UserMentorResponse {
  id: number;
  name: string;
}

export interface UserProfileResponse {
  id: number;
  name: string;
  email: string;
  role?: UserRole;
  mentor?: UserMentorResponse | null;
  level: number;
  currentXp: number;
  streakDays: number;
  frozenCount?: number;
  active?: boolean;
}

export interface AdminActionLogItem {
  id: number;
  actorName: string;
  actorEmail?: string;
  targetUserName?: string;
  action: string;
  details: string;
  createdAt: string;
}

export interface AdminOverviewResponse {
  studentsCount: number;
  mentorsCount: number;
  adminsCount: number;
  activeUsersCount: number;
  inactiveUsersCount: number;
  studentsWithoutMentorCount: number;
  totalTasks: number;
  completedTasks: number;
  totalStudyMinutes: number;
  totalAnnouncements: number;
  recentActions: AdminActionLogItem[];
}

export interface AdminUserResponse {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  mentor?: UserMentorResponse | null;
  level: number;
  currentXp: number;
}

export interface AdminMentorSummaryResponse {
  id: number;
  name: string;
}

export type AnnouncementAudience = 'ALL' | 'STUDENTS' | 'MENTORS' | 'MY_STUDENTS' | 'ONE_STUDENT';

export interface AnnouncementResponse {
  id: number;
  title: string;
  message: string;
  audience: AnnouncementAudience;
  createdAt: string;
  recipientsCount: number;
  authorName: string;
  targetStudentId?: number | null;
  targetStudentName?: string | null;
}

export type MentorActivityStatus = 'UP_TO_DATE' | 'ATTENTION' | 'INACTIVE';

export interface MentorTopStudent {
  id: number;
  name: string;
  minutesLast7Days: number;
  currentXp: number;
  level: number;
}

export interface MentorOverviewResponse {
  totalStudents: number;
  totalStudyHours: number;
  completedTasks: number;
  totalTasks: number;
  averageXp: number;
  inactiveStudents: number;
  topStudents: MentorTopStudent[];
}

export interface MentorStudentSummary {
  id: number;
  name: string;
  level: number;
  currentXp: number;
  streakDays: number;
  frozenCount: number;
  tasksTotal: number;
  tasksCompleted: number;
  completionRate: number;
  minutesLast7Days: number;
  lastActivityAt?: string | null;
  activityStatus: MentorActivityStatus;
}

export interface MentorDailyStudy {
  date: string;
  dayOfWeek: string;
  minutes: number;
}

export interface MentorTask {
  id: number;
  title: string;
  category: TaskCategory;
  season: Season;
  status: TaskStatus;
  plannedMinutes: number;
  completedMinutes: number;
  startDate: string;
  endDate: string;
}

export interface MentorSession {
  id: number;
  date: string;
  durationMinutes: number;
  completionStatus: CompletionStatus;
}

export interface MentorStudentDetail {
  id: number;
  name: string;
  level: number;
  currentXp: number;
  streakDays: number;
  frozenCount: number;
  tasksTotal: number;
  tasksCompleted: number;
  completionRate: number;
  minutesLast7Days: number;
  lastActivityAt?: string | null;
  activityStatus: MentorActivityStatus;
  dailyStudyMinutes: MentorDailyStudy[];
  tasks: MentorTask[];
  recentSessions: MentorSession[];
}

export interface CreateMentorAnnouncementData {
  title: string;
  message: string;
  studentId?: number | null;
}

export interface CreateAdminUserData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  mentorId?: number | null;
}

export interface CreateAnnouncementData {
  title: string;
  message: string;
  audience: AnnouncementAudience;
}

export interface StudyStatsResponse {
  totalStudyMinutes: number;
  totalTasksCompleted: number;
  streakDays: number;
  currentXp: number;
  level: number;
  frozenCount?: number;
}

export interface LeaderboardUserResponse {
  id: number;
  name: string;
  level: number;
  currentXp: number;
  streakDays: number;
  frozenCount?: number;
}

import authService, {
  getAuthHeaders,
  handleUnauthorized,
  clearAuthSession,
  saveAuthSession,
  getStoredUser,
  setStoredUser,
  getToken,
  isAuthenticated,
  onUnauthorized,
} from './authService';

export { authService, getAuthHeaders, handleUnauthorized, clearAuthSession, saveAuthSession, getStoredUser, setStoredUser, getToken, isAuthenticated, onUnauthorized };

export interface AuthResponse {
  token: string;
  tokenType: string;
  user: UserProfileResponse;
}

export interface UserRegisterPayload {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface UserLoginPayload {
  email: string;
  password?: string;
}

type ForbiddenListener = (message: string) => void;
const forbiddenListeners: Set<ForbiddenListener> = new Set();

export function onForbidden(listener: ForbiddenListener): () => void {
  forbiddenListeners.add(listener);
  return () => {
    forbiddenListeners.delete(listener);
  };
}

export function notifyForbidden(message = 'Você não tem permissão para esta ação.'): void {
  forbiddenListeners.forEach((listener) => {
    try {
      listener(message);
    } catch {
      // Ignora erro no listener
    }
  });
}

/**
 * Função utilitária para requisições HTTP padronizadas com envio automático de Token JWT e tratamento de 401/403
 */
async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const authHeaders = getAuthHeaders();

  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...authHeaders,
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);

    // Se o backend retornar 401 Unauthorized, limpa o token e notifica (encerra sessão)
    if (response.status === 401) {
      handleUnauthorized();
      const errorMessage = 'Sessão expirada ou não autorizada. Por favor, faça login novamente.';
      const error = new Error(errorMessage) as Error & { status?: number };
      error.status = 401;
      throw error;
    }

    // Se o backend retornar 403 Forbidden, NÃO encerra a sessão (apenas notifica acesso negado ou conta desativada)
    if (response.status === 403) {
      const data = await response.json().catch(() => null);
      const isAccountDisabled = data?.error === 'ACCOUNT_DISABLED';
      const errorMessage = data?.message || (isAccountDisabled ? 'Conta desativada. Procure o administrador.' : 'Você não tem permissão para esta ação.');
      if (!isAccountDisabled) {
        notifyForbidden(errorMessage);
      }
      const error = new Error(errorMessage) as Error & { status?: number; data?: unknown };
      error.status = 403;
      error.data = data;
      throw error;
    }

    // Se a resposta for 204 No Content (ex: DELETE)
    if (response.status === 204) {
      return { success: true } as unknown as T;
    }

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const errorMessage = data?.message || data?.error || `Erro HTTP ${response.status}: ${response.statusText}`;
      const error = new Error(errorMessage) as Error & { status?: number; data?: unknown };
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data as T;
  } catch (error) {
    console.error(`[API Error] ${options.method || 'GET'} ${url}:`, error);
    throw error;
  }
}

/**
 * Interceptor/Função utilitária para requisições autenticadas com cabeçalho Authorization: Bearer <TOKEN>
 */
export const fetchWithAuth = fetchApi;

// ─────────────────────────────────────────────────────────────────────────────
// 1. TAREFAS (/tasks)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Busca tarefas por estação do ano (SUMMER, AUTUMN, WINTER, SPRING).
 */
export async function getTasksBySeason(season: Season | string, userId: number = DEFAULT_USER_ID): Promise<TaskResponse[]> {
  if (!season) {
    throw new Error('O parâmetro "season" é obrigatório.');
  }
  const formattedSeason = season.toUpperCase();
  const endpoint = `/tasks/user/${userId}?season=${encodeURIComponent(formattedSeason)}`;
  return await fetchApi<TaskResponse[]>(endpoint, { method: 'GET' });
}

/**
 * Busca todas as tarefas de um usuário.
 */
export async function getTasks(userId: number = DEFAULT_USER_ID, status?: TaskStatus | string): Promise<TaskResponse[]> {
  let endpoint = `/tasks/user/${userId}`;
  if (status) {
    endpoint += `?status=${encodeURIComponent(status.toUpperCase())}`;
  }
  return await fetchApi<TaskResponse[]>(endpoint, { method: 'GET' });
}

/**
 * Busca uma tarefa específica pelo ID.
 */
export async function getTaskById(taskId: number): Promise<TaskResponse> {
  if (!taskId) throw new Error('O ID da tarefa é obrigatório.');
  return await fetchApi<TaskResponse>(`/tasks/${taskId}`, { method: 'GET' });
}

/**
 * Retorna a data local no formato YYYY-MM-DD sem distorção de fuso horário UTC (evita avanço para o dia seguinte às 23:59).
 */
export function getLocalDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Cria uma nova tarefa ou macro-tarefa.
 */
export async function createTask(taskData: TaskCreatePayload): Promise<TaskResponse> {
  if (!taskData || !taskData.title) {
    throw new Error('O título da tarefa é obrigatório.');
  }

  const categoryMap: Record<string, TaskCategory> = {
    'JAVA BACKEND': 'JAVA_BACKEND',
    'JAVA_BACKEND': 'JAVA_BACKEND',
    'FRONTEND': 'FRONTEND',
    'DATABASE': 'DATABASE',
    'BANCO DE DADOS': 'DATABASE',
    'BANCO_DE_DADOS': 'DATABASE',
    'SYSTEM DESIGN': 'DATABASE',
    'DEVOPS': 'DEVOPS',
    'ENGLISH': 'ENGLISH',
    'INGLES': 'ENGLISH',
    'INGLÊS': 'ENGLISH',
    'EXERCISE': 'EXERCISE',
    'EXERCICIO': 'EXERCISE',
    'EXERCÍCIO': 'EXERCISE',
    'EXERCÍCIO FÍSICO': 'EXERCISE',
    'EXERCICIO FISICO': 'EXERCISE',
    'LEETCODE': 'JAVA_BACKEND',
    'READING': 'READING',
    'LEITURA': 'READING',
    'OTHER': 'OTHER',
    'OUTROS': 'OTHER',
    'OUTRO': 'OTHER',
  };

  const seasonMap: Record<string, Season> = {
    'VERAO': 'SUMMER',
    'VERÃO': 'SUMMER',
    'SUMMER': 'SUMMER',
    'OUTONO': 'AUTUMN',
    'AUTUMN': 'AUTUMN',
    'INVERNO': 'WINTER',
    'WINTER': 'WINTER',
    'PRIMAVERA': 'SPRING',
    'SPRING': 'SPRING',
  };

  const rawCat = (taskData.category || 'JAVA_BACKEND').toString().toUpperCase().trim();
  const validCategory = categoryMap[rawCat] || (rawCat.replace(/\s+/g, '_') as TaskCategory) || 'JAVA_BACKEND';

  const rawSeason = (taskData.season || 'SUMMER').toString().toUpperCase().trim();
  const validSeason = seasonMap[rawSeason] || (rawSeason as Season) || 'SUMMER';

  const defaultDate = getLocalDateString();
  const startDate = taskData.startDate || defaultDate;
  const endDate = taskData.endDate || startDate;
  const dailyMinMinutes = Number(taskData.dailyMinMinutes || taskData.plannedDurationMinutes || taskData.plannedMinutes || 30);
  const plannedDurationMinutes = Number(taskData.plannedDurationMinutes || taskData.plannedMinutes || dailyMinMinutes);

  const payload = {
    userId: taskData.userId || DEFAULT_USER_ID,
    title: taskData.title.trim(),
    description: taskData.description || taskData.notes || '',
    category: validCategory,
    season: validSeason,
    plannedDurationMinutes: plannedDurationMinutes,
    dailyMinMinutes: dailyMinMinutes,
    startDate: startDate,
    endDate: endDate,
    xpReward: Number(taskData.xpReward !== undefined ? taskData.xpReward : 80),
  };

  return await fetchApi<TaskResponse>('/tasks', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/**
 * Atualiza os dados de uma tarefa existente.
 */
export async function updateTask(taskId: number, taskData: Partial<TaskCreatePayload>): Promise<TaskResponse> {
  if (!taskId) throw new Error('O ID da tarefa é obrigatório.');
  
  const payload = {
    title: taskData.title,
    description: taskData.description,
    category: taskData.category ? taskData.category.toUpperCase().replace(/\s+/g, '_') : undefined,
    season: taskData.season ? taskData.season.toUpperCase() : undefined,
    plannedDurationMinutes: taskData.plannedDurationMinutes,
    dailyMinMinutes: taskData.dailyMinMinutes,
    startDate: taskData.startDate,
    endDate: taskData.endDate,
    xpReward: taskData.xpReward,
  };

  return await fetchApi<TaskResponse>(`/tasks/${taskId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

/**
 * Atualiza apenas o status de uma tarefa.
 */
export async function updateTaskStatus(taskId: number, status: TaskStatus | string): Promise<TaskResponse> {
  if (!taskId) throw new Error('O ID da tarefa é obrigatório.');
  const formattedStatus = status.toUpperCase().replace(/-/g, '_');
  
  return await fetchApi<TaskResponse>(`/tasks/${taskId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status: formattedStatus }),
  });
}

/**
 * Exclui uma tarefa pelo ID.
 */
export async function deleteTask(taskId: number): Promise<{ success: boolean; id: number }> {
  if (!taskId) {
    throw new Error('O ID da tarefa é obrigatório.');
  }
  await fetchApi(`/tasks/${taskId}`, { method: 'DELETE' });
  return { success: true, id: taskId };
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. REGISTRO DE TEMPO & XP (/timelogs ou /tasks/{id}/log)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Registra o tempo real executado de uma tarefa, envia notas e atualiza o XP do usuário.
 */
export async function logTime(
  taskId: number,
  { actualMinutes, completionStatus = 'COMPLETED', notes = '' }: TimeLogRequest,
  userId: number = DEFAULT_USER_ID
): Promise<{ timeLog: TimeLogResponse; user: UserProfileResponse | null }> {
  if (!taskId) {
    throw new Error('O ID da tarefa é obrigatório.');
  }
  
  const minutes = Number(actualMinutes || 0);
  if (minutes <= 0) {
    throw new Error('A duração registrada deve ser maior que 0 minutos.');
  }

  let normalizedStatus: CompletionStatus = 'COMPLETED';
  const statusStr = String(completionStatus).toUpperCase();
  if (statusStr.includes('PARTIAL')) {
    normalizedStatus = 'PARTIAL';
  } else if (statusStr.includes('INTERRUPT')) {
    normalizedStatus = 'INTERRUPTED';
  } else if (statusStr.includes('COMPLETE')) {
    normalizedStatus = 'COMPLETED';
  }

  const payload = {
    taskId: Number(taskId),
    loggedDurationMinutes: minutes,
    completionStatus: normalizedStatus,
    notes: notes || '',
  };

  const timeLogResponse = await fetchApi<TimeLogResponse>('/timelogs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  let updatedUserProfile: UserProfileResponse | null = null;
  try {
    updatedUserProfile = await getUserProfile(userId);
  } catch (err) {
    console.warn('[API logTime] Perfil não pôde ser atualizado após o registro de tempo:', err);
  }

  return {
    timeLog: timeLogResponse,
    user: updatedUserProfile,
  };
}

/**
 * Busca o histórico de registros de tempo de uma tarefa.
 */
export async function getTimeLogsByTask(taskId: number): Promise<TimeLogResponse[]> {
  if (!taskId) throw new Error('O ID da tarefa é obrigatório.');
  return await fetchApi<TimeLogResponse[]>(`/timelogs/task/${taskId}`, { method: 'GET' });
}

/**
 * Busca todos os registros de tempo de um usuário.
 */
export async function getTimeLogsByUser(userId: number = DEFAULT_USER_ID): Promise<TimeLogResponse[]> {
  if (!userId) throw new Error('O ID do usuário é obrigatório.');
  return await fetchApi<TimeLogResponse[]>(`/timelogs/user/${userId}`, { method: 'GET' });
}

/**
 * Exclui um registro de tempo por ID.
 */
export async function deleteTimeLog(id: number): Promise<{ success: boolean; id: number }> {
  if (!id) throw new Error('O ID do registro de tempo é obrigatório.');
  await fetchApi(`/timelogs/${id}`, { method: 'DELETE' });
  return { success: true, id };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. STATUS DO USUÁRIO & GAMIFICAÇÃO (/users/{id})
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Realiza autenticação via POST /api/v1/auth/login, obtém o token JWT e salva a sessão.
 */
export async function loginUser(credentials: UserLoginPayload): Promise<AuthResponse> {
  if (!credentials || !credentials.email || !credentials.password) {
    throw new Error('E-mail e senha são obrigatórios.');
  }

  const payload = {
    email: credentials.email.trim().toLowerCase(),
    password: credentials.password,
  };

  try {
    const authData = await fetchApi<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (authData?.token && authData?.user) {
      saveAuthSession(authData.token, authData.user);
    }
    return authData;
  } catch (err: any) {
    // Fallback: se o backend retornar erro ou em modo offline, propaga o erro formatado
    console.warn('[API loginUser] Erro ao autenticar:', err);
    throw err;
  }
}

/**
 * Registra um novo usuário no backend Spring Boot (POST /api/v1/auth/register ou /users)
 * e salva o token JWT retornado na sessão do navegador.
 */
export async function registerUser(userData: UserRegisterPayload): Promise<AuthResponse> {
  if (!userData || !userData.name || !userData.email || !userData.password) {
    throw new Error('Todos os campos (nome, e-mail e senha) são obrigatórios.');
  }

  const payload = {
    name: userData.name.trim(),
    email: userData.email.trim().toLowerCase(),
    password: userData.password,
    role: userData.role ?? 'STUDENT',
  };

  try {
    // 1. Tenta endpoint de autenticação /auth/register
    const authData = await fetchApi<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (authData?.token && authData?.user) {
      saveAuthSession(authData.token, authData.user);
    }
    return authData;
  } catch (err: any) {
    // 2. Fallback caso a rota padrão seja /users
    const user = await fetchApi<UserProfileResponse>('/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    const fallbackAuth: AuthResponse = {
      token: 'jwt-session-' + user.id + '-' + Date.now(),
      tokenType: 'Bearer',
      user,
    };
    saveAuthSession(fallbackAuth.token, user);
    return fallbackAuth;
  }
}

/**
 * Obtém os dados do usuário autenticado a partir do token JWT (/api/v1/auth/me).
 */
export async function getMe(): Promise<UserProfileResponse> {
  return await fetchApi<UserProfileResponse>('/auth/me', { method: 'GET' });
}

/**
 * Encerra a sessão atual do usuário, apagando o token JWT e dados do localStorage.
 */
export function logout(): void {
  clearAuthSession();
}

/**
 * Busca as informações de perfil do usuário (XP atual, nível, streak de dias, nome, e-mail)
 * para atualizar o Header e a barra de progresso.
 */
export async function getUserProfile(userId: number = DEFAULT_USER_ID): Promise<UserProfileResponse> {
  return await fetchApi<UserProfileResponse>(`/users/${userId}`, { method: 'GET' });
}

/**
 * Atualiza os dados de perfil do usuário (PUT /api/v1/users/{id}).
 */
export async function updateUserProfile(
  userId: number = DEFAULT_USER_ID,
  payload: { name: string }
): Promise<UserProfileResponse> {
  if (!userId) throw new Error('O ID do usuário é obrigatório.');
  return await fetchApi<UserProfileResponse>(`/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

/**
 * Busca estatísticas completas de estudo e gamificação do usuário.
 */
export async function getUserStats(userId: number = DEFAULT_USER_ID): Promise<StudyStatsResponse> {
  return await fetchApi<StudyStatsResponse>(`/users/${userId}/stats`, { method: 'GET' });
}

/**
 * Busca a tabela de classificação (Leaderboard) com os usuários de maior XP.
 */
export async function getLeaderboard(): Promise<LeaderboardUserResponse[]> {
  return await fetchApi<LeaderboardUserResponse[]>('/gamification/leaderboard', { method: 'GET' });
}

/**
 * Verifica o status de conectividade com a API Spring Boot.
 */
export async function checkApiHealth(): Promise<boolean> {
  try {
    await fetchApi('/gamification/leaderboard', { method: 'GET' });
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Busca todas as estações sazonais do usuário (/seasons/user/{userId}).
 * Inicializa automaticamente as 4 estações padrão caso ainda não existam.
 */
export async function getSeasonsByUser(userId: number = DEFAULT_USER_ID): Promise<SeasonEntityResponse[]> {
  return await fetchApi<SeasonEntityResponse[]>(`/seasons/user/${userId}`, { method: 'GET' });
}

/**
 * Atualiza o título e/ou descrição de uma estação (/seasons/{id}).
 */
export async function updateSeason(
  seasonId: number,
  payload: SeasonUpdatePayload
): Promise<SeasonEntityResponse> {
  if (!seasonId) throw new Error('O ID da estação é obrigatório.');
  return await fetchApi<SeasonEntityResponse>(`/seasons/${seasonId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. RECUPERAÇÃO DE SENHA (/auth/forgot-password, /auth/verify-reset-code, /auth/reset-password)
// ─────────────────────────────────────────────────────────────────────────────

export interface ForgotPasswordResponse {
  message: string;
  demoCode?: string;
}

export interface VerifyResetCodePayload {
  email: string;
  code: string;
}

export interface VerifyResetCodeResponse {
  message: string;
  valid: boolean;
}

export interface ResetPasswordPayload {
  email: string;
  code: string;
  newPassword: string;
}

export interface ResetPasswordResponse {
  message: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordResponse {
  message: string;
}

export type NotificationType =
  | 'WELCOME'
  | 'LEVEL_UP'
  | 'FROZEN_EARNED'
  | 'PASSWORD_CHANGED'
  | 'TASK_DUE_SOON'
  | 'TASK_OVERDUE'
  | 'ANNOUNCEMENT';

export interface NotificationResponse {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  readAt: string | null;
  read: boolean;
  referenceKey?: string | null;
}

export interface UnreadCountResponse {
  unreadCount: number;
}

/**
 * Solicita envio de código de verificação para recuperação de senha (POST /auth/forgot-password).
 */
export async function forgotPassword(email: string): Promise<ForgotPasswordResponse> {
  if (!email || !email.trim()) {
    throw new Error('O e-mail é obrigatório.');
  }
  return await fetchApi<ForgotPasswordResponse>('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim().toLowerCase() }),
  });
}

/**
 * Valida se o código de 6 dígitos informado está correto e dentro da validade (POST /auth/verify-reset-code).
 */
export async function verifyResetCode(payload: VerifyResetCodePayload): Promise<VerifyResetCodeResponse> {
  if (!payload || !payload.email || !payload.code) {
    throw new Error('E-mail e código são obrigatórios.');
  }
  return await fetchApi<VerifyResetCodeResponse>('/auth/verify-reset-code', {
    method: 'POST',
    body: JSON.stringify({
      email: payload.email.trim().toLowerCase(),
      code: payload.code.trim(),
    }),
  });
}

/**
 * Redefine a senha do usuário utilizando o código de verificação (POST /auth/reset-password).
 */
export async function resetPassword(payload: ResetPasswordPayload): Promise<ResetPasswordResponse> {
  if (!payload || !payload.email || !payload.code || !payload.newPassword) {
    throw new Error('E-mail, código e nova senha são obrigatórios.');
  }
  return await fetchApi<ResetPasswordResponse>('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({
      email: payload.email.trim().toLowerCase(),
      code: payload.code.trim(),
      newPassword: payload.newPassword,
    }),
  });
}

/**
 * Atualiza o nome do usuário autenticado (PATCH /users/me).
 */
export async function updateCurrentUserName(name: string): Promise<UserProfileResponse> {
  const cleanName = (name || '').trim();
  if (!cleanName) {
    throw new Error('O nome é obrigatório.');
  }
  return await fetchApi<UserProfileResponse>('/users/me', {
    method: 'PATCH',
    body: JSON.stringify({ name: cleanName }),
  });
}

/**
 * Altera a senha do usuário autenticado (POST /auth/change-password).
 */
export async function changePassword(payload: ChangePasswordPayload): Promise<ChangePasswordResponse> {
  if (!payload || !payload.currentPassword || !payload.newPassword) {
    throw new Error('A senha atual e a nova senha são obrigatórias.');
  }
  return await fetchApi<ChangePasswordResponse>('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/**
 * Busca notificações do usuário autenticado (GET /notifications).
 */
export async function getNotifications(unreadOnly = false, limit = 50): Promise<NotificationResponse[]> {
  const params = new URLSearchParams();
  if (unreadOnly) params.append('unreadOnly', 'true');
  if (limit) params.append('limit', String(limit));
  const query = params.toString() ? `?${params.toString()}` : '';
  return await fetchApi<NotificationResponse[]>(`/notifications${query}`);
}

/**
 * Obtém contagem de notificações não lidas (GET /notifications/unread-count).
 */
export async function getUnreadNotificationsCount(): Promise<UnreadCountResponse> {
  return await fetchApi<UnreadCountResponse>('/notifications/unread-count');
}

/**
 * Marca uma notificação como lida (PATCH /notifications/{id}/read).
 */
export async function markNotificationAsRead(id: number): Promise<NotificationResponse> {
  return await fetchApi<NotificationResponse>(`/notifications/${id}/read`, {
    method: 'PATCH',
  });
}

/**
 * Marca todas as notificações como lidas (PATCH /notifications/read-all).
 */
export async function markAllNotificationsAsRead(): Promise<UnreadCountResponse> {
  return await fetchApi<UnreadCountResponse>('/notifications/read-all', {
    method: 'PATCH',
  });
}

/**
 * Exclui uma notificação (DELETE /notifications/{id}).
 */
export async function deleteNotification(id: number): Promise<void> {
  await fetchApi<void>(`/notifications/${id}`, {
    method: 'DELETE',
  });
}

// ── Admin API Functions ───────────────────────────────────────────────────

export async function getAdminOverview(): Promise<AdminOverviewResponse> {
  return await fetchApi<AdminOverviewResponse>('/admin/overview', { method: 'GET' });
}

export async function getAdminUsers(params?: {
  search?: string;
  role?: UserRole;
  status?: 'active' | 'inactive';
  noMentor?: boolean;
}): Promise<AdminUserResponse[]> {
  const query = new URLSearchParams();
  if (params?.search) query.append('search', params.search);
  if (params?.role) query.append('role', params.role);
  if (params?.status) query.append('status', params.status);
  if (params?.noMentor !== undefined && params?.noMentor !== null) query.append('noMentor', String(params.noMentor));
  const qs = query.toString();
  return await fetchApi<AdminUserResponse[]>(`/admin/users${qs ? `?${qs}` : ''}`, { method: 'GET' });
}

export async function getAdminMentors(): Promise<AdminMentorSummaryResponse[]> {
  return await fetchApi<AdminMentorSummaryResponse[]>('/admin/mentors', { method: 'GET' });
}

export async function createAdminUser(data: CreateAdminUserData): Promise<AdminUserResponse> {
  return await fetchApi<AdminUserResponse>('/admin/users', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateAdminUserRole(id: number, role: UserRole): Promise<AdminUserResponse> {
  return await fetchApi<AdminUserResponse>(`/admin/users/${id}/role`, {
    method: 'PATCH',
    body: JSON.stringify({ role }),
  });
}

export async function updateAdminUserStatus(id: number, active: boolean): Promise<AdminUserResponse> {
  return await fetchApi<AdminUserResponse>(`/admin/users/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ active }),
  });
}

export async function updateAdminUserMentor(id: number, mentorId: number | null): Promise<AdminUserResponse> {
  return await fetchApi<AdminUserResponse>(`/admin/users/${id}/mentor`, {
    method: 'PATCH',
    body: JSON.stringify({ mentorId }),
  });
}

export async function createAdminAnnouncement(data: CreateAnnouncementData): Promise<AnnouncementResponse> {
  return await fetchApi<AnnouncementResponse>('/admin/announcements', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getAdminAnnouncements(): Promise<AnnouncementResponse[]> {
  return await fetchApi<AnnouncementResponse[]>('/admin/announcements', { method: 'GET' });
}

// ── Mentor API Functions ──────────────────────────────────────────────────

export async function getMentorOverview(): Promise<MentorOverviewResponse> {
  return await fetchApi<MentorOverviewResponse>('/mentor/overview', { method: 'GET' });
}

export async function getMentorStudents(search?: string): Promise<MentorStudentSummary[]> {
  const query = search ? `?search=${encodeURIComponent(search)}` : '';
  return await fetchApi<MentorStudentSummary[]>(`/mentor/students${query}`, { method: 'GET' });
}

export async function getMentorStudentDetail(id: number): Promise<MentorStudentDetail> {
  return await fetchApi<MentorStudentDetail>(`/mentor/students/${id}`, { method: 'GET' });
}

export async function createMentorAnnouncement(data: CreateMentorAnnouncementData): Promise<AnnouncementResponse> {
  return await fetchApi<AnnouncementResponse>('/mentor/announcements', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getMentorAnnouncements(): Promise<AnnouncementResponse[]> {
  return await fetchApi<AnnouncementResponse[]>('/mentor/announcements', { method: 'GET' });
}

const api = {
  getTasksBySeason,
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  logTime,
  getTimeLogsByTask,
  getTimeLogsByUser,
  deleteTimeLog,
  loginUser,
  registerUser,
  getMe,
  logout,
  getUserProfile,
  updateUserProfile,
  getUserStats,
  getLeaderboard,
  checkApiHealth,
  getSeasonsByUser,
  updateSeason,
  forgotPassword,
  verifyResetCode,
  resetPassword,
  updateCurrentUserName,
  changePassword,
  getNotifications,
  getUnreadNotificationsCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  getAdminOverview,
  getAdminUsers,
  getAdminMentors,
  createAdminUser,
  updateAdminUserRole,
  updateAdminUserStatus,
  updateAdminUserMentor,
  createAdminAnnouncement,
  getAdminAnnouncements,
  getMentorOverview,
  getMentorStudents,
  getMentorStudentDetail,
  createMentorAnnouncement,
  getMentorAnnouncements,
  onForbidden,
  notifyForbidden,
};

export default api;

