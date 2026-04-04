export interface User {
  id:            string;
  name:          string;
  phone:         string;
  avatarUrl:     string;
  learningSince: string;
}

export type RowVariant = 'value' | 'action' | 'badge' | 'logout';

export interface MenuRowConfig {
  id:      string;
  icon:    string;
  label:   string;
  variant: RowVariant;
  value?:  string;
}
