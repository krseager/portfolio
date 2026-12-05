# Kyle Seager — Portfolio

Personal portfolio site built with React and [react-native-web](https://necolas.github.io/react-native-web/), bundled with webpack into a static site served from S3 + CloudFront.

## Develop

```sh
npm install
npm start        # http://localhost:3000
npm run build    # static output in dist/
```

## Deploy

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site, syncs `dist/` to S3, and invalidates CloudFront.

AWS access uses GitHub OIDC: the workflow assumes an IAM role that only trusts this repository's `main` branch, so no AWS keys are stored anywhere. The infrastructure (private S3 bucket, CloudFront with origin access control, deploy role) is defined in [`infra/aws.yml`](infra/aws.yml). The ACM certificate (apex + `www`) is passed in as a parameter, and the Route 53 A/AAAA alias records for both hostnames point at the distribution.

Repository secrets used by the workflow: `AWS_ROLE_ARN`, `AWS_REGION`, `S3_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`.
