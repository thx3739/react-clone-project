type EmptyMessage = {
  message: string;
};

function EmptyMessage({ message }: EmptyMessageProps) {
  return (
    <div>
      <img src="/public/assets/icons/alert32.svg" alt="알림 아이콘" />
      <p>{message}</p>
    </div>
  );
}

export default EmptyMessage;
