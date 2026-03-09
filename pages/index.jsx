import axios from "axios";
import MetaData from "@/components/meta/MetaData";
import HomePage from "@/components/pagescomponents/HomePage";
import { GET_SEO_SETTINGS } from "@/api/apiEndpoints";

/**
 * Fetches web settings including default language from API
 * @returns {Promise<Object|null>} Web settings data or null on error
 */
const fetchWebSettings = async () => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}web-settings`,
    );
    return response.data;
  } catch (err) {
    console.error("Failed to fetch web settings:", err);
    return null;
  }
};

const fetchDataFromSeo = async () => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}${GET_SEO_SETTINGS}`
    );

    const SEOData = response.data;

    return SEOData;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

/**
 * Root page that handles language redirection based on SEO settings
 */
export default function Home({ seoData, pageName }) {
  return (
    <>
      <MetaData
        title={seoData?.data?.[0]?.title}
        description={seoData?.data?.[0]?.description}
        keywords={seoData?.data?.[0]?.keywords}
        ogImage={seoData?.data?.[0]?.image}
        pageName={pageName}
        structuredData={seoData?.data?.[0]?.schema_markup}
      />
      <HomePage />
    </>
  );
}

let serverSidePropsFunction = null;
if (process.env.NEXT_PUBLIC_SEO === "true") {
  serverSidePropsFunction = async (context) => {
    const { query } = context;
    const lang = query?.lang || 'en'; // Get lang from query params, default to 'en'
    const pageName = `/?lang=${lang}`;
    const seoData = await fetchDataFromSeo();

    return {
      props: {
        seoData,
        pageName,
      },
    };
  };
}

export const getServerSideProps = serverSidePropsFunction;
