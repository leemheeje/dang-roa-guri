import {createContext, useContext, useState, type ReactNode} from 'react'
import BsModal from '@/components/common/BsModal'
import StringUtil from '@/utils/StringUtil'

interface PropsModal {
  title?: string
  body?: string
  onHide?: () => void
  onConfirm?: () => void
}
const ModalContext = createContext<(o: Record<string, any>) => void>(() => {})

export const ModalProvider = ({children}: {children?: ReactNode}) => {
  const [modalItems, setModaltems] = useState<Record<string, any>[]>([])
  const [localId] = useState(StringUtil.getUUID())

  function openModal(params: PropsModal) {
    setModaltems([
      ...modalItems,
      {
        id: localId,
        ...params
      }
    ])
  }
  function onClose(item: Record<string, any>) {
    setModaltems(modalItems.filter((_item) => _item.id !== item.id))
    item.onHide?.(item, onClose)
  }
  function onConfirm(item: Record<string, any>) {
    item.onConfirm?.(item, onClose)
  }

  return (
    <ModalContext.Provider value={openModal}>
      {children}
      {modalItems.map((item) => (
        <BsModal show={true} onHide={() => onClose(item.id)} id={item.id} key={item.id}>
          <BsModal.Header>{item.title}</BsModal.Header>
          <BsModal.Body>{item.body}</BsModal.Body>
          <BsModal.Footer>
            <button onClick={() => onClose(item)}>닫기</button>
            <button onClick={() => onConfirm(item)}>확인</button>
          </BsModal.Footer>
        </BsModal>
      ))}
    </ModalContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useModal = () => {
  const context = useContext(ModalContext)
  if (context === undefined) {
    throw new Error('useUser는 UserProvider 안에서만 사용 가능합니다.')
  }
  return context
}
