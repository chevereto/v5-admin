# Project Arachnid

[Project Arachnid Shield](https://projectarachnid.ca/shield) is a service from the Canadian Centre for Child Protection that detects known child sexual abuse material (CSAM). Chevereto uses it to block this content before it's stored on your website.

::: tip Pro feature
Project Arachnid Shield is available in Chevereto Pro.
:::

## How it works

When enabled, every uploaded image is sent to Project Arachnid Shield before it's saved. The upload is rejected when the image is classified as:

- `csam`: known child sexual abuse material
- `harmful-abusive-material`: known harmful or abusive material

Uploads that match no known material are saved as usual. Videos aren't scanned.

If Project Arachnid Shield can't be reached, or returns an error, the upload fails. This makes sure no image is saved without being scanned.

## Request API access

Access to Project Arachnid Shield is granted on request.

1. Go to [Project Arachnid Shield](https://projectarachnid.ca/shield) and request access for your website
2. Once approved, you receive an **API username** and **API password**

## Provide API credentials

Go to [Settings > External services](../settings/external-services.md#project-arachnid-shield):

1. Set **Project Arachnid Shield** to **Enabled**
2. Enter the **Arachnid API username** and **Arachnid API password**, and save

Chevereto tests the credentials when you save by scanning a sample image. If the test fails, the settings aren't saved and the error is shown.
