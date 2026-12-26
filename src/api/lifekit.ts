// 백엔드 「비상 대리 인계 API 명세서 v0.4」를 그대로 옮긴 호출 함수입니다. 경로는 /api/v1 뒤 부분입니다.
// ponytail: 백엔드 Swagger가 열리면 `npm run api`(Orval) 생성 코드로 바꿔도 됩니다.
import { api } from './client';

export type Category = 'PET' | 'HOME' | 'BILL' | 'OTHER';
export type Purpose = 'SIGNUP' | 'DELEGATE_AUTH' | 'DELEGATION_CONFIRM' | 'PASSWORD_RESET' | 'PHONE_CHANGE' | 'KAKAO_LINK';
export type Relationship = 'FAMILY' | 'FRIEND' | 'NEIGHBOR' | 'ACQUAINTANCE' | 'OTHER';
export type DelegationStatus = 'PENDING' | 'PENDING_VERIFICATION' | 'ACTIVE' | 'REJECTED' | 'REVOKED';
export type RequestStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'IN_PROGRESS' | 'COMPLETED' | 'EXPIRED' | 'REVOKED';

export type Member = { userId: string; name: string; phoneMasked: string; accountType: 'GENERAL' | 'DELEGATE_ONLY' };
export type Session = { accessToken: string; expiresAt: string; member: Member };
export type Home = {
  lifeInfoReady: boolean;
  delegateConnected: boolean;
  emergencyReady: boolean;
  activeHandoverIds: string[];
  unreadCount: number;
};
export type LifeEntry = { entryId: string; category: Category; label: string; value: string };
export type Delegation = {
  delegationId: string;
  ownerName: string;
  delegateName: string;
  direction: 'RECEIVED' | 'SENT';
  status: DelegationStatus;
  relationship?: Relationship;
  requestedAt: string;
  respondedAt?: string;
  allowedTaskTitles?: string[]; // DEL-05에만 있음
};
export type Task = {
  taskId: string;
  category: Category;
  title: string;
  assigneeName: string;
  assigneePhone: string;
  sharedEntryIds: string[];
  allowDelegate: boolean;
  shareEndDate: string | null;
};
export type TaskInput = Omit<Task, 'taskId'>;
/** TASK-01의 활성 대리인 연결. 연결 전이나 해제 후에는 null */
export type ActiveDelegation = { delegationId: string; delegateName: string; settingsVersion: number; unallowedTaskCount: number };
export type AllowedTasks = {
  ownerName: string;
  delegationId: string;
  settingsVersion: number;
  items: { taskId: string; title: string; assigneeName: string; shareEndDate: string }[];
};
export type WorkRecord = { type: 'NOTE' | 'COMPLETE'; note?: string; createdAt: string };
export type HandoverRequest = {
  requestId: string;
  title: string;
  assigneeName: string;
  status: RequestStatus;
  deliveryStatus: 'QUEUED' | 'SENT' | 'FAILED';
  expiresAt: string;
  records?: WorkRecord[];
};
export type Handover = {
  handoverId: string;
  ownerName: string;
  status: 'ACTIVE' | 'ENDED';
  startedAt: string;
  myRole?: 'OWNER' | 'DELEGATE'; // HAND-03에만 있음
  requests: HandoverRequest[];
};
export type AppNotification = {
  notificationId: string;
  type: 'DELEGATION_INVITED' | 'DELEGATION_ACCEPTED' | 'DELEGATION_REJECTED' | 'TASK_REJECTED' | 'EXPIRING_SOON' | 'DELIVERY_FAILED';
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  handoverId?: string;
  delegationId?: string;
  taskId?: string;
};
export type GuestRequest = { requestId: string; ownerName: string; title: string; status: RequestStatus; expiresAt: string };
export type GuestWork = {
  requestId: string;
  title: string;
  status: RequestStatus;
  expiresAt: string;
  sharedInfo: { label: string; value: string }[];
  records: WorkRecord[];
};
type Items<T> = { items: T[] };

