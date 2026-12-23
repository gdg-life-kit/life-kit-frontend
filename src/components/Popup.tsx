import { useEffect, useRef, type ReactNode } from 'react';

import { cn } from '@/lib/cn';

type Props = {
  visible: boolean;
  onClose: () => void;
  className?: string;
  children: ReactNode;
};

// 화면 가운데 흰 팝업 (요청 전송 후 / 거절 완료).
// 브라우저 기본 <dialog>를 써서 ESC 닫기, 포커스 가두기, 뒤 화면 막기를 그대로 얻습니다.
export function Popup({ visible, onClose, className, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (visible) ref.current?.showModal();
    else ref.current?.close();
  }, [visible]);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className={cn(
        'm-auto w-[calc(100%-40px)] max-w-[353px] rounded-[20px] bg-white backdrop:bg-black/40 open:flex open:flex-col open:animate-fade-in backdrop:animate-fade-in',
        className,
      )}
    >
      {children}
    </dialog>
  );
}
