import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Profile.css';

const Profile = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [profilePic, setProfilePic] = useState(null);
  const [noteFile, setNoteFile] = useState(null);
  const [yearOfStudy, setYearOfStudy] = useState('');
  const [department, setDepartment] = useState('');
  const [subject, setSubject] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  // Upload profile picture
  const handleProfilePicUpload = async (e) => {
    e.preventDefault();
    if (!user || !profilePic) return;

    const formData = new FormData();
    formData.append('profilePicture', profilePic);

    try {
      const res = await axios.post(
        // `/api/upload/profile-picture/${user._id}`,
        `http://localhost:5000/api/profile-picture/${user._id}`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      setUser(res.data.user);
      alert('Profile picture updated successfully!');
    } catch (err) {
      console.error(err);
      alert('Profile picture upload failed!');
    }
  };

  // Upload notes
  const handleNotesUpload = async (e) => {
    console.log("Sending to:", `/api/upload/notes/${user._id}`);

    e.preventDefault();
    if (!user || !noteFile || !yearOfStudy || !department || !subject) {
      alert('Please fill in all fields before uploading.');
      return;
    }

    const formData = new FormData();
    formData.append('notes', noteFile);
    formData.append('yearOfStudy', yearOfStudy);
    formData.append('department', department);
    formData.append('subject', subject);

    try {
      const res = await axios.post(
         `http://localhost:5000/api/notes/${user._id}`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      setUser(res.data.user);
      alert('Notes uploaded successfully!');
    } catch (err) {
      console.error(err);
      alert('Notes upload failed!');
    }
  };

  if (!user) return null;

  return (
    <div className="profile-page">
      {/* LEFT SIDE */}
      <div className="profile-left">
        <div className="profile-image-wrapper">
          <img
            src={user.profilePicture ? `/uploads/${user.profilePicture}` : '/images/profile-icon.png'}
            alt="Profile"
            className="profile-image"
          />
        </div>
        <h2>{user.fullName}</h2>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Department:</strong> {user.department}</p>
        <p><strong>Role:</strong> {user.isSenior ? 'Senior' : 'Junior'}</p>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("user");
            setUser(null);
            navigate("/login");
          }}
        >
          Logout
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="profile-right">
        
        {/* Profile Picture Upload */}
        <form onSubmit={handleProfilePicUpload} className="upload-form">
          <h3>Update Profile Picture</h3>
          <div className="form-group">
            <label htmlFor="profilePic">Choose Profile Picture</label>
            <input
              type="file"
              id="profilePic"
              accept="image/*"
              onChange={(e) => setProfilePic(e.target.files[0])}
            />
          </div>
          <button type="submit" className="upload-btn">Upload Picture</button>
        </form>

        {/* Notes Upload */}
        <form onSubmit={handleNotesUpload} className="upload-form">
          <h3>Upload Notes</h3>

          <div className="form-group">
            <label htmlFor="yearOfStudy">Year of Study</label>
            <select
              id="yearOfStudy"
              value={yearOfStudy}
              onChange={(e) => setYearOfStudy(e.target.value)}
            >
              <option value="">Select Year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">Select Department</option>
              <option value="CSE">Computer Science</option>
              <option value="IT">Information Technology</option>
              <option value="ECE">Electronics</option>
              <option value="MECH">Mechanical</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Enter Subject Name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="noteFile">Select Notes (PDF/DOC)</label>
            <input
              type="file" name="notes"
              id="noteFile"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setNoteFile(e.target.files[0])}
            />
          </div>

          <button type="submit" className="upload-btn">Upload Notes</button>
        </form>

        {/* Uploaded Notes List */}
        {user.notes && user.notes.length > 0 && (
          <div className="notes-list">
            <h4>Uploaded Notes</h4>
            <ul>
              {user.notes.map((note, index) => (
                <li key={index}>
                  <a
                    href={`http://localhost:5000${note.fileUrl}`}
                    download
                    target="_blank"
                    rel="noreferrer"
                  >
                    {note.originalName} ({note.yearOfStudy}, {note.department}, {note.subject})
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;
