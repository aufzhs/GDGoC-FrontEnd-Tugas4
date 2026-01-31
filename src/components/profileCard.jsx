import React from 'react'
import '../assets/css/todolist.css'
import avatar from '../assets/images/profile.webp'

const ProfileCard = () => {
    return (
        <div className="card profile-section">
            <div className="profile-header">
            <img src={avatar} alt="Avatar" className="avatar" />
            <div>
                <h2 id="name-display">Aufa Syakir</h2>
                <p className="role">Tukang kacang</p>
            </div>
            </div>
            <p className="bio">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium tenetur vitae quo. Quod natus distinctio asperiores, molestiae est iure earum aliquid alias neque aut repellat quae cumque vitae recusandae delectus?
            </p>

            <button id="switch-mode" className="btn btn-secondary">
            🌙 Ganti mode
            </button>
        </div>
    )
}

export default ProfileCard
