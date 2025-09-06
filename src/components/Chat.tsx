import { useEffect, useState, useRef } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import styles from "../styles/chat.module.css";
import { useSelector } from "react-redux";
import { RootState } from "../redux/Store";
import { FaMessage, FaXmark } from "react-icons/fa6";
import axios from "axios";

const Chat = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [messages, setMessages] = useState<
    { username: string; content: string }[]
  >([]);
  const [inputMessage, setInputMessage] = useState("");
  const [stompClient, setStompClient] = useState<Client | null>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const [isSelectOption, setIsSelectOption] = useState(0);

  // cờ để kiểm tra có load tin nhắn cũ không, nếu không thì sẽ nhận tin nhắn mới khi nhắn và scroll dưới cùng
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isOpenBox, setIsOpenBox] = useState(false);
  const [isFillInput, setIsFillInput] = useState(false);
  const [page, setPage] = useState(0);
  const scrollPositionRef = useRef<number>(0);

  useEffect(() => {
    if (!user) return;

    const socket = new SockJS("http://localhost:8080/ws");
    const stomp = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      onConnect: () => {
        stomp.subscribe("/topic/public", (message: any) => {
          const [username, content] = message.body.split(": ", 2);
          setMessages((prev) => [...prev, { username, content }]);
        });

        // Load messages from DB
        loadMessages();
      },
    });

    stomp.activate();
    setStompClient(stomp);

    return () => {
      stomp.deactivate();
    };
  }, [user]);

  const loadMessages = async () => {
    const res = await axios.get(
      `http://localhost:8080/spring/chat/messages?conversationId=1&page=0&limit=100`
    );
    const data = res.data;
    setMessages(data.reverse());
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const message = {
      conversationId: 1,
      senderId: user?.id,
      content: `${user?.username}: ${inputMessage}`,
    };

    stompClient?.publish({
      destination: "/app/sendMessage",
      body: JSON.stringify(message),
    });

    setInputMessage("");
  };

  const handleCheckFillInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputMessage(value);
    setIsFillInput(value.trim() !== "");
  };

  const handleScroll = () => {
    const container = messagesRef.current;
    if (container && container.scrollTop === 0) {
      scrollPositionRef.current = container.scrollHeight;
      loadMessages();
    }
  };

  const handleOpenChatBox = () => {
    setIsOpenBox((preState) => !preState);
  };

  const handleChooseOption = (index: number) => {
    setIsSelectOption(index);
  };

  useEffect(() => {
    if (messagesRef.current) {
      // Scroll xuống dưới cùng
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className={styles.chat}>
      <div
        className={`${styles.chatBox} ${isOpenBox ? styles.openBox : ""}`}
        onScroll={handleScroll}
        ref={messagesRef}
      >
        <div className={styles.decor1}></div>
        <div className={styles.decor2}></div>
        <div className={styles.option}>
          <div
            className={`${styles.chat_option} ${
              isSelectOption === 0 ? styles.choose_option : ""
            }`}
            onClick={() => handleChooseOption(0)}
          >
            {/* <FaMessage /> */}
            <span>Chat</span>
          </div>
          <div
            className={`${styles.chat_option} ${
              isSelectOption === 1 ? styles.choose_option : ""
            }`}
            onClick={() => handleChooseOption(1)}
          >
            {/* <FaMessage /> */}
            <span>Help</span>
          </div>
        </div>
        {isSelectOption == 0 ? (
          <>
            <div className={styles.chatContent}>
              {messages.map((msg, index) => {
                const isMine = msg.username === user?.username;
                return (
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {!isMine && (
                      <div className={styles.otherAccount}>
                        <div className={styles.avatar}>
                          {msg.username.charAt(0)}
                        </div>
                      </div>
                    )}
                    <div
                      key={index}
                      className={`${styles.message} ${
                        isMine ? styles.myMessage : styles.otherMessage
                      }`}
                    >
                      <span>{msg.content}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <input
              className={styles.chatInput}
              type="text"
              value={inputMessage}
              onChange={handleCheckFillInput}
              placeholder="Compose your message..."
            />
            <button
              className={`${styles.sendChatBtn} ${
                isFillInput ? styles.show : ""
              }`}
              onClick={sendMessage}
            >
              {/* <IoMdSend /> */}
            </button>
          </>
        ) : (
          <></>
        )}
      </div>
      <div className={styles.chatIcon} onClick={handleOpenChatBox}>
        {isOpenBox ? (
          <FaXmark style={{ color: "white" }} />
        ) : (
          <FaMessage style={{ color: "white" }} />
        )}
      </div>
    </div>
  );
};

export default Chat;
