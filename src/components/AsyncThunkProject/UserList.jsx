import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getAllUsers } from '../../redux/userSlice';
import User from './User';

function UserList() {
    const dispatch = useDispatch(); //resorce fonksiyonlarına ulaşmayı sağlar.

    const { users } = useSelector(store => store.user); //initialState değişkenine erişimi sağlar useSelector.

    useEffect(() => {
        dispatch(getAllUsers());
    }, [])

    return (
        <div>
            {users && users.map((user) => (
                <User key={user.id} user={user} />
            ))}
        </div>
    )
}

export default UserList
