import {GetStaticProps} from "next";
import {serverSideTranslations} from "next-i18next/pages/serverSideTranslations";
import {useTranslation} from "next-i18next/pages";

export const getStaticPaths = (async () => {
    return {
        paths: [],
        fallback: 'blocking',
    }
});

export const getStaticProps: GetStaticProps = (async (context) => {
    const country = context?.params?.slug?.[0] || 'de';
    const language = context?.params?.slug?.[1] || 'de';
    if (Array.isArray(context?.params?.slug) && context?.params?.slug?.join('').includes('500-error')) {
        throw new Error('error')
    }
    if (Array.isArray(context?.params?.slug) && context?.params?.slug?.join('').includes('404-error')) {
        return {notFound: true}
    }
    // fetch header and footer based on country and language
    return {
        props: {
            country,
            language,
            ...(await serverSideTranslations(language, ['common']))
        }
    }
})

export default function Page({country, language}: { country: string, language: string }) {
    const {t} = useTranslation('common');
    return (<div>
        <h1>{t('title')}</h1>
        <p>Country: {country}</p>
        <p>Language: {language}</p>
    </div>)
}