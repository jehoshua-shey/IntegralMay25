import HeaderRest from '@/components/Layout/HeaderRest'
import Cards from '@/components/Utilities/Cards/Cards'
import BigCarousel from '@/components/Utilities/Carousels/BigCarousel'
import Hquery from '@/components/Utilities/Search/Filter/Hquery'
import HeaderQuery from '@/components/Utilities/Search/HeaderQuery'
import React from 'react'

const getUser = async ({ slug }) => {
    try {
        const users = await fetch(`${process.env.NEXTAUTH_URL}/api/auth/user`, {
            method: "POST",
            body: JSON.stringify(slug)
        })

        const response = await users.json()

        return { response, users }
    } catch (error) {
        console.log(error)
    }
}

const page = async ({ params }) => {
    const paramsData = await params
    const slug = paramsData.slug
    const user = await getUser({ slug })

    console.log('This is user:', user)

    return (
        user.users.status == 404 ?
            <React.Fragment>
                Error 404
            </React.Fragment> :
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