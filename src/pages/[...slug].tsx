import {GetStaticProps} from "next";

export const getStaticPaths = (async () => {
    return {
        paths: [],
        fallback: 'blocking',
    }
})
export const getStaticProps: GetStaticProps = (async (context) => {
    if (Array.isArray(context?.params?.slug) && context?.params?.slug?.join('').includes('error')) {
        throw new Error('error')
    }
    return {
        notFound: true,
    }
})

export default function Page() {
    return <p>hello world!</p>
}