import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import styles from './ModalDelete.module.css'

interface Props {
    show: boolean;
    onHide: () => void;
    onConfirm: () => void;
}

export default function ModalDelete({show , onHide , onConfirm} : Props) {
    return (
        <Modal show={show} onHide={onHide} centered className={`${styles.myModale}`}>
            <Modal.Body style={{}}>
                <p className='fw-semibold text-uppercase text-center p-0'>Are you sure you want to delete the product?</p>
            </Modal.Body>

            <Modal.Footer className='border-top-0 d-flex justify-content-between align-items-center mx-auto p-0' style={{width: '587px'}}>
                <Button className={`${styles.myBtn} fw-medium fs-2`} onClick={onConfirm} style={{paddingLeft: '10px'}}>Yes</Button>
                <Button className={`${styles.myBtn} fw-mediun fs-2`} onClick={onHide} style={{paddingRight: '10px'}}>No</Button>
            </Modal.Footer>
        </Modal>
    )
}
