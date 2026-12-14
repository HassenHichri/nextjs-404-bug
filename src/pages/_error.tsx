import {GetServerSidePropsContext} from "next";
import {serverSideTranslations} from "next-i18next/pages/serverSideTranslations";
import {useTranslation} from "next-i18next/pages";

function Error({statusCode}: { statusCode: number }) {
    const {t} = useTranslation('common');
    return (
        <p>
            {statusCode === 404 && t('404-error')}
            {statusCode === 500 && t('500-error')}
        </p>
    )
}

export async function getServerSideProps({res, resolvedUrl, locale, req}: GetServerSidePropsContext) {
    const country = resolvedUrl.split('/')[1];
    console.log(country);
    const language = resolvedUrl.split('/')[2];
    const headersStatusCode = req.headers['x-next-error-status'];
    const statusCode = headersStatusCode === '500' ? 500 : res ? res.statusCode : 404;
    console.log('res.statusCode --> ', res.statusCode);
    console.log('x-next-error-status --> ', req.headers['x-next-error-status'])
    // fetch header and footer based on country and language
    return {
        props: {
            statusCode, ...(await serverSideTranslations(language, ['common']))
        }
    }
}

export default Error