const get = <T>(url: string) => api.get<T>(url).then((r) => r.data);
const post = <T = void>(url: string, body?: unknown) => api.post<T>(url, body).then((r) => r.data);
// AUTH-08/09는 같은 출처에서 임시 쿠키를 주고받습니다. 회원 JWT는 첨부하지 않습니다.
async function postWithCookie<T>(url: string, body?: unknown): Promise<T> {
  const res = await fetch('/api/v1' + url, {
    method: 'POST',
    mode: 'same-origin',
    credentials: 'same-origin',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
    headers: { 'X-Kakao-Flow': '1', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: JSON.stringify(body),
  });
  if (!res.headers.get('content-type')?.includes('application/json')) {
    throw new Error('카카오 인증 서버에 연결되지 않았어요.');
  }
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || '카카오 인증을 다시 시작해 주세요.');
  return data;
}
const put = <T = void>(url: string, body?: unknown) => api.put<T>(url, body).then((r) => r.data);
const del = (url: string) => api.delete<void>(url).then(() => undefined);

// HAND-02 · HAND-05 · LINK-04: 같은 요청을 다시 보낼 때(통신 실패 후 재시도)는 같은 Idempotency-Key를 씁니다.
const pendingKeys = new Map<string, string>();
async function postOnce<T>(url: string, body?: unknown, headers?: Record<string, string>) {
  const signature = url + JSON.stringify(body ?? null);
  const key = pendingKeys.get(signature) ?? crypto.randomUUID();
  pendingKeys.set(signature, key);
  const { data } = await api.post<T>(url, body, { headers: { ...headers, 'Idempotency-Key': key } });
  pendingKeys.delete(signature);
  return data;
}

export const auth = {
  sendCode: (body: { phone: string; purpose: Purpose; delegationId?: string }) =>
    post<{ challengeId: string; expiresAt: string }>('/auth/challenges', body),
  verifyCode: (body: { challengeId: string; code: string }) =>
    post<{ proofToken: string; expiresAt: string }>('/auth/verifications', body),
  signup: (body: { name: string; proofToken: string; password: string; termsAccepted: true; privacyAccepted: true }) =>
    post<Member>('/auth/signup', body),
  login: (body: { phone: string; password: string }) => post<Session>('/auth/login', body),
  delegateSession: (body: { name: string; proofToken: string; termsAccepted: true; privacyAccepted: true }) =>
    post<Session>('/auth/delegate-sessions', body),
  logout: () => del('/auth/session'),
  me: () => get<Member>('/me'),
  home: () => get<Home>('/me/home'),
  kakaoStart: () => postWithCookie<{ authorizationUrl: string }>('/auth/kakao/start'),
  // 200이면 Session, 202(최초 가입)이면 signupToken
  kakaoExchange: (body: { code: string; state: string }) =>
    postWithCookie<Session | { signupToken: string; expiresAt: string }>('/auth/kakao/exchange', body),
  kakaoSignup: (body: { signupToken: string; name: string; proofToken: string; termsAccepted: true; privacyAccepted: true }) =>
    post<Session>('/auth/kakao/signup', body),
  // 기존 일반 회원에 카카오 연결. 이후 비밀번호·카카오 로그인 모두 됩니다.
  kakaoLink: (body: { signupToken: string; proofToken: string; password: string; consent: true }) =>
    post<Session>('/auth/kakao/link', body),
};

// 회원 관리 (비밀번호가 있는 일반 회원만). 성공하면 서버가 모든 세션을 끊으니 다시 로그인합니다.
export const account = {
  resetPassword: (body: { proofToken: string; newPassword: string }) => post('/auth/password-reset', body),
  changeName: (body: { currentPassword: string; name: string }) => put('/me', body),
  changePhone: (body: { currentPassword: string; proofToken: string }) => put('/me/phone', body),
  changePassword: (body: { currentPassword: string; newPassword: string }) => put('/me/password', body),
  withdraw: (currentPassword: string) => api.delete<void>('/me', { data: { currentPassword } }).then(() => undefined),
};

export const lifeEntries = {
  list: () => get<Items<LifeEntry>>('/me/life-entries'),
  add: (body: Omit<LifeEntry, 'entryId'>) => post<LifeEntry>('/me/life-entries', body),
  edit: ({ entryId, ...body }: LifeEntry) => put<LifeEntry>(`/me/life-entries/${entryId}`, body),
  remove: (entryId: string) => del(`/me/life-entries/${entryId}`),
};

