import React ,{ useState }from 'react'
import { Container } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import {faMagnifyingGlass, faBars} from '@fortawesome/free-solid-svg-icons'
import { useNavigate} from 'react-router';

const Navbar = ({authenticate,setAuthenticate}) => {
    const [width, setWidth] = useState(0);
    const menuList = ["WOMAN", "MAN", "THE NEW", "KIDS", "TRAVEL"]
    const navigate = useNavigate();
    const goToLogin =()=>{
        navigate("/login")
    }
    const search=(event)=>{
        if(event.key === "Enter"){
            let keyword = event.target.value
            console.log(keyword, event.key)
            navigate(`/?q=${keyword}`)
        }
    }
    const goToHome=()=>{navigate('/')}
    
  return (
    <Container>
        <div className='login-button'>
        {authenticate ? (
            <div onClick={() => setAuthenticate(false)}>
                <FontAwesomeIcon icon={faUser} />
                <span style={{ cursor: "pointer" }}>로그아웃</span>
            </div>
        ) : (
            <div onClick={() => navigate("/login")}>
                <FontAwesomeIcon icon={faUser} />
                <span style={{ cursor: "pointer" }}>로그인</span>
            </div>
        )}
        </div>
        
        <div className="burger-menu hide">
            <FontAwesomeIcon icon={faBars} onClick={() => setWidth(250)} />
        </div>

        <div className="side-menu" style={{ width: width }}>
            <button className="closebtn" onClick={() => setWidth(0)}>
             &times;
            </button>

            <div className="side-menu-list">
                {menuList.map((menu) => (
                    <button className='side-menu-button'>{menu}</button>
                ))}
            </div>
        </div>
        <div className="logo">
            <img width="130px" onClick={goToHome} src='https://images.icon-icons.com/2845/PNG/512/zara_logo_icon_181327.png' />
        </div>
        <div className='menu-area'>
            <ul className='menu-list'>
                {menuList.map((menu)=>(
                    <li>{menu}</li>
                ))}
            </ul>
            <div className='search-area'>
                <FontAwesomeIcon icon={faMagnifyingGlass} />
                <input className="search" type= "text" placeholder = "제품검색"
                onKeyDown={(event)=>search(event)}/>
            </div>
        </div>
    </Container>
  )
}

export default Navbar