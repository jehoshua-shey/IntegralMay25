import Globe from '@/lib/svg/Globe'
import React from 'react'

const Header = () => {
    return (
        <React.Fragment>
            <header>
                {/* Remember to separate the text colors fo the header for different pages and when you scroll on the home */}
                <section className="header white-header-text">
                    <section className="header-left">
                        <div className="logo">
                            p
                            <span></span>
                            ob
                            <div className="logo-n"></div>
                            <span></span>
                        </div>
                    </section>
                    <section className="header-mid">
                        <nav className="header-nav">
                            <a href="" className='header-nav-active'>Home</a>
                            <a href="">About Us</a>
                            <a href="">Property List</a>
                            <a href="">Contact Us</a>
                        </nav>
                    </section>
                    <section className="header-right">
                        <div className="user-pref">
                            <div className="lang">
                                <Globe />
                                <label>Eng</label>
                            </div>
                            <a href="" className="signin">Signup</a>
                        </div>
                    </section>
                </section>
            </header>
        </React.Fragment>
    )
}

export default Header