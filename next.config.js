module.exports = {
  experimental: {
    serverComponentsExternalPackages: ["pdfkit"],
    outputFileTracingIncludes: { "/informes/exportar": ["./node_modules/pdfkit/js/data/**/*"] },
  },
};
