export interface Project {
  title: string;
  /** 무엇을 만들었고 어떤 문제를 풀었는지 한두 문장 */
  description: string;
  /** 예: "2025" 또는 "2025.03 - 2025.08" */
  period: string;
  role?: string;
  tech: string[];
  /** 저장소, 데모, 회고 글 가운데 대표 링크 하나 */
  href?: string;
}

// 여기에 항목을 넣으면 홈과 /projects 에 함께 나타납니다. 위에 있는 것이 먼저 보입니다.
export const PROJECTS: Project[] = [];
