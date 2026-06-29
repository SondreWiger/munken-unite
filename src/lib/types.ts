export interface MasterDoc {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface Signature {
  id: string;
  user_id: string;
  display_name: string;
  message: string;
  signed_at: string;
}

export interface Feeling {
  id: string;
  user_id: string;
  author_name: string;
  emoji: string;
  content: string;
  color: string;
  created_at: string;
}
