version: 0.2
env:
  variables:
    CACHE_CONTROL: "100"
    S3_BUCKET: ticketsellfront
phases:
  install:
    runtime-versions:
      nodejs: 18
    commands:
      - echo Installing source NPM dependencies...
      - echo environment printing ${STAGE}
      - npm install
  build:
    commands:
      - echo Build started on `date`
      - npm run build_production
      - rm -rf dist
      - mv .output/public dist
artifacts:
  files:
    - '**/*'
  base-directory: 'dist*'
