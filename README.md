# SFCC: Coupon Redemptions Filter

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/taurgis)

This project offers a script to stream an XML file, filter coupon redemptions by a specified start date, and validate the resulting XML against an XSD schema. Since the standard Salesforce B2C Commerce Cloud Business Manager does not allow filtering coupon redemptions by their creation date, this script can extract the necessary data.

Working with delta files will accelerate the importing process during a realm split.

## Prerequisites

- Node.js
- npm

## Installation

1. Clone the repository:
   ```sh
   git clone git@github.com:taurgis/sfcc-coupon-redemptions-filter.git
   cd sfcc-coupon-redemptions-filter
   ```

2. Install the required npm packages:
   ```sh
   npm install
   ```

## Usage

To run the script, use the following command:

```sh
node index.js -i <input-xml-file> -o <output-xml-file> -d <start-date> -x <xsd-file>
```

### Options

- `-i, --input <path>`: Input XML file path (required)
- `-o, --output <path>`: Output XML file path (required)
- `-d, --date <date>`: Start date in ISO format (required)
- `-x, --xsd <path>`: XSD file path for validation (optional, defaults to `couponredemption.xsd`)

### Example

```sh
node index.js -i input.xml -o output.xml -d 2022-10-01T00:00:00.000Z -x schema.xsd
```

This command will:

1. Read the `input.xml` file.
2. Filter coupon redemptions with a creation time on or after `2022-10-01T00:00:00.000Z`.
3. Write the filtered data to `output.xml`.
4. Validate the `output.xml` file against `schema.xsd`.

## Validation

The script uses the `libxmljs` library to validate the generated XML file against the provided XSD schema. If the XML is valid, a success message is logged. If invalid, the validation errors are logged.

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## Support

If this script helps, you can buy me a coffee.

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/taurgis)
