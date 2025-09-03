function ProfilePic() {
  const imgUrl = './src/assets/master.png';

  const HandleClick = (e) => e.target.style.display = "none";

  return (
    <img onClick={(e) => HandleClick(e)} src={imgUrl}/>
  );
}

export default ProfilePic