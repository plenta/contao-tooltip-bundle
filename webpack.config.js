import Encore from '@symfony/webpack-encore';

Encore
    .setOutputPath('src/Resources/public/webpack')
    .setPublicPath('/bundles/plentatooltip/webpack')
    .setManifestKeyPrefix('plentatooltip')

    .addEntry('layout', './layout/js/layout.js')
    .addEntry('overlay_showAfterScroll', './layout/js/overlay_showAfterScroll.js')
    .addEntry('overlay_showAfterTime', './layout/js/overlay_showAfterTime.js')
    .addEntry('overlay_showOnExit', './layout/js/overlay_showOnExit.js')
    .addEntry('overlay_showOnPageLoad', './layout/js/overlay_showOnPageLoad.js')
    .addStyleEntry('overlay_default', './layout/scss/overlay_default.scss')

    //.splitEntryChunks()

    // will require an extra script tag for runtime.js
    // but, you probably want this, unless you're building a single-page app
    //.enableSingleRuntimeChunk()
    .disableSingleRuntimeChunk()

    .cleanupOutputBeforeBuild()
    .enableSourceMaps(!Encore.isProduction())
    .enablePostCssLoader()
    .enableSassLoader()
    // enables hashed filenames (e.g. app.abc123.css)
    .enableVersioning(Encore.isProduction())
;

let defaultConfig = Encore.getWebpackConfig();

// Enable Sass @debug
defaultConfig.stats = { ...defaultConfig.stats, loggingDebug: [...(defaultConfig.stats?.loggingDebug ?? []), 'sass-loader'] };

export default defaultConfig;