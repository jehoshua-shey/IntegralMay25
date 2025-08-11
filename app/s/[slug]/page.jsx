import HeaderRest from '@/components/HeaderRest'
import Cards from '@/components/Utilities/Cards/Cards'
import BigCarousel from '@/components/Utilities/Carousels/BigCarousel'
import Hquery from '@/components/Utilities/Search/Filter/Hquery'
import HeaderQuery from '@/components/Utilities/Search/HeaderQuery'
import React from 'react'

const page = () => {
    return (
        <React.Fragment>
            <HeaderRest />
            <main>
                <section className="search-top-section container">
                    <section className="search-header">
                        {/* <h2>Search results for...</h2> */}
                    </section>
                    <section className="search-cards-section">
                        <h3>Trending properties</h3>
                        <Cards />
                    </section>
                    {/* <section className="search-carousel">
                        <BigCarousel />
                    </section>
                    <section className="search-filter"></section> */}
                </section>
            </main>
        </React.Fragment>
    )
}

export default page