export const delegations = {
  invite: (body: { name: string; phone: string; relationship?: Relationship }) => post<Delegation>('/delegations', body),
  list: () => get<Items<Delegation>>('/delegations'),
  get: (id: string) => get<Delegation>(`/delegations/${id}`),
  decide: (id: string, decision: 'ACCEPT' | 'REJECT') => post<Delegation>(`/delegations/${id}/decision`, { decision }),
  revoke: (id: string) => del(`/delegations/${id}`),
  verify: (id: string, proofToken: string) => post<Delegation>(`/delegations/${id}/verify`, { proofToken }),
};

export const tasks = {
  list: () => get<Items<Task> & { activeDelegation: ActiveDelegation | null }>('/me/tasks'),
  create: (body: TaskInput) => post<Task>('/me/tasks', body),
  update: ({ taskId, ...body }: Task) => put<Task>(`/me/tasks/${taskId}`, body),
  remove: (taskId: string) => del(`/me/tasks/${taskId}`),
  // 기존 업무의 대리 허용만 바꿉니다. 설정 버전은 연결 전체가 함께 씁니다.
  setPermission: (taskId: string, body: { delegationId: string; settingsVersion: number; allowDelegate: boolean }) =>
    put<{ taskId: string; delegationId: string; settingsVersion: number; allowDelegate: boolean }>(
      `/me/tasks/${taskId}/delegate-permission`,
      body,
    ),
};

export const handovers = {
  allowedTasks: (delegationId: string) => get<AllowedTasks>(`/delegations/${delegationId}/tasks`),
  start: (delegationId: string, body: { settingsVersion: number; taskIds: string[] }) =>
    postOnce<Pick<Handover, 'handoverId' | 'requests'> & { status: 'ACTIVE' }>(`/delegations/${delegationId}/handovers`, body),
  list: () => get<Items<Omit<Handover, 'requests'>>>('/handovers'),
  get: (id: string) => get<Handover>(`/handovers/${id}`),
  end: (id: string) => postOnce<{ handoverId: string; status: 'ENDED'; endedAt: string; clearedTaskIds: string[] }>(`/handovers/${id}/end`),
};

export type AccessLog = {
  handoverId: string;
  requestId: string;
  title: string;
  assigneeName: string;
  accessedAt: string; // 2026-12-25T17:29:19+09:00 (한국 시간)
  success: boolean;
};
export type AccessLogPage = { items: AccessLog[]; hasNext: boolean };

// [확장] 내 공유 정보 열람 기록. page는 0부터, size는 최대 50
export const accessLogs = (page: number, size = 20) =>
  get<AccessLogPage>(`/me/access-logs?page=${page}&size=${size}`);

export type NotificationSettings = {
  handoverEnabled: boolean;
  expiryEnabled: boolean;
};

const settingsPath = '/me/notifications/settings';

export const notifications = {
  settings: () => get<NotificationSettings>(settingsPath),
  saveSettings: (settings: NotificationSettings) => put<NotificationSettings>(settingsPath, settings),
  list: () => get<Items<AppNotification>>('/me/notifications'),
  markRead: (id: string) => put(`/me/notifications/${id}/read`),
};

// 문자 링크: 회원 JWT가 아니라 주소의 #token을 메모리에만 들고 씁니다 (명세 공통 규칙).
let guestToken = '';
export const setGuestToken = (token: string) => (guestToken = token);
export const hasGuestToken = () => !!guestToken;
const guestAuth = () => ({ Authorization: `Bearer ${guestToken}` });

export const guest = {
  request: () => api.get<GuestRequest>('/guest/request', { headers: guestAuth() }).then((r) => r.data),
  decide: (decision: 'ACCEPT' | 'REJECT') =>
    api
      .post<{ requestId: string; status: RequestStatus }>('/guest/request/decision', { decision }, { headers: guestAuth() })
      .then((r) => r.data),
  work: () => api.get<GuestWork>('/guest/request/work', { headers: guestAuth() }).then((r) => r.data),
  record: (body: { type: 'NOTE'; note: string } | { type: 'COMPLETE'; note?: string }) =>
    postOnce<GuestWork>('/guest/request/records', body, guestAuth()),
};
