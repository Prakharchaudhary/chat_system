export interface ChatSummary {
  chatId: string;
  memberIds: string[];
  createdAt: string;
}
// export  Messageresponse {
//   id: string;

//   readBy: string[];
// }

export interface MessageResponse {
  id: string;
  chatId: string;
  senderId: string;
  timestamp: string;
  readBy: string[];
  text: string;
}


// export interface Userody {
//   userId: string;
// }

export interface SendMessageBody {
  senderId: string;
  text: string;
}

export interface UserBody {
  userId: string;
}
export interface LastSeenBody extends UserBody {
  messageId: string;
}
