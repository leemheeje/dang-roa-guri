import BsButton from '@/components/common/BsButton'
import BsModal from '@/components/common/BsModal'
import LayoutHeader, {TYPE_KEYNAME} from '@/components/LayoutHeader'
import {useState} from 'react'
import {useModal} from '@/contexts/ModalContext'

export default function Authentication() {
  const imgThmb = new URL('@/assets/images/img_thb001.png', import.meta.url).href
  const [popOpen, setPopOpen] = useState(false)
  const openModal = useModal()
  function onClose(e?: React.MouseEvent<HTMLButtonElement>) {
    console.log(e)
    setPopOpen(false)
  }

  function testmodal() {
    openModal({
      title: '2',
      body: '컨텐츠영역',
      onHide: () => {
        alert(2)
      },
      onConfirm: (item: any, onClose: any) => {
        alert(1)
        onClose(item)
      }
    })
  }

  return (
    <>
      <button onClick={() => testmodal()}>onModalonModalonModal</button>
      <button onClick={() => setPopOpen(true)}>
        탈퇴하기
        {JSON.stringify(popOpen)}
      </button>
      ;
      <BsModal show={popOpen} onHide={onClose}>
        <BsModal.Header>안녕하세요-타이틀</BsModal.Header>
        <BsModal.Body>
          안녕하세요
          <br />
          안녕하세요
          <br />
          안녕하세요
          <br />
          안녕하세요
          <br />
          안녕하세요
          <br />
          안녕하세요
          <br />
          안녕하세요
          <br />
          안녕하세요
          <br />
          안녕하세요
          <br />
          안녕하세요
          <br />
        </BsModal.Body>
        <BsModal.Footer>
          <button onClick={onClose}>닫기</button>
        </BsModal.Footer>
      </BsModal>
      <LayoutHeader type={TYPE_KEYNAME.TYPE1} />
      <img src={imgThmb} alt="" />
      <img src="./images/image001.png" alt="" />
      <BsButton to="/main">확인</BsButton>
    </>
  )
}
