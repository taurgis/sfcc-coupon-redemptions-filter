const fs = require('fs');
const XmlStream = require('xml-stream');
const { Command } = require('commander');
const libxmljs = require('libxmljs');
const program = new Command();

program
    .requiredOption('-i, --input <path>', 'input XML file path')
    .requiredOption('-o, --output <path>', 'output XML file path')
    .requiredOption('-d, --date <date>', 'start date in ISO format')
    .option('-x, --xsd <path>', 'XSD file path for validation');

program.parse(process.argv);

let { input, output, date, xsd } = program.opts();
const startDate = new Date(date);

if (!xsd) {
    xsd = 'couponredemption.xsd';
}

const inputStream = fs.createReadStream(input,  {encoding: 'utf8'});
const outputStream = fs.createWriteStream(output, {encoding: 'utf8'});
const xml = new XmlStream(inputStream);

outputStream.write('<?xml version="1.0" encoding="UTF-8"?>\n');
outputStream.write('<coupon-redemptions xmlns="http://www.demandware.com/xml/impex/couponredemption/2008-06-17">\n');

xml.on('endElement: coupon-redemption', (redemption) => {
    const creationTime = new Date(redemption['creation-time']);
    if (creationTime >= startDate) {
        outputStream.write(`  <coupon-redemption coupon-id="${redemption['$']['coupon-id']}">\n`);
        outputStream.write(`    <coupon-code>${redemption['coupon-code']}</coupon-code>\n`);
        outputStream.write(`    <creation-time>${redemption['creation-time']}</creation-time>\n`);
        outputStream.write(`    <order-no>${redemption['order-no']}</order-no>\n`);
        outputStream.write(`    <customer-email>${redemption['customer-email']}</customer-email>\n`);
        outputStream.write('  </coupon-redemption>\n\n');
    }
});

xml.on('end', () => {
    outputStream.write('</coupon-redemptions>\n');
    outputStream.end(() => {
        // Validate the generated XML
        const xmlContent = fs.readFileSync(output, 'utf8');
        const xsdContent = fs.readFileSync(xsd, 'utf8');
        const xmlDoc = libxmljs.parseXml(xmlContent);
        const xsdDoc = libxmljs.parseXml(xsdContent);
        const isValid = xmlDoc.validate(xsdDoc);

        if (isValid) {
            console.log('Filtered XML saved to', output, 'and is valid.');
        } else {
            console.error('Filtered XML saved to', output, 'but is invalid:', xmlDoc.validationErrors);
        }
    });
});

xml.on('error', (err) => {
    console.error('Error processing the XML:', err);
});