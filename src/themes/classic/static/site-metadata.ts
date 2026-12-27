interface ISiteMetadataResult {
  siteTitle: string;
  siteUrl: string;
  description: string;
  logo: string;
  navLinks: {
    name: string;
    url: string;
  }[];
}

const getBasePath = () => {
  const baseUrl = import.meta.env.BASE_URL;
  return baseUrl === '/' ? '' : baseUrl;
};

const data: ISiteMetadataResult = {
  siteTitle: 'Stormzhai Running',
  siteUrl: 'https://stormzhai.github.io/running_page',
  logo: 'https://github.com/stormzhai.png',
  description: 'Personal running page',
  navLinks: [
    {
      name: 'Summary',
      url: `${getBasePath()}/summary`,
    },
    {
      name: 'Blog',
      url: 'https://stormzhai.github.io',
    },
    {
      name: 'About',
      url: 'https://stormzhai.github.io/about',
    },
  ],
};

export default data;
