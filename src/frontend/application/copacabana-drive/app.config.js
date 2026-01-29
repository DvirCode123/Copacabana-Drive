export default ({ config }) => {
    const ip = process.env.REACT_NATIVE_PACKAGER_HOSTNAME || 'localhost';
    const port = '8080';

    const dynamicApiUrl = `http://${ip}:${port}/api`;

    return {
        ...config,
        extra: {
            apiUrl: dynamicApiUrl,
            ...config.extra,
        },
    };
};