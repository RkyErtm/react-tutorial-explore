import { Alert as MuiAlert, Snackbar } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { hideAlert } from '../redux/slices/appSlice';

function Alert() {
    const { open, message, severity } = useSelector((store) => store.app.alert);
    const dispatch = useDispatch();

    const handleClose = () => {
        dispatch(hideAlert());
    }

    return (
        <Snackbar
            open={open}
            autoHideDuration={3000}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <MuiAlert severity={severity} variant="filled" onClose={handleClose}>
                {message}
            </MuiAlert>
        </Snackbar>
    )
}

export default Alert
