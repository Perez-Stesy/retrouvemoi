// Domain: Messaging
// Messages per declaration

export type Message = {
  id: string;
  declarationId: string;
  senderId: string;
  content: string;
  createdAt: Date;
  sender?: { id: string; fullName: string };
};

export type SendMessageInput = {
  declarationId: string;
  content: string;
};
